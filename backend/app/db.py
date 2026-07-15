import os
from pathlib import Path

from sqlalchemy import create_engine, inspect, text
from sqlalchemy.orm import DeclarativeBase, sessionmaker

DATABASE_URL = os.environ.get("DATABASE_URL")

if DATABASE_URL:
    # Render (and some other providers) hand out "postgres://" URLs; SQLAlchemy
    # needs the "postgresql+psycopg://" form to pick the psycopg 3 driver.
    if DATABASE_URL.startswith("postgres://"):
        DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql+psycopg://", 1)
    elif DATABASE_URL.startswith("postgresql://"):
        DATABASE_URL = DATABASE_URL.replace("postgresql://", "postgresql+psycopg://", 1)
    engine = create_engine(DATABASE_URL)
else:
    DB_PATH = Path(__file__).resolve().parent.parent / "b1.db"
    engine = create_engine(f"sqlite:///{DB_PATH}", connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


def init_db():
    from app import models  # noqa: F401  (register models on Base.metadata)

    Base.metadata.create_all(bind=engine)
    migrate()


# No Alembic here (deliberately, for a project this size) — each migration
# below checks whether it's already applied and no-ops if so, so this whole
# function is safe to call on every startup instead of as a separate step.
def migrate():
    _migrate_progress_user_id()


def _migrate_progress_user_id():
    """Progress gained a user_id column for per-device isolation (2026-07-15).

    Existing rows predate per-device tracking and have no way to be tied to
    a specific browser, so they're kept (not dropped) under a shared
    "legacy" user_id rather than lost.
    """
    from app import models

    inspector = inspect(engine)
    if "progress" not in inspector.get_table_names():
        return
    columns = {c["name"] for c in inspector.get_columns("progress")}
    if "user_id" in columns:
        return

    with engine.begin() as conn:
        conn.execute(text("ALTER TABLE progress RENAME TO progress_old"))
        Base.metadata.create_all(bind=conn, tables=[models.Progress.__table__])
        conn.execute(
            text(
                "INSERT INTO progress (user_id, topic_id, exercise_index, correct, updated_at) "
                "SELECT 'legacy', topic_id, exercise_index, correct, updated_at FROM progress_old"
            )
        )
        conn.execute(text("DROP TABLE progress_old"))


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
