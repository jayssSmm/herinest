import asyncio
import base64
import os
import time
from email.message import EmailMessage

import httpx

OTP_TTL_SECONDS = 60 * 5

_gmail_token = {"value": None, "expires_at": 0.0}
_gmail_lock = asyncio.Lock()


async def _get_gmail_access_token(client: httpx.AsyncClient) -> str:
    async with _gmail_lock:
        if _gmail_token["value"] and time.time() < _gmail_token["expires_at"] - 60:
            return _gmail_token["value"]

        resp = await client.post(
            "https://oauth2.googleapis.com/token",
            data={
                "client_id": os.getenv("GMAIL_CLIENT_ID"),
                "client_secret": os.getenv("GMAIL_CLIENT_SECRET"),
                "refresh_token": os.getenv("GMAIL_REFRESH_TOKEN"),
                "grant_type": "refresh_token",
            },
        )
        if resp.status_code != 200:
            print("GOOGLE TOKEN ERROR:", resp.status_code, resp.text)
        resp.raise_for_status()
        data = resp.json()
        _gmail_token["value"] = data["access_token"]
        _gmail_token["expires_at"] = time.time() + int(data.get("expires_in", 3600))
        return _gmail_token["value"]


async def send_otp_email(to_email: str, otp: str) -> None:
    sender = os.getenv("GMAIL_SENDER")

    msg = EmailMessage()
    msg["To"] = to_email
    msg["From"] = sender
    msg["Subject"] = "Your verification code"
    msg.set_content(
        f"Your verification code is {otp}.\n"
        f"It expires in {OTP_TTL_SECONDS // 60} minutes. "
        "If you didn't request this, you can ignore this email."
    )
    raw = base64.urlsafe_b64encode(msg.as_bytes()).decode()

    async with httpx.AsyncClient(timeout=15) as client:
        token = await _get_gmail_access_token(client)
        resp = await client.post(
            "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
            headers={"Authorization": f"Bearer {token}"},
            json={"raw": raw},
        )
        if resp.status_code != 200:
            print("GMAIL SEND ERROR:", resp.status_code, resp.text)
        resp.raise_for_status()