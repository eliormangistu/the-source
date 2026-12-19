from functools import lru_cache

from contentful import Client

from app.core.config import (
    SPACE_ID,
    ACCESS_TOKEN,
    HE_ENTRY_ID,
    EN_ENTRY_ID,
)
from app.core.logger import ServiceLogger


logger = ServiceLogger("contentful")



@lru_cache(maxsize=1)
def get_client() -> Client:
    """Create the Contentful client on first use.

    The SDK validates credentials over the network when it is constructed, so
    building it at import time made the whole app (and the test suite) depend
    on network access and real credentials just to be imported.
    """
    return Client(
        SPACE_ID,
        ACCESS_TOKEN,
        environment="master",
    )


def get_all_content() -> dict[str, dict]:
    logger.info(
        "Fetching content from Contentful",
        action="get_all_content",
    )

    try:
        content = {}

        entries = {
            "he": HE_ENTRY_ID,
            "en": EN_ENTRY_ID,
        }

        for language, entry_id in {
            "he": HE_ENTRY_ID,
            "en": EN_ENTRY_ID,
        }.items():
            entry = get_client().entry(entry_id)

            logger.info(
                f"Language: {language}, Entry ID: {entry.id}, Fields: {entry.fields()}",
                action="get_all_content",
            )

            if not entry:
                raise ValueError(f"Content not found for language: {language}")

            content[language] = entry.fields()

        logger.info(
            "Content fetched successfully from Contentful",
            action="get_all_content",
        )

        return content

    except Exception:
        logger.exception(
            "Failed to fetch content from Contentful",
            action="get_all_content",
        )
        raise
