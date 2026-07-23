from pydantic import BaseModel
from schemas.question import QuestionResponse

class AnswerCreate(BaseModel):
    question_id: int
    candidate_answer: str
    time_taken: int
    timed_out: bool = False

class AnswerSubmitResponse(BaseModel):
    saved: bool
    score: float
    feedback: str
    next_question: QuestionResponse | None = None
    is_finished: bool