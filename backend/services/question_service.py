from services.gemini_service import gemini_service
class QuestionService:
    @staticmethod
    def generate_first_question(interview_context: str):
        prompt = f"""
You are a Senior Technical Interviewer.

Candidate Resume
================
{interview_context}

Your task is to generate ONLY the FIRST interview question.

Rules:

- Ask exactly ONE question.
- This is Question 1.
- Difficulty must be EASY.
- Personalize the question using the resume.
- Prefer asking about one project.
- If there are no projects, ask about one technical skill.
- Ask the candidate to explain their implementation or approach.
- Do NOT ask system design questions.
- Do NOT ask architecture redesign questions.
- Do NOT ask multiple questions.
- Do NOT ask behavioral or HR questions.
- Do NOT use markdown.
- Do NOT use numbering.
- Do NOT use quotation marks.
- Return ONLY the interview question.

Good Examples:

Can you explain the overall workflow of your Movie Zone project?

Can you walk me through your AI-Based Road Accident Risk Prediction project?

Can you explain how you implemented authentication in your Movie Zone application?

Return ONLY the interview question.
"""
        question = gemini_service.generate_text(prompt=prompt,temperature=0.3,max_tokens=200)
        return {
            "question": question.strip(),
            "difficulty": "easy",
            "time_limit_seconds": 60
        }