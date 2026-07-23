from datetime import datetime
from pydantic import BaseModel


class InterviewSummary(BaseModel):
    id: int
    candidate_name: str
    candidate_email: str
    status: str
    started_at: datetime
    completed_at: datetime | None
    average_score: float

class DashboardSummary(BaseModel):
    total_candidates: int
    total_interviews: int
    completed_interviews: int
    running_interviews: int
    average_score: float

class QuestionAnswerDetail(BaseModel):
    question_order: int
    question: str
    answer: str
    score: float | None
    feedback: str | None
    time_taken: int
    timed_out: bool

class ViolationDetail(BaseModel):
    type: str
    confidence: float
    timestamp: datetime

class InterviewDetail(BaseModel):
    id: int
    candidate_name: str
    candidate_email: str
    status: str
    started_at: datetime
    completed_at: datetime | None
    average_score: float
    violations: list[ViolationDetail]
    questions: list[QuestionAnswerDetail]
