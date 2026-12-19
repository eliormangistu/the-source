"""Write the FastAPI OpenAPI schema to a JSON file.

Usage (from backend/):  APP_ENV=test python scripts/export_openapi.py openapi.json
The frontend generates its API types from this file (see frontend `gen:api-types`).
"""
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
os.environ.setdefault("APP_ENV", "test")

from app.main import app  # noqa: E402

out = Path(sys.argv[1] if len(sys.argv) > 1 else "openapi.json")
out.write_text(json.dumps(app.openapi(), indent=2, sort_keys=True) + "\n", encoding="utf-8")
print(f"Wrote {out}")
