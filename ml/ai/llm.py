from langchain.chat_models import init_chat_model
import os

_llm = None  # singleton

def get_llm():
    global _llm
    if _llm is None:
        _llm = init_chat_model(
            "google_genai:gemini-2.5-flash-lite",
            temperature=0.4
        )
    return _llm
