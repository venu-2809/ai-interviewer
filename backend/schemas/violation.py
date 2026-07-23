from datetime import datetime
from pydantic import BaseModel

class ViolationCreate(BaseModel):
    interview_id: int
    type: str
    confidence: float

class ViolationResponse(BaseModel):
    id: int
    type: str
    confidence: float
    timestamp: datetime
    class Config:
        from_attributes = True