from fastapi import (APIRouter,Depends,File,UploadFile)
from sqlalchemy.orm import Session
from database import get_db
from dependencies.auth import get_current_user
from models.user import User
from schemas.resume import ResumeUploadResponse,ResumeInfo
from services.resume_service import ResumeService
from fastapi import HTTPException

router = APIRouter(prefix="/resume",tags=["Resume"])

@router.post("/upload",response_model=ResumeUploadResponse)
def upload_resume(file: UploadFile = File(...),db: Session = Depends(get_db),current_user: User = Depends(get_current_user)):
    allowed_types = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ]
    if file.content_type not in allowed_types:
        raise HTTPException(status_code=400,detail="Only PDF and DOCX files are allowed.")
    try:
        resume = ResumeService.save_resume(db,current_user.id,file)
        return {
            "message": "Resume uploaded successfully.",
            "resume": resume
        }
    except ValueError as e:
        raise HTTPException(status_code=400,detail=str(e))

@router.get("/me",response_model=ResumeInfo)
def get_resume(db: Session = Depends(get_db),current_user: User = Depends(get_current_user)):
    resume = ResumeService.get_resume(db,current_user.id)
    if resume is None:
        return {"uploaded": False}
    return {
        "uploaded": True,
        "filename": resume.original_filename,
        "uploaded_at": resume.uploaded_at,
        "text_length": len(resume.extracted_text or "")
    }

@router.delete("/delete")
def delete_resume(db: Session = Depends(get_db),current_user: User = Depends(get_current_user)):
    try:
        ResumeService.delete_resume(db,current_user.id,)
        return {"message": "Resume deleted successfully."}
    except ValueError as e:
        raise HTTPException(status_code=404,detail=str(e))