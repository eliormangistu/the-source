from google.genai import types

from app.integrations.gemini.client import gemini_generate_content
from app.core.logger import ServiceLogger


logger = ServiceLogger("gemini")
