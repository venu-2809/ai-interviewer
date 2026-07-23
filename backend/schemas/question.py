from pydantic import BaseModel


class QuestionResponse(BaseModel):
    id: int
    question_text: str
    difficulty: str
    question_order: int
    time_limit_seconds: int
    class Config:
        from_attributes = True