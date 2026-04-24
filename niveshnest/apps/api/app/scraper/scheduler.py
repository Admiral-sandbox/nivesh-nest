import time
from datetime import datetime
from app.db.seed_data import SCHEMES
from app.services.verification import is_verified_official_source


def refresh_scheme_data() -> dict:
    verified_count = sum(1 for s in SCHEMES if is_verified_official_source(str(s.official_source)))
    return {
        "checked_at": datetime.utcnow().isoformat(),
        "total": len(SCHEMES),
        "verified": verified_count,
        "flagged": len(SCHEMES) - verified_count,
    }


if __name__ == "__main__":
    while True:
        snapshot = refresh_scheme_data()
        print("[scheduler]", snapshot)
        time.sleep(3600)
