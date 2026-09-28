from fastapi import APIRouter, status, Depends, HTTPException
from fastapi.concurrency import run_in_threadpool
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from backend.schemas.login_schemas import LoginInput
from backend.schemas.auth_schemas import TokenResponse
from backend.models.user import User
from backend.jwt.create_jwt import verify_password, create_access_token
from backend.extension import get_db

router = APIRouter()


@router.post("/login", response_model=TokenResponse, status_code=status.HTTP_200_OK)
async def login(payload: LoginInput, db: AsyncSession = Depends(get_db)):
    email = payload.email.strip().lower()

    user = await db.scalar(select(User).where(User.email == email))
    if not user:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid email or password")

    if not await run_in_threadpool(verify_password, payload.password, user.hashed_password):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid email or password")

    token = create_access_token({"sub": str(user.id), "email": user.email})
    return TokenResponse(access_token=token, token_type="bearer")