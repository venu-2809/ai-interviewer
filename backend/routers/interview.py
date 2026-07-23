from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from dependencies.auth import get_current_user
from models.user import User
from schemas.answer import (AnswerCreate,AnswerSubmitResponse)
from schemas.interview import (CurrentInterviewResponse,InterviewStartResponse,InterviewResultResponse)
from services.answer_service import AnswerService
from services.interview_service import InterviewService
router = APIRouter(prefix="/interview",tags=["Interview"])

@router.get("/current",response_model=CurrentInterviewResponse | None)
def get_current_interview(db: Session = Depends(get_db),current_user: User = Depends(get_current_user)):
    return InterviewService.get_current_interview(db=db,user_id=current_user.id)

@router.post("/start",response_model=InterviewStartResponse)
def start_interview(db: Session = Depends(get_db),current_user: User = Depends(get_current_user)):
    try:
        current = InterviewService.get_current_interview(db=db,user_id=current_user.id)
        if current:
            return {
                "message": "Interview resumed.",
                "interview": {
                    "id": current["interview_id"],
                    "status": current["status"],
                },
                "first_question": current["current_question"]
            }
        interview, question = InterviewService.start_interview(db=db,user_id=current_user.id)
        return {
            "message": "Interview started successfully.",
            "interview": interview,
            "first_question": question
        }

    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=400,detail=str(e))

@router.get("/result",response_model=InterviewResultResponse | None)
def get_result(db: Session = Depends(get_db),current_user: User = Depends(get_current_user)):
    return InterviewService.get_latest_result(db=db,user_id=current_user.id)

@router.post("/answer",response_model=AnswerSubmitResponse)
def submit_answer(answer: AnswerCreate,db: Session = Depends(get_db),current_user: User = Depends(get_current_user)):
    try:
        # print("===== REQUEST =====")
        # print(answer)
        # print("===================")
        return AnswerService.submit_answer(
            db=db,
            current_user=current_user,
            question_id=answer.question_id,
            candidate_answer=answer.candidate_answer,
            time_taken=answer.time_taken,
            timed_out=answer.timed_out,
        )
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500,detail=str(e))