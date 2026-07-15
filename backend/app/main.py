import os
from datetime import datetime, timezone

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.dialects.postgresql import insert as pg_upsert
from sqlalchemy.dialects.sqlite import insert as sqlite_upsert
from sqlalchemy.orm import Session, selectinload

from app.db import SessionLocal, engine, get_db, init_db
from app.models import Progress, Topic, Translation, Word

app = FastAPI(title="B1 Trainer API")

# CORS_ORIGINS is a comma-separated list, e.g. "https://<user>.github.io"
_extra_origins = [o.strip() for o in os.environ.get("CORS_ORIGINS", "").split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", *_extra_origins],
    allow_methods=["*"],
    allow_headers=["*"],
)


def upsert(table):
    return pg_upsert(table) if engine.dialect.name == "postgresql" else sqlite_upsert(table)


@app.on_event("startup")
def on_startup():
    init_db()
    db = SessionLocal()
    try:
        if db.query(Topic).count() == 0:
            from app.seed import seed

            seed()
    finally:
        db.close()


@app.get("/api/topics")
def get_topics(db: Session = Depends(get_db)):
    topics = (
        db.query(Topic)
        .options(
            selectinload(Topic.fallen),
            selectinload(Topic.blocks),
            selectinload(Topic.exercises),
        )
        .order_by(Topic.position)
        .all()
    )

    return [
        {
            "id": t.id,
            "tier": t.tier,
            "n": t.n,
            "titel": t.titel,
            "unter": t.unter,
            "kern": t.kern,
            "en": t.en,
            "pruefung": t.pruefung,
            "fallen": [f.text for f in t.fallen],
            "bloecke": [b.data for b in t.blocks],
            "ue": [e.data for e in t.exercises],
        }
        for t in topics
    ]


@app.get("/api/words")
def get_words(db: Session = Depends(get_db)):
    rows = (
        db.query(Word, Translation)
        .outerjoin(Translation, Translation.lemma == Word.lemma)
        .order_by(Word.id)
        .all()
    )

    return [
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
    ]


@app.get("/api/progress")
def get_progress(db: Session = Depends(get_db)):
    rows = db.query(Progress).all()
    out = {}
    for r in rows:
        out.setdefault(r.topic_id, {})[str(r.exercise_index)] = r.correct
    return out


class ProgressUpdate(BaseModel):
    correct: bool


@app.put("/api/progress/{topic_id}/{exercise_index}")
def put_progress(topic_id: str, exercise_index: int, body: ProgressUpdate, db: Session = Depends(get_db)):
    if db.get(Topic, topic_id) is None:
        raise HTTPException(status_code=404, detail="unknown topic_id")

    stmt = upsert(Progress).values(
        topic_id=topic_id,
        exercise_index=exercise_index,
        correct=body.correct,
        updated_at=datetime.now(timezone.utc).isoformat(),
    )
    stmt = stmt.on_conflict_do_update(
        index_elements=[Progress.topic_id, Progress.exercise_index],
        set_={"correct": stmt.excluded.correct, "updated_at": stmt.excluded.updated_at},
    )
    db.execute(stmt)
    db.commit()
    return {"ok": True}


@app.delete("/api/progress")
def delete_progress(db: Session = Depends(get_db)):
    db.query(Progress).delete()
    db.commit()
    return {"ok": True}
