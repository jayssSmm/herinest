from backend.redis.redis import redis_client, pending_key, otp_key, cooldown_key, level_key, attempts_key
import json
from fastapi import HTTPException, status

COOLDOWN_STEP_MINUTES = 5
COOLDOWN_LEVEL_TTL_SECONDS = 24*60*60

async def clear_pending(email: str) -> None:
    """Remove the pending signup and its OTP key (if any)."""
    raw = await redis_client.get(pending_key(email))
    keys = [pending_key(email)]
    if raw:
        otp = json.loads(raw).get("otp")
        if otp:
            keys.append(otp_key(email, otp))
    await redis_client.delete(*keys)


async def ensure_not_in_cooldown(email: str) -> None:
    ttl = await redis_client.ttl(cooldown_key(email))
    if ttl and ttl > 0:
        minutes = -(-ttl // 60)  # ceil
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Too many wrong attempts. Try again in about {minutes} minute(s).",
            headers={"Retry-After": str(ttl)},
        )


async def start_cooldown(email: str) -> int:
    """Start the next cooldown (5, 10, 15, ... min). Returns its length in minutes."""
    level = await redis_client.incr(level_key(email))
    await redis_client.expire(level_key(email), COOLDOWN_LEVEL_TTL_SECONDS)

    minutes = COOLDOWN_STEP_MINUTES * level
    await redis_client.set(cooldown_key(email), "1", ex=minutes * 60)
    await redis_client.delete(attempts_key(email))
    await clear_pending(email)  # OTP is burned; user must sign up again after cooldown
    return minutes