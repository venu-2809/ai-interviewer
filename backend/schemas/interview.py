from datetime import datetime
from pydantic import BaseModel
from schemas.question import QuestionResponse
from typing import Optional

class InterviewResponse(BaseModel):
    id: int
    status: str
    started_at: datetime
    class Config:
        from_attributes = True

class InterviewStartResponse(BaseModel):
    message: str
    interview: InterviewResponse
    first_question: QuestionResponse

class CurrentInterviewResponse(BaseModel):
    interview_id: int
    status: str
    answered_questions: int
    current_question: Optional[QuestionResponse] = None

class InterviewResultResponse(BaseModel):
    interview_id: int
    status: str
    average_score: float
    overall_feedback: str
    questions_answered: int
    total_questions: int
    violation_count: int
    completed_at: datetime | None