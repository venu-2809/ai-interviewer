from sqlalchemy import Boolean, Float, ForeignKey, Integer, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class Answer(Base):
    __tablename__ = "answers"
    id: Mapped[int] = mapped_column(Integer,primary_key=True,index=True)
    interview_id: Mapped[int] = mapped_column(ForeignKey("interviews.id"),nullable=False)
    question_id: Mapped[int] = mapped_column(ForeignKey("questions.id"),nullable=False,)
    candidate_answer: Mapped[str] = mapped_column(Text,nullable=False)
    score: Mapped[float | None] = mapped_column(Float,nullable=True)
    feedback: Mapped[str | None] = mapped_column(Text,nullable=True)
    time_taken: Mapped[int] = mapped_column(Integer,default=0)
    timed_out: Mapped[bool] = mapped_column(Boolean,default=False)
    interview = relationship("Interview",back_populates="answers")
    question = relationship("Question",back_populates="answers")