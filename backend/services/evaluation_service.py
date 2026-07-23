import json
import re
from services.gemini_service import gemini_service

class EvaluationService:
    @staticmethod
    def evaluate_answer(interview_context: str,current_question: str,candidate_answer: str,question_number: int):
        prompt = f"""
You are an expert Technical Interviewer.

Candidate Resume Context:
-------------------------
{interview_context}

Current Question:
-----------------
{current_question}

Candidate Answer:
-----------------
{candidate_answer}

Question Number:
----------------
{question_number}

Your task:

Evaluate the answer like a real technical interviewer.

Return ONLY valid JSON.

Rules:

- Score between 0 and 10.
- Feedback should be concise (2-4 sentences).
- Decide the next difficulty:
    - score >= 8 -> hard
    - score >= 5 -> medium
    - otherwise easy
- Generate ONE follow-up technical interview question.
- Base it on the resume.
- Make it progressively harder if the score is high.
- Do NOT repeat previous questions.
- Do NOT include markdown.
- Do NOT include explanations.
- Return JSON only.

Example:

{{
    "score":8.5,
    "feedback":"Good explanation. You clearly understood your project architecture but could discuss scalability in more depth.",
    "difficulty":"medium",
    "next_question":"How did you optimize database queries in your Movie Zone project?"
}}
"""
        response = gemini_service.generate_text(prompt=prompt,temperature=0.3,max_tokens=300)
        try:
            cleaned = re.sub(r"```json|```", "", response).strip()
            data = json.loads(cleaned)
            return {
                "score": float(data["score"]),
                "feedback": data["feedback"],
                "difficulty": data["difficulty"].lower(),
                "next_question": data["next_question"]
            }
        except Exception:
            return {
                "score": 5.0,
                "feedback": "Unable to fully evaluate the answer. Proceeding with the interview.",
                "difficulty": "medium",
                "next_question": "Can you explain another important project from your resume?"
            }