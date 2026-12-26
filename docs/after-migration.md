# After the migration: known problems

The site is being moved from Replit to Railway as it is. Nothing on this list
was fixed during the move. Unless marked "new", each item was already there.

## Before or at launch

- **Create the admin login table (new).** Run `docs/session-table.sql` once on
  the production Neon database. Admin login fails without it.
- **Confirm which database is production.** `HANDOVER.md` says it is
  `DATABASE_URL`; `.agents/memory/prod-database-url.md` says production used
  `NEON_DATABASE_URL`. Check which holds the real data before exporting.
- **Test the Skills Mapper with a real OpenAI key (new).** It now uses
  `gpt-6-luna`, which has not been called yet. If OpenAI rejects the request,
  visitors get a short generic summary and the only sign is
  "OpenAI report generation failed" in the server log.
- **Test the Docker image (new).** It has not been built yet.
- **All email now goes through Resend (new).** Set `RESEND_API_KEY`, and check
  that the Resend plan's daily and monthly limits cover every email the site
  sends. No real email has been sent through the new code yet.
- **Google Sheets needs new credentials (new).** Replit's connection does not
  work elsewhere. Set `GOOGLE_SHEET_ID` and `GOOGLE_SERVICE_ACCOUNT_JSON`, and
  share the sheet with that service account. Without them, leads are not copied
  to Sheets.
- **Do not merge `railway-migration` into `main` while Replit is live.** Replit
  would then need the new settings and the login table too.

## Products and content

- **The GRC Career Course file is a placeholder.**
  `attached_assets/BuildMoat_GRC_Career_Course.pdf` is one page reading
  "AI-Proof Your GRC Career Course DRAFT". The server still accepts £299
  payments for it, although no page on the site offers a buy button.
- **The course has no page.** `/resources/products/grc-career-course` shows
  "not found", but Skills Mapper reports can link to it.
- **`/smf-diagnostic` does not exist.** The Resources, resource detail and
  Starter Kit pages link to it.
- **Privacy policy.** The hosting and database entries changed, but the
  effective date still says June 2026. OpenAI, Stripe, Resend, Beehiiv and Slack
  are used by the site but are not in the data sharing list. The list still names
  SendGrid for email delivery, which the site no longer uses.

## Faults

- **`/admin/authority-assessments` returns a 404 status** when opened directly.
- **React hydration errors** (#418, #423, #425) appear in the browser console on
  every page. The pages still display.
- **11 TypeScript errors** from `npm run check`. They do not stop the build.
- **The Skills Mapper shows a general error if `OPENAI_API_KEY` is missing.**
  The clear message is only in the server log and response.

- **`BUILDMOAT_API_KEY` is still needed for one thing.** It protects the clean-up
  of expired SMF diagnostic data. It is no longer used for email.

## Leftovers from Replit

- `.replit`, `replit.nix`, `replit.md` and `scripts/post-merge.sh` are kept while
  the live site runs on Replit. The last one runs `db:push`.
- `server/replit_integrations/` and `client/replit_integrations/` are unused.
- `pnpm-lock.yaml` is unused and no longer matches `package.json`.
