from google import genai
from google.genai import types
from config import settings

class GeminiService:
    def __init__(self):
        if not settings.GEMINI_API_KEY:
            raise ValueError("GEMINI_API_KEY not found in .env")
        self.client = genai.Client(api_key=settings.GEMINI_API_KEY)
        self.model = settings.GEMINI_MODEL
    def generate_text(self,prompt: str,temperature: float = 0.5,max_tokens: int = 512) -> str:
        response = self.client.models.generate_content(
            model=self.model,
            contents=prompt,
            config=types.GenerateContentConfig(
            temperature=temperature,
            max_output_tokens=max_tokens,
            thinking_config=types.ThinkingConfig(thinking_budget=0)
        )
        )

        # print("=" * 100)
        # print("MODEL:", self.model)
        # print("=" * 100)
        # print(response)
        # print("=" * 100)

        # print("TEXT:")
        # print(repr(response.text))
        # print("=" * 100)

        return response.text.strip()

gemini_service = GeminiService()