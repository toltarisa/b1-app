from fastapi import APIRouter, Depends, Query
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Translation, Word

router = APIRouter(prefix="/api/words", tags=["words"])

LEVELS = ("A1", "A2", "B1")


def _apply_filters(query, level, wortart, q):
    if level:
        query = query.filter(Word.level == level)
    if wortart:
        codes = [c for c in wortart.split(",") if c]
        if codes:
            query = query.filter(Word.wortart.in_(codes))
    if q:
        query = query.filter(func.lower(Word.lemma).contains(q.lower()))
    return query


@router.get("")
def list_words(
    level: str | None = Query(default=None),
    wortart: str | None = Query(default=None),
    q: str | None = Query(default=None),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=80, ge=1, le=200),
    db: Session = Depends(get_db),
):
    query = db.query(Word, Translation).outerjoin(Translation, Translation.lemma == Word.lemma)
    query = _apply_filters(query, level, wortart, q)

    total = query.count()
    total_pages = max(1, (total + page_size - 1) // page_size)

    rows = query.order_by(Word.id).offset((page - 1) * page_size).limit(page_size).all()

    return {
        "items": [
            {
                "lemma": w.lemma,
                "artikel": w.artikel,
                "wortart": w.wortart,
                "nurPlural": w.nur_plural,
                "level": w.level,
                "en": tr.en if tr else None,
                "tr": tr.tr if tr else None,
                "bsp": tr.bsp if tr else None,
                "bsp_en": tr.bsp_en if tr else None,
            }
            for w, tr in rows
        ],
        "page": page,
        "pageSize": page_size,
        "total": total,
        "totalPages": total_pages,
    }


@router.get("/stats")
def words_stats(db: Session = Depends(get_db)):
    by_level = {level: 0 for level in LEVELS}
    by_level.update(dict(db.query(Word.level, func.count(Word.id)).group_by(Word.level).all()))

    translated_by_level = {level: 0 for level in LEVELS}
    translated_by_level.update(
        dict(
            db.query(Word.level, func.count(Word.id))
            .join(Translation, Translation.lemma == Word.lemma)
            .group_by(Word.level)
            .all()
        )
    )

    return {
        "total": sum(by_level.values()),
        "byLevel": by_level,
        "translatedByLevel": translated_by_level,
    }
