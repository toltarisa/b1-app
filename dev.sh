#!/usr/bin/env bash
# Runs the FastAPI backend and the Vite frontend together for local dev.
# Ctrl+C stops both.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND="$ROOT/backend"

if [ ! -f "$BACKEND/b1.db" ]; then
  echo "Seeding database..."
  (cd "$BACKEND" && uv run python -m app.seed)
fi

if [ ! -d "$ROOT/node_modules" ]; then
  echo "Installing frontend dependencies..."
  (cd "$ROOT" && npm install)
fi

cleanup() {
  echo
  echo "Stopping..."
  kill 0 2>/dev/null || true
}
trap cleanup EXIT INT TERM

(cd "$BACKEND" && exec uv run uvicorn app.main:app --reload --port 8000) &
(cd "$ROOT" && exec npm run dev) &

echo "Backend:  http://localhost:8000"
echo "Frontend: http://localhost:5173/b1-app/"

wait
