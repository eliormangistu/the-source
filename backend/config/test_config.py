import os

from config.base import *  # noqa: F401,F403

DATABASE_URL = os.getenv("DATABASE_URL")

RATE_LIMIT = 1000

# Kept as-is from the previous test config (no empty-origin filtering).
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "").split(",")

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "")

COOKIE_SECURE = os.getenv("COOKIE_SECURE", "false").lower() == "true"
COOKIE_SAMESITE = os.getenv("COOKIE_SAMESITE", "lax")

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")
