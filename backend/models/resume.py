from datetime import datetime, UTC
from sqlalchemy import (DateTime,ForeignKey,Integer,String,Text)
from sqlalchemy.orm import (Mapped,mapped_column,relationship)
from database import Base
class Resume(Base):
    __tablename__ = "resumes"
    id: Mapped[int] = mapped_column(Integer,primary_key=True,index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"),nullable=False)
    original_filename: Mapped[str] = mapped_column(String,nullable=False)
    stored_filename: Mapped[str] = mapped_column(String,nullable=False)
    file_path: Mapped[str] = mapped_column(String,nullable=False)
    file_type: Mapped[str] = mapped_column(String,nullable=False)
    extracted_text: Mapped[str] = mapped_column(Text,nullable=True)
    interview_context: Mapped[str] = mapped_column(Text, nullable=True)
    uploaded_at: Mapped[datetime] = mapped_column(DateTime,default=lambda: datetime.now(UTC))
    user = relationship("User",back_populates="resumes")
    interviews = relationship("Interview",back_populates="resume")