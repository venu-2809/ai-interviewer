from datetime import datetime, UTC
from sqlalchemy import DateTime, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class Interview(Base):
    __tablename__ = "interviews"
    id: Mapped[int] = mapped_column(Integer,primary_key=True,index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"),nullable=False)
    resume_id: Mapped[int] = mapped_column(ForeignKey("resumes.id"),nullable=False)
    status: Mapped[str] = mapped_column(String,default="pending")
    started_at: Mapped[datetime] = mapped_column(DateTime,default=lambda: datetime.now(UTC),)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime,nullable=True)
    questions = relationship("Question",back_populates="interview",cascade="all, delete-orphan")
    answers = relationship("Answer",back_populates="interview",cascade="all, delete-orphan")
    user = relationship("User",back_populates="interviews")
    resume = relationship("Resume",back_populates="interviews")
    violations = relationship("Violation",back_populates="interview",cascade="all, delete-orphan")