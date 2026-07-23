from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from database import get_db
from dependencies.auth import get_current_user
from models.user import User
from schemas.auth import LoginRequest, Token
from schemas.user import UserCreate, UserResponse
from services.auth_service import AuthService

router = APIRouter(prefix="/auth",tags=["Authentication"])

@router.post("/register",response_model=UserResponse,status_code=status.HTTP_201_CREATED)
def register(user: UserCreate,db: Session = Depends(get_db)):
    try:
        return AuthService.register_user(db, user)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,detail=str(e))
    
@router.post("/login",response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(),db: Session = Depends(get_db)):
    credentials = LoginRequest(email=form_data.username,password=form_data.password)
    try:
        result = AuthService.login(db, credentials)
        return Token(access_token=result["access_token"],token_type=result["token_type"])
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail=str(e))
    
@router.get("/me",response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user