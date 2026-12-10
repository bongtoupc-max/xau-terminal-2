# XAUUSD Terminal — Phase 1
1. `cp .env.example .env.local` and add a free Twelve Data key (server-only).
2. `npm install && npm test && npm run dev`
3. Deploy: Vercel (set TWELVE_DATA_API_KEY in project env). Phases 2–5 need a long-running worker (Railway/VPS) for scheduler, SSE, DB.
