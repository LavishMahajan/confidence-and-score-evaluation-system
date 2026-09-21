from pydantic import BaseModel
from typing import List, Dict

class AssessmentRequest(BaseModel):
    assessment_type: str   # mcq | true-false
    subject: str
    difficulty: str        # easy | medium | hard
    num_questions: int


class AnswerRequest(BaseModel):
    answers: List[int]
    state: Dict
    voice_explanation: str | None = None