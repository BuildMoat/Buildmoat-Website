---
name: Demo modal pattern
description: How the Book a Demo modal is wired — context, rendering, and form approach.
---

# Book a Demo Modal Pattern

## The rule
`BookDemoModal` is rendered **once** at the root in `App.tsx`, inside `DemoModalProvider`. Any component that needs to open it imports `useDemoModal()` and calls `openDemoModal()`. Never link to Calendly — always use this hook.

**Why:** Single modal instance avoids duplicate DOM, shared open/close state, no prop-drilling.

## How to apply
1. Import `useDemoModal` from `@/contexts/DemoModalContext`
2. Call `const { openDemoModal } = useDemoModal()` inside the component
3. Wire `onClick={openDemoModal}` to the CTA button — remove any `<a href="https://calendly.com/...">` wrapper

## Math CAPTCHA approach
Client generates a random a op b question (op ∈ {+, −, ×}), stores the expected answer in component state, checks it before calling the API. Refreshes automatically on wrong answer. No third-party CAPTCHA service needed.

## Backend
- Table: `demo_requests` (schema in `shared/schema.ts`)
- Endpoint: `POST /api/demo-request` (routes.ts) — saves to DB, appends to Google Sheets "Demo Requests" tab, posts to Slack via `server/slack.ts`, sends admin email
- Admin endpoint: `GET /api/admin/demo-requests`
- Slack helper (`server/slack.ts`) gracefully no-ops if `SLACK_WEBHOOK_URL` is absent
