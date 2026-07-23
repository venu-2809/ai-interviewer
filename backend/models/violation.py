from datetime import datetime, UTC
from sqlalchemy import DateTime, Float, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base


class Violation(Base):
    __tablename__ = "violations"

    id: Mapped[int] = mapped_column(Integer,primary_key=True,index=True)
    interview_id: Mapped[int] = mapped_column(ForeignKey("interviews.id"),nullable=False)
    type: Mapped[str] = mapped_column(String)
    confidence: Mapped[float] = mapped_column(Float)
    timestamp: Mapped[datetime] = mapped_column(DateTime,default=lambda: datetime.now(UTC))
    interview = relationship("Interview",back_populates="violations")