import os

from config.base import *  # noqa: F401,F403

DATABASE_URL = os.getenv("DATABASE_URL")

RATE_LIMIT = 100

# CORS
CORS_ORIGINS = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "").split(",")
    if origin.strip()
]

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "")
if not JWT_SECRET_KEY.strip():
    raise RuntimeError("JWT_SECRET_KEY must be configured in production")

COOKIE_SECURE = os.getenv("COOKIE_SECURE", "true").lower() == "true"
COOKIE_SAMESITE = os.getenv("COOKIE_SAMESITE", "lax")

FRONTEND_URL = os.getenv("FRONTEND_URL", "https://the-source-tau.vercel.app")
