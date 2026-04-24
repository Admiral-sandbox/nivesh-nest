from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, HttpUrl


class Scheme(BaseModel):
    id: str
    slug: str
    name_en: str
    name_hi: str
    category: str
    description_en: str
    description_hi: str
    min_investment: int
    max_investment: Optional[int] = None
    tenure: str
    risk_level: str
    suitable_for: list[str]
    age_eligibility: str
    tax_benefit: str
    payout_type: str
    lock_in: str
    interest_info: str
    ministry: str
    official_source: HttpUrl
    last_updated: datetime
    last_verified_at: datetime
    verification_status: str = Field(default="verified")


class AssistantQuery(BaseModel):
    query: str = Field(min_length=3, max_length=500)
    language: str = Field(default="en", pattern="^(en|hi)$")


class AssistantResponse(BaseModel):
    summary: str
    recommendations: list[dict]
    disclaimer: str
    follow_up: list[str]
