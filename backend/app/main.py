import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db import init_db
from app.routers import progress, topics, words

app = FastAPI(title="B1 Trainer API")

# CORS_ORIGINS is a comma-separated list, e.g. "https://<user>.github.io"
_extra_origins = [o.strip() for o in os.environ.get("CORS_ORIGINS", "").split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", *_extra_origins],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(topics.router)
app.include_router(words.router)
app.include_router(progress.router)


@app.on_event("startup")
def on_startup():
    init_db()
    from app.seed import seed

    seed()
