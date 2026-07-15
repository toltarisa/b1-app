from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel
from sqlalchemy.dialects.postgresql import insert as pg_upsert
from sqlalchemy.dialects.sqlite import insert as sqlite_upsert
from sqlalchemy.orm import Session

from app.db import engine, get_db
from app.models import Progress, Topic

router = APIRouter(prefix="/api/progress", tags=["progress"])


def upsert(table):
    return pg_upsert(table) if engine.dialect.name == "postgresql" else sqlite_upsert(table)


def get_user_id(x_device_id: str | None = Header(default=None, alias="X-Device-Id")) -> str:
    if not x_device_id:
        raise HTTPException(status_code=400, detail="missing X-Device-Id header")
    return x_device_id


@router.get("")
def get_progress(user_id: str = Depends(get_user_id), db: Session = Depends(get_db)):
    rows = db.query(Progress).filter(Progress.user_id == user_id).all()
    out = {}
    for r in rows:
        out.setdefault(r.topic_id, {})[str(r.exercise_index)] = r.correct
    return out


class ProgressUpdate(BaseModel):
    correct: bool


@router.put("/{topic_id}/{exercise_index}")
def put_progress(
    topic_id: str,
    exercise_index: int,
    body: ProgressUpdate,
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    if db.get(Topic, topic_id) is None:
        raise HTTPException(status_code=404, detail="unknown topic_id")

    stmt = upsert(Progress).values(
        user_id=user_id,
        topic_id=topic_id,
        exercise_index=exercise_index,
        correct=body.correct,
        updated_at=datetime.now(timezone.utc).isoformat(),
    )
    stmt = stmt.on_conflict_do_update(
        index_elements=[Progress.user_id, Progress.topic_id, Progress.exercise_index],
        set_={"correct": stmt.excluded.correct, "updated_at": stmt.excluded.updated_at},
    )
    db.execute(stmt)
    db.commit()
    return {"ok": True}


@router.delete("")
def delete_progress(user_id: str = Depends(get_user_id), db: Session = Depends(get_db)):
    db.query(Progress).filter(Progress.user_id == user_id).delete()
    db.commit()
    return {"ok": True}
