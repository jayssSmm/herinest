import json

from fastapi import Depends, APIRouter, HTTPException, status
from fastapi.concurrency import run_in_threadpool
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession
from string import digits


from backend.schemas.auth_schemas import MessageResponse, TokenResponse, VerifyOTPInput, SignInInput
from backend.extension import get_db, engine
from backend.redis.redis import redis_client, level_key, cooldown_key

from backend.models.user import User

from backend.otp.otp_cooldown import ensure_not_in_cooldown, clear_pending, pending_key, otp_key, attempts_key, start_cooldown
from backend.otp.send_otp import send_otp_email

from backend.jwt.create_jwt import hash_password, generate_otp, create_access_token

MAX_ATTEMPTS = 3
OTP_TTL_SECONDS = 5*60
ATTEMPT_WINDOW_SECONDS = 60*60

router = APIRouter()

@router.post("/sigin", response_model=MessageResponse, status_code=status.HTTP_202_ACCEPTED)
async def sigin(payload: SignInInput, db: AsyncSession = Depends(get_db)):
    email = payload.email.strip().lower()

    await ensure_not_in_cooldown(email)

    # Read-only check; no writes to Postgres before OTP verification
    if await db.scalar(select(User.id).where(User.email == email)):
        raise HTTPException(status.HTTP_409_CONFLICT, "Email is already registered")

    # Replace any earlier pending signup / OTP for this email
    await clear_pending(email)

    hashed_password = await run_in_threadpool(hash_password, payload.password)
    otp = generate_otp()

    pipe = redis_client.pipeline()
    pipe.set(
        pending_key(email),
        json.dumps(
            {
                "name": payload.name,
                "ph_number": payload.ph_number,
                "hashed_password": hashed_password,
                "otp": otp,  # only kept so the old OTP key can be cleaned up
            }
        ),
        ex=OTP_TTL_SECONDS,
    )
    pipe.set(otp_key(email, otp), "1", ex=OTP_TTL_SECONDS)
    await pipe.execute()

    try:
        await send_otp_email(email, otp)
    except Exception as e:
        await clear_pending(email)
        print(e)
        raise HTTPException(
            status.HTTP_502_BAD_GATEWAY, "Could not send the OTP email. Please try again."
        )

    return MessageResponse(message="OTP sent to your email. It is valid for 5 minutes.")

OTP_LENGTH = 6  # match whatever generate_otp() actually produces — adjust if different

@router.post("/verify-otp", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def verify_otp(payload: VerifyOTPInput, db: AsyncSession = Depends(get_db)):
    email = payload.email.strip().lower()

    await ensure_not_in_cooldown(email)

    attempts = await redis_client.incr(attempts_key(email))
    if attempts == 1:
        await redis_client.expire(attempts_key(email), ATTEMPT_WINDOW_SECONDS)
    if attempts > MAX_ATTEMPTS:
        raise HTTPException(
            status.HTTP_429_TOO_MANY_REQUESTS, "Too many attempts. Please try again later."
        )

    remaining = MAX_ATTEMPTS - attempts

    OTP_LENGTH = 6

    if not payload.otp.isdigit() or len(payload.otp) != OTP_LENGTH:
        raise HTTPException(
            status.HTTP_400_BAD_REQUEST,
            f"Invalid OTP. {remaining} attempt(s) remaining.",
        )

    raw_pending = await redis_client.get(pending_key(email))
    if not raw_pending:
        raise HTTPException(
            status.HTTP_400_BAD_REQUEST,
            "No pending signup found or the OTP has expired. Please sign up again.",
        )

    if not await redis_client.exists(otp_key(email, payload.otp)):
        if attempts >= MAX_ATTEMPTS:
            minutes = await start_cooldown(email)
            raise HTTPException(
                status.HTTP_429_TOO_MANY_REQUESTS,
                f"Too many wrong attempts. Try again in {minutes} minute(s).",
                headers={"Retry-After": str(minutes * 60)},
            )
        raise HTTPException(
            status.HTTP_400_BAD_REQUEST,
            f"Invalid OTP. {remaining} attempt(s) remaining.",
        )

    # OTP is correct -> first (and only) write to Postgres
    data = json.loads(raw_pending)
    user = User(
        name=data["name"],
        email=email,
        ph_number=data["ph_number"],
        hashed_password=data["hashed_password"],
    )
    db.add(user)
    try:
        await db.commit()
    except IntegrityError:
        await db.rollback()
        await clear_pending(email)
        raise HTTPException(status.HTTP_409_CONFLICT, "Email is already registered")

    await redis_client.delete(
        otp_key(email, payload.otp),
        pending_key(email),
        attempts_key(email),
        level_key(email),
        cooldown_key(email),
    )

    return TokenResponse(access_token=create_access_token(user))