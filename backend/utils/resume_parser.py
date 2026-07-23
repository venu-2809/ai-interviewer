import fitz
from docx import Document

class ResumeParser:
    @staticmethod
    def extract_pdf(path: str) -> str:
        document = fitz.open(path)
        text = ""
        for page in document:
            text += page.get_text()
        document.close()
        return text
    
    @staticmethod
    def extract_docx(path: str) -> str:
        document = Document(path)
        text = "\n".join(paragraph.text for paragraph in document.paragraphs)
        return text
    @staticmethod
    def extract(path: str):
        if path.lower().endswith(".pdf"):
            return ResumeParser.extract_pdf(path)
        if path.lower().endswith(".docx"):
            return ResumeParser.extract_docx(path)
        return ""