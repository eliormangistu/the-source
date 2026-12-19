from typing import Any

from pydantic import BaseModel


class LocalizedContent(BaseModel):
    homepage: dict[str, Any]
    errorpage: dict[str, Any]
    loaderpage: dict[str, Any]
    header: dict[str, Any]
    footer: dict[str, Any]
    loginpage: dict[str, Any]
    registerpage: dict[str, Any]
    accountpage: dict[str, Any]


class ContentResponse(BaseModel):
    he: LocalizedContent
    en: LocalizedContent
