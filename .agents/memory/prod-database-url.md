---
name: Production DATABASE_URL
description: Why DATABASE_URL crashes the app in Cloud Run production and how it's fixed.
---

# Production DATABASE_URL

## The rule
`server/db.ts` must use `process.env.DATABASE_URL || process.env.NEON_DATABASE_URL` — not `DATABASE_URL` alone.

**Why:** Replit's Neon integration auto-injects `DATABASE_URL` at runtime in the dev environment, but Cloud Run production only has the explicitly-configured `NEON_DATABASE_URL` secret. Using `DATABASE_URL` alone causes `db.ts` to throw at module load, crashing the app before it can respond to the health-check probe — the promote step then fails with no runtime logs.

**How to apply:** Any time `db.ts` is touched or a new database connection file is added, ensure the connection string reads both env var names. The current fix is already in `server/db.ts`.
