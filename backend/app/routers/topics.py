from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import func
from sqlalchemy.orm import Session, selectinload

from app.db import get_db
from app.models import Exercise, Topic

router = APIRouter(prefix="/api/topics", tags=["topics"])


@router.get("")
def list_topics(
    tier: int | None = Query(default=None),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=5, ge=1, le=50),
    db: Session = Depends(get_db),
):
    q = db.query(Topic)
    if tier is not None:
        q = q.filter(Topic.tier == tier)
    total = q.count()
    total_pages = max(1, (total + page_size - 1) // page_size)

    topics = q.order_by(Topic.position).offset((page - 1) * page_size).limit(page_size).all()

    counts = dict(
        db.query(Exercise.topic_id, func.count(Exercise.id))
        .filter(Exercise.topic_id.in_([t.id for t in topics]))
        .group_by(Exercise.topic_id)
        .all()
    )

    return {
        "items": [
            {
                "id": t.id,
                "tier": t.tier,
                "n": t.n,
                "titel": t.titel,
                "unter": t.unter,
                "ueCount": counts.get(t.id, 0),
            }
            for t in topics
        ],
        "page": page,
        "pageSize": page_size,
        "total": total,
        "totalPages": total_pages,
    }


@router.get("/stats")
def topics_stats(db: Session = Depends(get_db)):
    return {
        "totalTopics": db.query(func.count(Topic.id)).scalar(),
        "totalExercises": db.query(func.count(Exercise.id)).scalar(),
    }


@router.get("/{topic_id}")
def get_topic(topic_id: str, db: Session = Depends(get_db)):
    topic = (
        db.query(Topic)
        .options(
            selectinload(Topic.fallen),
            selectinload(Topic.blocks),
            selectinload(Topic.exercises),
        )
        .filter(Topic.id == topic_id)
        .first()
    )
    if topic is None:
        raise HTTPException(status_code=404, detail="unknown topic_id")

    return {
        "id": topic.id,
        "tier": topic.tier,
        "n": topic.n,
        "titel": topic.titel,
        "unter": topic.unter,
        "kern": topic.kern,
        "en": topic.en,
        "pruefung": topic.pruefung,
        "fallen": [f.text for f in topic.fallen],
        "bloecke": [b.data for b in topic.blocks],
        "ue": [e.data for e in topic.exercises],
    }
