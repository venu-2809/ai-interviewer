from sqlalchemy.orm import Session
from models.violation import Violation
from schemas.violation import ViolationCreate


class ViolationService:

    @staticmethod
    def create_violation(db: Session, violation: ViolationCreate):
        db_violation = Violation(interview_id=violation.interview_id,type=violation.type,confidence=violation.confidence)
        db.add(db_violation)
        db.commit()
        db.refresh(db_violation)
        return db_violation