from fastapi import APIRouter, Query, HTTPException
from app.schemas.scheme import AssistantQuery
from app.services.assistant import recommend_schemes
from app.services.schemes import get_scheme_by_slug, list_schemes
from app.services.verification import source_trust_score

router = APIRouter(prefix="/api", tags=["NiveshNest"])


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/schemes")
def schemes(
    search: str | None = None,
    min_amount: int | None = Query(None, ge=0),
    max_amount: int | None = Query(None, ge=0),
    risk_level: str | None = None,
    category: str | None = None,
):
    return list_schemes(search=search, min_amount=min_amount, max_amount=max_amount, risk_level=risk_level, category=category)


@router.get("/schemes/{slug}")
def scheme_detail(slug: str):
    scheme = get_scheme_by_slug(slug)
    if not scheme:
        raise HTTPException(status_code=404, detail="Scheme not found")
    payload = scheme.model_dump()
    payload["trust_score"] = source_trust_score(str(scheme.official_source))
    return payload


@router.post("/assistant")
def assistant(body: AssistantQuery):
    return recommend_schemes(body)
