from sqlalchemy import Boolean, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base


class Topic(Base):
    __tablename__ = "topics"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    position: Mapped[int] = mapped_column(Integer, nullable=False)
    tier: Mapped[int] = mapped_column(Integer, nullable=False)
    n: Mapped[str] = mapped_column(String, nullable=False)
    titel: Mapped[str] = mapped_column(String, nullable=False)
    unter: Mapped[str] = mapped_column(String, nullable=False)
    kern: Mapped[str] = mapped_column(String, nullable=False)
    en: Mapped[str] = mapped_column(String, nullable=False)
    pruefung: Mapped[str] = mapped_column(String, nullable=False)

    fallen: Mapped[list["TopicFallen"]] = relationship(
        back_populates="topic", order_by="TopicFallen.position", cascade="all, delete-orphan"
    )
    blocks: Mapped[list["TopicBlock"]] = relationship(
        back_populates="topic", order_by="TopicBlock.position", cascade="all, delete-orphan"
    )
    exercises: Mapped[list["Exercise"]] = relationship(
        back_populates="topic", order_by="Exercise.position", cascade="all, delete-orphan"
    )


class TopicFallen(Base):
    __tablename__ = "topic_fallen"

    topic_id: Mapped[str] = mapped_column(ForeignKey("topics.id"), primary_key=True)
    position: Mapped[int] = mapped_column(Integer, primary_key=True)
    text: Mapped[str] = mapped_column(Text, nullable=False)

    topic: Mapped["Topic"] = relationship(back_populates="fallen")


class TopicBlock(Base):
    __tablename__ = "topic_blocks"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    topic_id: Mapped[str] = mapped_column(ForeignKey("topics.id"), nullable=False)
    position: Mapped[int] = mapped_column(Integer, nullable=False)
    type: Mapped[str] = mapped_column(String, nullable=False)
    data: Mapped[dict] = mapped_column(JSON, nullable=False)

    topic: Mapped["Topic"] = relationship(back_populates="blocks")


class Exercise(Base):
    __tablename__ = "exercises"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    topic_id: Mapped[str] = mapped_column(ForeignKey("topics.id"), nullable=False)
    position: Mapped[int] = mapped_column(Integer, nullable=False)
    type: Mapped[str] = mapped_column(String, nullable=False)
    data: Mapped[dict] = mapped_column(JSON, nullable=False)

    topic: Mapped["Topic"] = relationship(back_populates="exercises")


class Word(Base):
    __tablename__ = "words"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    lemma: Mapped[str] = mapped_column(String, nullable=False, index=True)
    artikel: Mapped[str | None] = mapped_column(String, nullable=True)
    wortart: Mapped[str] = mapped_column(String, nullable=False)
    nur_plural: Mapped[bool] = mapped_column(Boolean, nullable=False)
    level: Mapped[str] = mapped_column(String, nullable=False)


class Translation(Base):
    __tablename__ = "translations"

    lemma: Mapped[str] = mapped_column(String, primary_key=True)
    en: Mapped[str] = mapped_column(String, nullable=False)
    tr: Mapped[str] = mapped_column(String, nullable=False)
    bsp: Mapped[str | None] = mapped_column(Text, nullable=True)
    bsp_en: Mapped[str | None] = mapped_column(Text, nullable=True)


class Progress(Base):
    __tablename__ = "progress"

    user_id: Mapped[str] = mapped_column(String, primary_key=True)
    topic_id: Mapped[str] = mapped_column(String, primary_key=True)
    exercise_index: Mapped[int] = mapped_column(Integer, primary_key=True)
    correct: Mapped[bool] = mapped_column(Boolean, nullable=False)
    updated_at: Mapped[str] = mapped_column(String, nullable=False)
