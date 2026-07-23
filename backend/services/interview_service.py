from datetime import UTC, datetime
from sqlalchemy.orm import Session, joinedload
from models.answer import Answer
from models.interview import Interview
from models.question import Question
from models.resume import Resume
from services.question_service import QuestionService

class InterviewService:

    @staticmethod
    def start_interview(db: Session,user_id: int):
        resume = (db.query(Resume).filter(Resume.user_id == user_id).first())
        if resume is None:
            raise ValueError("Please upload your resume first.")
        existing = (db.query(Interview).filter(Interview.user_id == user_id,Interview.status == "in_progress").first())
        if existing:
            unanswered = (
                db.query(Question).outerjoin(Answer,Question.id == Answer.question_id)
                .filter(Question.interview_id == existing.id,Answer.id.is_(None))
                .order_by(Question.question_order).first()
            )
            if unanswered:
                raise ValueError("An interview is already in progress.")
            existing.status = "completed"
            existing.completed_at = datetime.now(UTC)
            db.commit()
        interview = Interview(user_id=user_id,resume_id=resume.id,status="in_progress")
        db.add(interview)
        db.commit()
        db.refresh(interview)
        first = QuestionService.generate_first_question(resume.interview_context)
        question = Question(
            interview_id=interview.id,
            question_text=first["question"],
            difficulty=first["difficulty"],
            question_order=1,
            time_limit_seconds=first["time_limit_seconds"]
        )
        db.add(question)
        db.commit()
        db.refresh(question)
        return interview, question

    @staticmethod
    def finish_interview(db: Session,interview: Interview):
        interview.status = "completed"
        interview.completed_at = datetime.now(UTC)
        db.commit()
        db.refresh(interview)
        return interview
    
    @staticmethod
    def get_current_interview(db: Session,user_id: int):
        interview = (db.query(Interview).filter(Interview.user_id == user_id,Interview.status == "in_progress").first())
        if interview is None:
            return None
        current_question = (db.query(Question).outerjoin(Answer,Question.id == Answer.question_id)
            .filter(Question.interview_id == interview.id,Answer.id.is_(None))
            .order_by(Question.question_order).first()
        )
        if current_question is None:
            InterviewService.finish_interview(db,interview)
            return None
        answered = (db.query(Answer).filter(Answer.interview_id == interview.id).count())

        return {
            "interview_id": interview.id,
            "status": interview.status,
            "answered_questions": answered,
            "current_question": current_question
        }
    
    @staticmethod
    def get_latest_result(db: Session, user_id: int):
        interview = (
            db.query(Interview)
            .options(
                joinedload(Interview.answers),
                joinedload(Interview.questions),
                joinedload(Interview.violations)
            )
            .filter(
                Interview.user_id == user_id,
                Interview.status == "completed"
            )
            .order_by(Interview.completed_at.desc())
            .first()
        )
        if not interview:
            return None
        answered = len(interview.answers)
        total_questions = len(interview.questions)
        scores = [
            answer.score
            for answer in interview.answers
            if answer.score is not None
        ]
        average_score = (round(sum(scores) / len(scores), 2) if scores else 0)
        feedbacks = [ answer.feedback for answer in interview.answers if answer.feedback]
        overall_feedback = ("\n".join(feedbacks[:3]) if feedbacks else "No feedback available.")
        return {
            "interview_id": interview.id,
            "status": interview.status,
            "average_score": average_score,
            "overall_feedback": overall_feedback,
            "questions_answered": answered,
            "total_questions": total_questions,
            "violation_count": len(interview.violations),
            "completed_at": interview.completed_at
        }