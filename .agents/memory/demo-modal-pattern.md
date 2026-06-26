---
name: Demo modal pattern
description: How the Book a Demo modal is wired — context, rendering, anti-bot, and form approach.
---

# Book a Demo Modal Pattern

## The rule
`BookDemoModal` is rendered **once** at the root in `App.tsx`, inside `DemoModalProvider`. Any component that needs to open it imports `useDemoModal()` and calls `openDemoModal()`. Never link to Calendly — always use this hook.

**Why:** Single modal instance avoids duplicate DOM, shared open/close state, no prop-drilling.

## How to apply
1. Import `useDemoModal` from `@/contexts/DemoModalContext`
2. Call `const { openDemoModal } = useDemoModal()` inside the component
3. Wire `onClick={openDemoModal}` to the CTA button — remove any `<a href="https://calendly.com/...">` wrapper

## Anti-bot: Cloudflare Turnstile
- Frontend (`BookDemoModal.tsx`): Loads `challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`, renders the widget explicitly into a `ref` div when the modal opens, removes it on close. Token stored in `turnstileToken` state; submit button disabled until non-empty.
- Form payload includes `cfTurnstileToken` field (not in DB schema — stripped server-side).
- Backend (`POST /api/demo-request`): verifies token against Cloudflare siteverify API using `TURNSTILE_SECRET_KEY` env var (falls back to Cloudflare test key `1x0000000000000000000000000000000AA` if env var absent). Returns 400 on failure.
- Frontend site key: `VITE_TURNSTILE_SITE_KEY` env var (falls back to test key `1x00000000000000000000AA`).
- To go live: register domain at dash.cloudflare.com → Turnstile, get real site key + secret key, set both as env vars.

## Backend
- Table: `demo_requests` (schema in `shared/schema.ts`)
- Endpoint: `POST /api/demo-request` (routes.ts) — Turnstile check first, then saves to DB, appends to Google Sheets "Demo Requests" tab, posts to Slack (including phone field) via `server/slack.ts`, sends admin email
- Admin endpoint: `GET /api/admin/demo-requests`
- Slack helper (`server/slack.ts`) reads `SLACK_WEBHOOK_URL` env var; gracefully no-ops if absent
