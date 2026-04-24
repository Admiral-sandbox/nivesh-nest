from typing import Optional
from app.db.seed_data import SCHEMES
from app.schemas.scheme import Scheme
from app.services.verification import is_verified_official_source


def list_schemes(
    search: Optional[str] = None,
    min_amount: Optional[int] = None,
    max_amount: Optional[int] = None,
    risk_level: Optional[str] = None,
    category: Optional[str] = None,
) -> list[Scheme]:
    results = [s for s in SCHEMES if is_verified_official_source(str(s.official_source))]

    if search:
        q = search.strip().lower()
        results = [s for s in results if q in s.name_en.lower() or q in s.name_hi.lower()]

    if min_amount is not None:
        results = [s for s in results if s.max_investment is None or s.max_investment >= min_amount]

    if max_amount is not None:
        results = [s for s in results if s.min_investment <= max_amount]

    if risk_level:
        results = [s for s in results if s.risk_level.lower() == risk_level.lower()]

    if category:
        results = [s for s in results if s.category.lower() == category.lower()]

    return results


def get_scheme_by_slug(slug: str) -> Scheme | None:
    for scheme in SCHEMES:
        if scheme.slug == slug and is_verified_official_source(str(scheme.official_source)):
            return scheme
    return None
