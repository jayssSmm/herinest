# OTP Verification — Changes Log

## Goal
Add an OTP verification popup to the signup flow: after `/sigin` succeeds, show
a modal asking for the OTP, submit it to `/verify-otp`, and on success store
the access token and redirect to `/`.

---

## 1. Frontend — `Signup.jsx`

**Where:** signup page component (React + react-router).

**What changed:**
- Added `useNavigate` from `react-router-dom` for the post-verification redirect.
- Added state for the OTP popup: `showOtpPopup`, `otp`, `otpError`, `verifying`.
- Added state for signup-level feedback: `signupError`, `signingUp`.
- `handleSignup`:
  - Now checks `response.ok`. On failure (e.g. `409` "Email is already
    registered"), shows `data.detail` inline above the form instead of
    silently logging it.
  - On success (`202`), opens the OTP popup instead of doing nothing further.
- Added `handleVerifyOtp`:
  - Posts `{ email, otp }` to `/verify-otp`.
  - On failure, shows `data.detail` inline inside the popup (wrong OTP, rate
    limit, cooldown, expired signup, etc. — all surfaced from the backend's
    `HTTPException` messages).
  - On success, stores `data.access_token` in `localStorage` and navigates to
    `/`.
- Added the popup UI: a fixed overlay containing an OTP input, inline error
  area, and the footer text *"OTP sent to your email. It is valid for 5
  minutes."*
- **Deliberately not included**, per your answers:
  - No close/cancel button on the popup — must verify or abandon the page.
  - No "Resend OTP" button (no dedicated resend endpoint exists; resending
    would just mean calling `/sigin` again).

**Why:** the original component had no popup, no error handling on `/sigin`,
and nowhere to catch or use the OTP or the token from `/verify-otp`.

---

## 2. Backend — `auth_schemas.py`

**Where:** `VerifyOTPInput` schema.

**What changed:**
```python
# before
otp: str = Field(pattern=r"^\d{6}$")

# after
otp: str
```

**Why:** the `pattern` constraint made Pydantic reject malformed OTPs at the
schema layer with a raw `422 Unprocessable Entity`, before the route handler
ever ran. That meant the handler's own format check and its clean `400`
response were unreachable dead code. Moving the format check into the handler
gives consistent, custom error messages for every failure case (malformed,
wrong, expired, rate-limited) instead of a generic framework-level 422 for
one specific case.

**Root cause of "the fix isn't working":** across several turns, `curl` kept
returning `422` with the old pattern message even after the code was
"changed." `grep -n "otp" auth_schemas.py` confirmed the file on disk still
had the old `Field(pattern=...)` line — the edit had never actually been
saved/applied. This was a save/edit issue, not a logic issue.

---

## 3. Backend — `verify_otp` route handler

**Where:** `POST /verify-otp`.

**What changed:**
```python
attempts = await redis_client.incr(attempts_key(email))
if attempts == 1:
    await redis_client.expire(attempts_key(email), ATTEMPT_WINDOW_SECONDS)
if attempts > MAX_ATTEMPTS:
    raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "Too many attempts. Please try again later.")

remaining = MAX_ATTEMPTS - attempts          # <-- moved up

OTP_LENGTH = 6

if not payload.otp.isdigit() or len(payload.otp) != OTP_LENGTH:
    raise HTTPException(status.HTTP_400_BAD_REQUEST, f"Invalid OTP. {remaining} attempt(s) remaining.")
```

Two bugs fixed:
1. **Undefined `digits`** — the original format check was
   `if payload.otp not in digits:`, referencing a name that was never
   defined anywhere (would have raised `NameError` → `500` if it had ever
   been reached). Replaced with a real check:
   `not payload.otp.isdigit() or len(payload.otp) != OTP_LENGTH`.
2. **`remaining` used before definition** — it was only computed later,
   inside the wrong-OTP branch, but the format-check branch (which runs
   first) also referenced it. Moved the `remaining = MAX_ATTEMPTS - attempts`
   line up so both branches can use it safely.

**Why:** without these fixes, a malformed OTP (non-numeric or wrong length)
would have crashed the handler with a `500` instead of returning the
intended `400 "Invalid OTP. N attempt(s) remaining."` message.

---

## Net result
- `/sigin` → `202` with `{"message": "OTP sent to your email. It is valid for 5 minutes."}`, popup opens.
- `/verify-otp`:
  - Malformed OTP → `400` (was `500`, then briefly `422` until the schema/save issue was fixed).
  - Wrong OTP → `400` with remaining-attempts count.
  - Too many attempts → `429` with cooldown minutes.
  - Expired/missing pending signup → `400`.
  - Success → `201` with `{ access_token, token_type }`; frontend stores the
    token in `localStorage` and redirects to `/`.