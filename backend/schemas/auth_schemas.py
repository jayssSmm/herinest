from pydantic import BaseModel, EmailStr, Field, field_validator, model_validator
import re

class SignInInput(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    ph_number: str
    password: str = Field(min_length=8, max_length=72)
    confirm_password: str

    @field_validator("name")
    @classmethod
    def strip_name(cls, v: str) -> str:
        return v.strip()

    @field_validator("ph_number")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        cleaned = re.sub(r"[\s\-()]", "", v)
        if not re.fullmatch(r"\+?\d{10,15}", cleaned):
            raise ValueError("Phone number must have 10-15 digits (optional leading +)")
        return cleaned

    @field_validator("password")
    @classmethod
    def validate_password(cls, v: str) -> str:
        if len(v.encode("utf-8")) > 72:
            raise ValueError("Password must be at most 72 bytes (bcrypt limit)")
        return v

    @model_validator(mode="after")
    def passwords_match(self):
        if self.password != self.confirm_password:
            raise ValueError("Passwords do not match")
        return self


class VerifyOTPInput(BaseModel):
    email: EmailStr
    otp: str = Field(pattern=r"^\d{6}$")


class MessageResponse(BaseModel):
    message: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
