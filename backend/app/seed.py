import json
from pathlib import Path

from app.db import SessionLocal, init_db
from app.models import Exercise, Topic, TopicBlock, TopicFallen, Translation, Word

SEED_DIR = Path(__file__).resolve().parent / "seed_data"


def load(name):
    with open(SEED_DIR / name, encoding="utf-8") as f:
        return json.load(f)


def seed():
    init_db()
    topics = load("topics.json")
    words = load("words.json")
    translations = load("translations.json")

    db = SessionLocal()
    try:
        # Content tables only — never touch Progress, so re-running the seed
        # (e.g. on every deploy) doesn't wipe a user's saved answers.
        db.query(TopicFallen).delete()
        db.query(TopicBlock).delete()
        db.query(Exercise).delete()
        db.query(Topic).delete()
        db.query(Word).delete()
        db.query(Translation).delete()

        for position, t in enumerate(topics):
            db.add(
                Topic(
                    id=t["id"],
                    position=position,
                    tier=t["tier"],
                    n=t["n"],
                    titel=t["titel"],
                    unter=t["unter"],
                    kern=t["kern"],
                    en=t["en"],
                    pruefung=t["pruefung"],
                )
            )
        db.flush()

        for t in topics:
            for i, text in enumerate(t.get("fallen", [])):
                db.add(TopicFallen(topic_id=t["id"], position=i, text=text))
            for i, block in enumerate(t.get("bloecke", [])):
                db.add(TopicBlock(topic_id=t["id"], position=i, type=block["t"], data=block))
            for i, ex in enumerate(t.get("ue", [])):
                db.add(Exercise(topic_id=t["id"], position=i, type=ex["t"], data=ex))

        for w in words:
            db.add(
                Word(
                    lemma=w["lemma"],
                    artikel=w["artikel"],
                    wortart=w["wortart"],
                    nur_plural=w["nurPlural"],
                    level=w["level"],
                )
            )

        for lemma, d in translations.items():
            db.add(Translation(lemma=lemma, en=d["en"], tr=d["tr"], bsp=d.get("bsp"), bsp_en=d.get("bsp_en")))

        db.commit()
        print(f"seeded {len(topics)} topics, {len(words)} words, {len(translations)} translations")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
