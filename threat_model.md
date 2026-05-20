# Threat Model

## Project Overview

BuildMoat is a public-facing React + Express application for lead generation, downloadable resources, waitlists, AI-generated reports, and lightweight admin review of captured submissions. Production traffic terminates at Replit-managed TLS, and the main live backend surface is the Express API in `server/routes.ts` backed by PostgreSQL via Drizzle.

## Assets

- **Admin account and session state** — the `users` table, password hashes, reset tokens, and `connect.sid` session cookies protect access to the internal lead inbox and all captured submissions.
- **Lead and submission data** — names, emails, company names, roles, assessment answers, AI-readiness details, and waitlist entries are business-sensitive and contain personal data.
- **Generated report content** — AI Skills Mapper reports may contain detailed business and compliance context supplied by users.
- **Payment and fulfillment flow** — Stripe checkout metadata, purchase confirmation flow, and paid/downloadable resource delivery control access to paid content.
- **Application secrets and connector credentials** — SendGrid, Beehiiv, Google Sheets, Stripe, database, and Replit connector credentials allow external side effects and must stay server-only.

## Trust Boundaries

- **Browser to Express API** — all `/api/*` inputs are attacker-controlled and must be validated, rate-limited where abuse matters, and never trusted because the frontend is public.
- **Express API to PostgreSQL** — the server has broad database access; auth, authorization, and safe query construction must hold at the API layer.
- **Express API to external services** — SendGrid, Beehiiv, Google Sheets, Stripe, and OpenAI calls cross into paid/side-effecting systems; abuse can create cost, spam, or data leakage.
- **Public to authenticated/admin** — public marketing and lead-capture routes are unauthenticated, while `/api/admin/*` data access must remain restricted to valid admin sessions.
- **Production to dev-only/unmounted code** — `server/replit_integrations/*` exists in the repo but is not currently mounted by `server/index.ts` or `server/routes.ts`; ignore unless future scans confirm production reachability.

## Scan Anchors

- **Production entry points:** `server/index.ts`, `server/routes.ts`, `server/storage.ts`, `shared/schema.ts`
- **Highest-risk code areas:** auth/session logic in `server/index.ts` + `server/routes.ts`; public form endpoints that trigger email/AI/payment side effects in `server/routes.ts`; admin data endpoints under `/api/admin/*`
- **Public surfaces:** contact, newsletter, assessments, waitlists, downloads, AI Skills Mapper, Stripe checkout/webhook
- **Authenticated/admin surfaces:** `/api/auth/session`, `/api/auth/logout`, `/api/admin/leads`, `/api/admin/product-leads`, `/api/admin/waitlist`, `/api/admin/compliance-waitlist`, `/api/admin/skills-mapper`
- **Usually ignore unless mounted later:** `server/replit_integrations/chat`, `server/replit_integrations/audio`, `server/replit_integrations/image`

## Threat Categories

### Spoofing

The admin surface relies on username/password login plus Express sessions. The application must ensure session cookies are unpredictable, protected with production-safe cookie settings, and never reused across privilege changes. Password reset links must be generated from trusted origin data so attackers cannot poison reset flows.

### Tampering

Public endpoints accept rich user input that is later emailed, stored, or used in AI prompts. The backend must continue validating all request bodies server-side, keep user-controlled identifiers constrained to allowlisted resources, and avoid trusting client-supplied business logic such as prices, scores, or resource paths.

### Information Disclosure

Admin endpoints expose all captured leads and submissions, so authorization failures would leak sensitive business and personal data. Generated reports, payment metadata, and operational errors must not leak secrets or internal details through API responses, client-rendered HTML, or misrouted emails.

### Denial of Service

Several public endpoints trigger expensive side effects: OpenAI generation, SendGrid delivery, Google Sheets writes, Beehiiv subscriptions, database inserts, and Stripe interactions. These routes must have abuse controls so unauthenticated attackers cannot turn the public site into a spam relay, cost-amplification point, or inbox/resource exhaustion vector.

### Elevation of Privilege

The main privilege boundary is between the public internet and the admin inbox APIs. Every admin endpoint must enforce server-side authentication and, if more than one account type exists later, explicit authorization. Password reset, login, and session handling must not let attackers obtain admin access through fixation, brute-force, token leakage, or other authentication bypass paths.
