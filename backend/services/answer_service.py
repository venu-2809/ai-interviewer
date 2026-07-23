from sqlalchemy.orm import Session
from models.answer import Answer
from models.interview import Interview
from models.question import Question
from models.resume import Resume
from models.user import User
from services.evaluation_service import EvaluationService
from services.interview_service import InterviewService
MAX_QUESTIONS = 20

class AnswerService:
    @staticmethod
    def submit_answer(db: Session,current_user: User,question_id: int,candidate_answer: str,time_taken: int,timed_out: bool):
        question = (db.query(Question).filter(Question.id == question_id).first())
        if question is None:
            raise ValueError("Question not found.")
        interview = (db.query(Interview).filter(Interview.id == question.interview_id).first())
        if interview is None:
            raise ValueError("Interview not found.")
        
        # print("========== ANSWER DEBUG ==========")
        # print("Question ID:", question.id)
        # print("Question Interview ID:", question.interview_id)
        # print("Interview ID:", interview.id)
        # print("Interview Status:", interview.status)
        # print("Interview User:", interview.user_id)
        # print("Current User:", current_user.id)
        # print("==================================")

        if interview.user_id != current_user.id:
            raise ValueError("Unauthorized interview.")
        if interview.status != "in_progress":
            raise ValueError("Interview already completed.")
        existing = (db.query(Answer).filter(Answer.question_id == question.id).first())
        if existing:
            raise ValueError("Question already answered.")
        resume = (db.query(Resume).filter(Resume.id == interview.resume_id).first())
        if resume is None:
            raise ValueError("Resume not found.")
        if timed_out:
            evaluation = EvaluationService.evaluate_answer(
                interview_context=resume.interview_context,
                current_question=question.question_text,
                candidate_answer=candidate_answer or "",
                question_number=question.question_order
            )
            evaluation["feedback"] = ("Time expired. "+ evaluation["feedback"])
        else:
            evaluation = EvaluationService.evaluate_answer(
                interview_context=resume.interview_context,
                current_question=question.question_text,
                candidate_answer=candidate_answer,
                question_number=question.question_order
            )
        answer = Answer(
            interview_id=interview.id,
            question_id=question.id,
            candidate_answer=candidate_answer,
            score=evaluation["score"],
            feedback=evaluation["feedback"],
            time_taken=time_taken,
            timed_out=timed_out
        )
        db.add(answer)
        db.commit()
        db.refresh(answer)
        if question.question_order == MAX_QUESTIONS:
            InterviewService.finish_interview(db,interview,)
            return {
                "saved": True,
                "score": evaluation["score"],
                "feedback": evaluation["feedback"],
                "next_question": None,
                "is_finished": True
            }
        next_question = Question(
            interview_id=interview.id,
            question_text=evaluation["next_question"],
            difficulty=evaluation["difficulty"],
            question_order=question.question_order + 1,
            time_limit_seconds=60
        )
        db.add(next_question)
        db.commit()
        db.refresh(next_question)
        return {
            "saved": True,
            "score": evaluation["score"],
            "feedback": evaluation["feedback"],
            "next_question": next_question,
            "is_finished": False
        }