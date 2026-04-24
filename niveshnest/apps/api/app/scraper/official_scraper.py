"""
Scraper scaffold for official sources only.
This module is intentionally conservative and validates domains before returning records.
"""
from bs4 import BeautifulSoup
import httpx
from app.services.verification import is_verified_official_source


def fetch_official_page(url: str) -> str:
    if not is_verified_official_source(url):
        raise ValueError("Unverified source domain")
    with httpx.Client(timeout=20) as client:
        response = client.get(url)
        response.raise_for_status()
        return response.text


def parse_scheme_title(html: str) -> str:
    soup = BeautifulSoup(html, "html.parser")
    title = soup.find("title")
    return title.get_text(strip=True) if title else "Untitled Scheme"
