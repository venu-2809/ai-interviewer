from datetime import datetime
from pydantic import BaseModel

class ResumeResponse(BaseModel):
    id: int
    original_filename: str
    file_type: str
    uploaded_at: datetime
    class Config:
        from_attributes = True

class ResumeUploadResponse(BaseModel):
    message: str
    resume: ResumeResponse

class ResumeInfo(BaseModel):
    uploaded: bool
    filename: str | None = None
    uploaded_at: datetime | None = None
    text_length: int | None = None