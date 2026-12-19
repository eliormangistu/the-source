from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.logger import ServiceLogger
from app.models.auth import Auth


logger = ServiceLogger("auth_repository")


def get_by_user_id(
    db: Session,
    user_id: int,
) -> Auth | None:
    logger.info(
        "Fetching user auth by user id",
        action="get_by_user_id",
        user_id=user_id,
    )

    auth = db.scalar(select(Auth).where(Auth.user_id == user_id))

    logger.info(
        "User auth lookup completed",
        action="get_by_user_id",
        user_id=user_id,
        found=auth is not None,
    )

    return auth


def create(
    db: Session,
    auth: Auth,
) -> Auth:
    logger.info(
        "Creating user auth",
        action="create",
        user_id=auth.user_id,
    )

    db.add(auth)
    db.commit()
    db.refresh(auth)

    logger.info(
        "User auth created",
        action="create",
        user_id=auth.user_id,
    )

    return auth


def add(
    db: Session,
    auth: Auth,
) -> Auth:
    logger.info(
        "Adding user auth",
        action="add",
        user_id=auth.user_id,
    )

    db.add(auth)
    db.flush()

    logger.info(
        "User auth added",
        action="add",
        user_id=auth.user_id,
    )

    return auth
