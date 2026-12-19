from fastapi import APIRouter

from app.api.endpoints import content, users, auth


api_router = APIRouter()

api_router.include_router(content.router)
api_router.include_router(users.router)
api_router.include_router(auth.router)
