import re
from app.schemas.scheme import AssistantResponse, AssistantQuery
from app.services.schemes import list_schemes


def _extract_budget(query: str) -> int | None:
    amount_match = re.search(r"(\d{2,7})", query.replace(",", ""))
    return int(amount_match.group(1)) if amount_match else None


def recommend_schemes(payload: AssistantQuery) -> AssistantResponse:
    q = payload.query.lower()
    budget = _extract_budget(q)

    candidates = list_schemes(min_amount=budget) if budget else list_schemes()

    ranked = []
    for scheme in candidates:
        score = 0
        if "tax" in q and "tax" in scheme.category.lower():
            score += 3
        if "child" in q or "daughter" in q or "????" in q:
            if "child" in scheme.category.lower() or any("child" in t for t in scheme.suitable_for):
                score += 4
        if "senior" in q or "parents" in q or "??????" in q:
            if "senior" in scheme.category.lower() or any("senior" in t for t in scheme.suitable_for):
                score += 4
        if "low" in q or "safe" in q or "??" in q:
            if scheme.risk_level.lower() == "low":
                score += 2
        score += 1
        ranked.append((score, scheme))

    ranked.sort(key=lambda x: x[0], reverse=True)
    top = [item[1] for item in ranked[:3]]

    if payload.language == "hi":
        summary = "???? ?????? ?? ???? ?? ???????? ?????? ??????? ???? ?? ????"
        disclaimer = "?? ???? ??????? ?? ??? ??, ????? ???? ????? ????? ?? ???? ???????? ????? ????? ??????"
        follow_up = ["???? ?? ???? ?? ?????? ?????? ????? ????", "???? ?? ????? ??? ???? ??????? ????? ????? ????"]
    else:
        summary = "Based on your goal, these verified government-backed schemes are most relevant."
        disclaimer = "Informational guidance only, not licensed financial advice. Always verify on official portals."
        follow_up = ["Do you want options filtered by tenure?", "Should I focus on tax-saving schemes only?"]

    recommendations = [
        {
            "name": s.name_hi if payload.language == "hi" else s.name_en,
            "reason": ("Low-risk and government-verified source") if payload.language == "en" else "?? ????? ?? ?????? ???????? ?????",
            "official_link": str(s.official_source),
            "tenure": s.tenure,
            "min_investment": s.min_investment,
            "risk": s.risk_level,
            "verification_status": s.verification_status,
        }
        for s in top
    ]

    return AssistantResponse(
        summary=summary,
        recommendations=recommendations,
        disclaimer=disclaimer,
        follow_up=follow_up,
    )
