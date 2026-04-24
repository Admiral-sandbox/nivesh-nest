from urllib.parse import urlparse
from app.core.config import settings


TRUSTED_SECOND_LEVELS = {
    "gov.in",
    "nic.in",
    "india.gov.in",
    "indiapost.gov.in",
    "nsiindia.gov.in",
}


def is_verified_official_source(url: str) -> bool:
    try:
        host = (urlparse(url).hostname or "").lower()
        if not host:
            return False
        allowed = set(settings.allowed_official_domains) | TRUSTED_SECOND_LEVELS
        return any(host == d or host.endswith(f".{d}") for d in allowed)
    except Exception:
        return False


def source_trust_score(url: str) -> int:
    if not is_verified_official_source(url):
        return 0
    host = (urlparse(url).hostname or "").lower()
    if host.endswith("india.gov.in"):
        return 100
    if host.endswith("gov.in"):
        return 96
    if host.endswith("nic.in"):
        return 95
    return 90
