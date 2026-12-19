import os
from urllib.parse import quote_plus

from config.base import *  # noqa: F401,F403

DATABASE_URL = (
    f"postgresql://"
    f"{quote_plus(POSTGRES_USER or '')}:"
    f"{quote_plus(POSTGRES_PASSWORD or '')}@"
    f"localhost:5432/"
    f"{POSTGRES_DB}"
)

RATE_LIMIT = 100

# CORS
CORS_ORIGINS = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "").split(",")
    if origin.strip()
]

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "")

COOKIE_SECURE = os.getenv("COOKIE_SECURE", "true").lower() == "true"
COOKIE_SAMESITE = os.getenv("COOKIE_SAMESITE", "none")

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")
