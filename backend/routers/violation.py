from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from schemas.violation import ViolationCreate, ViolationResponse
from services.violation_service import ViolationService

router = APIRouter(prefix="/violations",tags=["Violations"])

@router.post("/",response_model=ViolationResponse)
def create_violation(violation: ViolationCreate,db: Session = Depends(get_db)):
    return ViolationService.create_violation(db,violation)