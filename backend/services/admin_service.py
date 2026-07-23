from sqlalchemy import func
from sqlalchemy.orm import Session
from models.user import User
from models.interview import Interview
from models.answer import Answer
from models.violation import Violation

class AdminService:
    @staticmethod
    def get_dashboard_summary(db: Session):
        total_candidates = (db.query(User).filter(User.role == "candidate").count())
        total_interviews = (db.query(Interview).count())
        completed_interviews = (db.query(Interview).filter(Interview.status == "completed").count())
        running_interviews = (db.query(Interview).filter(Interview.status == "in_progress").count())
        average_score = (db.query(func.avg(Answer.score)).scalar())
        return {
            "total_candidates": total_candidates,
            "total_interviews": total_interviews,
            "completed_interviews": completed_interviews,
            "running_interviews": running_interviews,
            "average_score": round(average_score or 0, 2)
        }
    
    @staticmethod
    def get_all_interviews(db):
        interviews = db.query(Interview).all()
        results = []
        for interview in interviews:
            avg_score = (db.query(func.avg(Answer.score)).filter(Answer.interview_id == interview.id).scalar())
            results.append({
                "id": interview.id,
                "candidate_name": interview.user.username,
                "candidate_email": interview.user.email,
                "status": interview.status,
                "started_at": interview.started_at,
                "completed_at": interview.completed_at,
                "average_score": round(avg_score or 0, 2)
            })
        return results
    
    @staticmethod
    def get_interview_details(db: Session, interview_id: int):
        interview = (db.query(Interview).filter(Interview.id == interview_id).first())
        if not interview:
            return None
        avg_score = (db.query(func.avg(Answer.score)).filter(Answer.interview_id == interview.id).scalar())
        question_details = []
        violation_details = []
        for violation in interview.violations:
            violation_details.append({
                "type": violation.type,
                "confidence": violation.confidence,
                "timestamp": violation.timestamp
            })
        for question in sorted(interview.questions, key=lambda q: q.question_order):
            answer = next(( ans for ans in interview.answers if ans.question_id == question.id),None)
            
            question_details.append({
                "question_order": question.question_order,
                "question": question.question_text,
                "answer": answer.candidate_answer if answer else "",
                "score": answer.score if answer else None,
                "feedback": answer.feedback if answer else None,
                "time_taken": answer.time_taken if answer else 0,
                "timed_out": answer.timed_out if answer else False
            })
        return {
            "id": interview.id,
            "candidate_name": interview.user.username,
            "candidate_email": interview.user.email,
            "status": interview.status,
            "started_at": interview.started_at,
            "completed_at": interview.completed_at,
            "average_score": round(avg_score or 0, 2),
            "violations": violation_details,
            "questions": question_details
        }