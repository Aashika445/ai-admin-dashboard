from datetime import datetime
from decimal import Decimal
from pydantic import BaseModel, ConfigDict, EmailStr, Field

class RegisterRequest(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    is_active: bool
    created_at: datetime | None = None
    model_config = ConfigDict(from_attributes=True)

class UserUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=100)
    is_active: bool | None = None

class OrderCreate(BaseModel):
    customer_name: str = Field(min_length=2, max_length=120)
    product: str = Field(min_length=2, max_length=160)
    amount: Decimal = Field(gt=0)
    status: str = Field(default="Pending", pattern="^(Pending|Processing|Completed|Cancelled)$")

class OrderUpdate(BaseModel):
    customer_name: str | None = Field(default=None, min_length=2, max_length=120)
    product: str | None = Field(default=None, min_length=2, max_length=160)
    amount: Decimal | None = Field(default=None, gt=0)
    status: str | None = Field(default=None, pattern="^(Pending|Processing|Completed|Cancelled)$")

class OrderResponse(BaseModel):
    id: int
    customer_name: str
    product: str
    amount: Decimal
    status: str
    created_at: datetime | None = None
    model_config = ConfigDict(from_attributes=True)

class AIChatRequest(BaseModel):
    message: str = Field(min_length=2, max_length=2000)

class AISearchRequest(BaseModel):
    query: str = Field(min_length=2, max_length=500)

class SentimentRequest(BaseModel):
    review_text: str = Field(min_length=3, max_length=4000)
    customer_name: str | None = Field(default=None, max_length=120)
