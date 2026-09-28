from redis import asyncio as aioredis
import os

REDIS_URL = os.getenv("REDIS_URL")

redis_client = aioredis.from_url(REDIS_URL, decode_responses=True)

def otp_key(email: str, otp: str) -> str:
    return f"{email}:{otp}"            # <email>:<otp>


def pending_key(email: str) -> str:
    return f"pending:{email}"          # pending signup data (hashed password etc.)


def attempts_key(email: str) -> str:
    return f"otp_attempts:{email}"


def level_key(email: str) -> str:
    return f"otp_level:{email}"


def cooldown_key(email: str) -> str:
    return f"otp_cooldown:{email}"