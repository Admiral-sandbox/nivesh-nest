# NiveshNest

NiveshNest is a trust-first discovery platform for Indian government-backed savings and investment schemes.

## Monorepo Structure

- `apps/web` - Next.js TypeScript frontend
- `apps/api` - FastAPI backend, verification and scraping service
- `prisma` - SQL schema reference
- `packages/shared` - shared contracts placeholder

## Features in this MVP

- Premium blue-white trust-first UI
- Landing page, dashboard, explore, detail, compare, assistant pages
- Bilingual support (English/Hindi) with language toggle
- Government source verification logic
- Filterable scheme directory
- AI assistant API scaffold with safe recommendation pipeline
- Scraper scaffold + ingestion and domain validation
- Seed data for major government/post-office schemes
- Secure defaults: input validation, safe link handling, disclaimers

## Frontend Setup

```bash
npm install
npm run dev:web
```

App runs at `http://localhost:3000`.

Set environment in `apps/web/.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## Backend Setup

```bash
cd apps/api
python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs at `http://localhost:8000/docs`.

## Trust and Verification Policy

- Only domains from government/authorized allowlist can be marked verified.
- Every scheme carries `official_source`, `verification_status`, and `last_verified_at`.
- Chatbot and UI only emit verified official links.

## Disclaimer

NiveshNest provides informational guidance only and is **not licensed financial advice**. Users should verify details on official portals before investing.
