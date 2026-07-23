import os
import shutil
import uuid
from sqlalchemy.orm import Session
from models.resume import Resume
from utils.resume_parser import ResumeParser
from services.resume_context_builder import ResumeContextBuilder
UPLOAD_FOLDER = os.path.join("uploads", "resumes")

class ResumeService:
    @staticmethod
    def save_resume(db: Session,user_id: int,file):
        os.makedirs(UPLOAD_FOLDER, exist_ok=True)
        existing_resume = (db.query(Resume).filter(Resume.user_id == user_id).first())
        if existing_resume:
            if os.path.exists(existing_resume.file_path):
                os.remove(existing_resume.file_path)
            db.delete(existing_resume)
            db.commit()
        unique_filename = (f"{uuid.uuid4().hex}_{file.filename}")
        file_path = os.path.join(UPLOAD_FOLDER,unique_filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        extracted_text = ResumeParser.extract(file_path) or ""
        interview_context = ResumeContextBuilder.build_context(extracted_text)
        # with open("debug_extracted.txt", "w", encoding="utf-8") as f:
        #     f.write(extracted_text)
        # with open("debug_context.txt", "w", encoding="utf-8") as f:
        #     f.write(interview_context)
        resume = Resume(
            user_id=user_id,
            original_filename=file.filename,
            stored_filename=unique_filename,
            file_path=file_path,
            file_type=file.content_type,
            extracted_text=extracted_text,
            interview_context=interview_context
        )
        db.add(resume)
        db.commit()
        db.refresh(resume)
        return resume
    @staticmethod
    def get_resume(db: Session,user_id: int):
        return (db.query(Resume).filter(Resume.user_id == user_id).first())
    @staticmethod
    def delete_resume(db: Session,user_id: int):
        resume = (db.query(Resume).filter(Resume.user_id == user_id).first())
        if resume is None:
            raise ValueError("Resume not found.")
        if os.path.exists(resume.file_path):
            os.remove(resume.file_path)
        db.delete(resume)
        db.commit()