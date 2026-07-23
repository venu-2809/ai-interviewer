from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from dependencies.auth import get_current_admin
from models.user import User
from services.admin_service import AdminService
from schemas.admin import InterviewSummary,InterviewDetail

router = APIRouter(prefix="/admin",tags=["Admin"])

@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db),current_admin: User = Depends(get_current_admin)):
    return AdminService.get_dashboard_summary(db)

@router.get("/interviews",response_model=list[InterviewSummary])
def get_interviews(db: Session = Depends(get_db),current_admin: User = Depends(get_current_admin)):
    return AdminService.get_all_interviews(db)

@router.get("/interview/{interview_id}",response_model=InterviewDetail)
def get_interview(interview_id: int,db: Session = Depends(get_db),current_admin: User = Depends(get_current_admin)):
    interview = AdminService.get_interview_details(db,interview_id)
    if interview is None:
        raise HTTPException(status_code=404,detail="Interview not found")
    return interview