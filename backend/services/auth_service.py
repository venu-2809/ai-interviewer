from sqlalchemy import select
from sqlalchemy.orm import Session
from models.user import User
from schemas.user import UserCreate
from schemas.auth import LoginRequest
from utils.security import (hash_password,verify_password,create_access_token)

class AuthService:
    @staticmethod
    def get_user_by_email(db: Session, email: str) -> User | None:
        statement = select(User).where(User.email == email)
        result = db.execute(statement)
        return result.scalar_one_or_none()
    
    @staticmethod
    def register_user(db: Session, user: UserCreate) -> User:
        existing_user = AuthService.get_user_by_email(db,user.email)
        if existing_user:
            raise ValueError("Email is already registered.")
        new_user = User(username=user.username,email=user.email,hashed_password=hash_password(user.password))
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        return new_user

    @staticmethod
    def authenticate_user(db: Session,credentials: LoginRequest) -> User | None:
        user = AuthService.get_user_by_email(db,credentials.email)
        if not user:
            return None
        if not verify_password(credentials.password,user.hashed_password):
            return None
        return user

    @staticmethod
    def login(db: Session,credentials: LoginRequest) -> dict:
        user = AuthService.authenticate_user(db,credentials)
        if not user:
            raise ValueError("Invalid email or password.")
        access_token = create_access_token(data={"sub": user.email,"role": user.role})
        return {"access_token": access_token,"token_type": "bearer","user": user}