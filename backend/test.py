from services.gemini_service import gemini_service

prompt = """
You are a technical interviewer.

Candidate Skills:
- Java
- Spring Boot
- SQL

Candidate Project:
Movie Zone using React and Express.

Generate ONE interview question.
Return ONLY the question.
"""

print(gemini_service.generate_text(prompt))