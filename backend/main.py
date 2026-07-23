from fastapi import FastAPI
from database import engine,Base
from models.user import User
from models.resume import Resume
from models.interview import Interview
from models.question import Question
from models.answer import Answer
from models.violation import Violation
from routers.auth import router as auth_router
from routers.admin import router as admin_router
from routers.resume import router as resume_router
from routers.interview import router as interview_router
from sqlalchemy import text
from database import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from routers.violation import router as violation_router
from fastapi.middleware.cors import CORSMiddleware
from config import settings
app = FastAPI(title="AI Interviewer")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)
app.include_router(auth_router)
app.include_router(admin_router)
app.include_router(resume_router)
app.include_router(interview_router)
app.include_router(violation_router)
Base.metadata.create_all(bind=engine)
@app.get("/")
async def root():
    return {"message": "Welcome to the AI Interviewer API!"}
@app.get("/db-test")
def db_test(db: Session = Depends(get_db)):
    result = db.execute(text("SELECT NOW()"))
    return {"database_time": str(result.scalar())}