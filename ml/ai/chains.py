# ai/chains.py
from langchain_core.messages import HumanMessage
from .llm import get_llm

def explanation_chain(scores: dict, stream: str, confidence: float) -> str:
    llm = get_llm()

    prompt = f"""
    A student has received the following career assessment result.

    Scores: {scores}
    Predicted Stream: {stream}
    Confidence: {confidence}

    Explain this prediction in simple, friendly language so the student can understand:
    - Why this stream was chosen
    - What the scores indicate
    - What it means for their future
    """

    response = llm.invoke([
        HumanMessage(content=prompt)
    ])

    return response.content
