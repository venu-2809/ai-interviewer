from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class Question(Base):
    __tablename__ = "questions"
    id: Mapped[int] = mapped_column(Integer,primary_key=True,index=True)
    interview_id: Mapped[int] = mapped_column(ForeignKey("interviews.id"),nullable=False)
    question_text: Mapped[str] = mapped_column(Text,nullable=False)
    difficulty: Mapped[str] = mapped_column(String,default="medium")
    question_order: Mapped[int] = mapped_column(Integer,nullable=False)
    time_limit_seconds: Mapped[int] = mapped_column(Integer,default=60)
    interview = relationship("Interview",back_populates="questions")
    answers = relationship("Answer",back_populates="question",cascade="all, delete-orphan")