# BuildMoat handover: Claude Code and Railway

Checked 25 December 2026. This is an operational handover, not a migration or deployment. No production data was exported and the live site was not redeployed.

## Current deployment

- Public site: `https://buildmoat.co.uk`
- Replit secondary domain: `https://buildmoat.replit.app`
- Current deployment type: Replit Autoscale.
- Replit build command: `npm run build`
- Replit run command: `npm run start`
- The current deployment was reported as successful when checked. Do not assume a future Railway deployment is configured.

## Build and runtime

```sh
npm ci
npm run dev
npm run build
npm run start
npm run check
```

- `npm run dev` starts the Express server with Vite on port 5000.
- `npm run build` builds the Vite client, bundles the Express entry point into `dist`, then prerenders public pages.
- `npm run start` runs `dist/index.js` with `NODE_ENV=production`.
- The server listens on `0.0.0.0` and `PORT`, defaulting to 5000.
- `npm run db:push` runs Drizzle Kit against `DATABASE_URL`. Do not run this against production without a reviewed migration plan.
- Replit uses Node.js 20 and PostgreSQL 16 modules. `replit.nix` also installs Chromium, font and graphics libraries, and LibreOffice is listed in `.replit`.
- `replit.nix` packages: Chromium, fontconfig, Cairo, Pango, libxkbcommon, ALSA, Mesa, libdrm, expat, X11 libraries, cups, atk, dbus, nspr, nss and glib.

## Environment variables and secrets

Secret values are intentionally not included here. The following secrets are configured in Replit's **shared** environment, so they are available to both development and production:

| Name | Purpose found in code |
| --- | --- |
| `AI_INTEGRATIONS_OPENAI_API_KEY` | Credential for Replit's OpenAI integration. |
| `AI_INTEGRATIONS_OPENAI_BASE_URL` | Base URL for that integration; the value was not inspected. |
| `BEEHIIV_API_KEY` | Beehiiv newsletter subscription API. |
| `BEEHIIV_PUBLICATION_ID` | Beehiiv publication identifier. |
| `BUILDMOAT_API_KEY` | Preferred SendGrid API-key variable; also gates the legacy diagnostic purge endpoint. |
| `NEON_DATABASE_URL` | Separate development database connection. It is not the production database. |
| `RESEND_API_KEY` | Sends AI Authority and Value Assessment reports through Resend. |
| `SENDGRID_API_KEY` | SendGrid mail delivery fallback and SMTP mail delivery. |
| `SESSION_SECRET` | Express session signing. It is set in production: **yes**. |
| `SLACK_BOT_TOKEN` | Slack Web API authentication. |
| `SLACK_CHANNEL_ID` | Slack destination. This name is also present as a non-secret environment variable. |
| `SLACK_WEBHOOK` | No use found in application source; purpose not verified. |
| `SLACK_WEBHOOK_URL` | No use found in application source; purpose not verified. |
| `STRIPE_SECRET_KEY` | Live Stripe API key, selected when `NODE_ENV=production`. |
| `STRIPE_TEST_SECRET_KEY` | Test Stripe API key, selected outside production. |
| `STRIPE_TEST_WEBHOOK_SECRET` | Test-mode webhook signature verification. |
| `STRIPE_WEBHOOK_SECRET` | Live webhook signature verification. |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID used by the browser. |

Shared non-secret Replit variables:

| Name | Purpose |
| --- | --- |
| `GOOGLE_SHEET_ID` | Spreadsheet targeted through the Google Sheets Replit connector. |
| `SLACK_CHANNEL_ID` | Duplicates the shared secret of the same name; reconcile this duplicate during migration. |
| `PORT` | Replit runtime port; `.replit` sets it to 5000. |

Replit injects runtime and connector variables such as `DATABASE_URL`, `NODE_ENV`, `REPLIT_DOMAINS`, `REPLIT_CONNECTORS_HOSTNAME`, `REPL_IDENTITY`, `WEB_REPL_RENEWAL`, and PostgreSQL connection fields. Their values are not included. Do not copy Replit connector identity values into Railway.

The following names are referenced by source but were not present in the configured environment inventory:

| Name | Behavior or migration note |
| --- | --- |
| `TURNSTILE_SECRET_KEY` | Not configured. In production, demo-request handling skips server-side Turnstile verification when absent. |
| `APP_BASE_URL` | Optional; code falls back to the Replit domain or `buildmoat.co.uk`. Set to the production base URL in Railway. |
| `AUTHORITY_ASSESSMENT_RETENTION_DAYS` | Optional; defaults to 730 days. |
| `RESEND_FROM_EMAIL` | Optional; email code falls back to `hello@buildmoat.co.uk`. |
| `SENDGRID_FROM_EMAIL` | Optional; email code falls back to `hello@buildmoat.co.uk`. |
| `CHROMIUM_PATH` | Optional browser binary override; Replit supplies system Chromium. |

## Database

- **Production provider:** Replit-managed PostgreSQL, accessed through the Neon serverless driver.
- **Production owner:** The database is managed by this Replit project. The account owner's legal identity was not verified.
- **Production PostgreSQL version:** 16.16.
- **Production `SESSION_SECRET`:** Set.
- **Development and production:** Separate databases. Replit's `DATABASE_URL` maps to the environment being used. The separately configured `NEON_DATABASE_URL` is classified as a development connection.
- **Migration warning:** `server/db.ts` falls back from `DATABASE_URL` to `NEON_DATABASE_URL`. Set Railway's `DATABASE_URL` explicitly to the intended production database before starting the app; do not let the fallback point production traffic at the old development database.

Read-only production row counts queried on 25 December 2026:

| Table | Rows |
| --- | ---: |
| `assessment_answers` | 120 |
| `assessments` | 4 |
| `authority_value_assessments` | 0 |
| `compliance_waitlist` | 2 |
| `demo_requests` | 1 |
| `leads` | 10 |
| `paid_resource_orders` | 0 |
| `product_assessment_answers` | 60 |
| `product_assessments` | 3 |
| `product_leads` | 3 |
| `skills_mapper_leads` | 3 |
| `smf_diagnostic_leads` | 2 |
| `smf_diagnostic_sessions` | 16 |
| `users` | 1 |
| `waitlist_emails` | 22 |

The SMF Diagnostic page and links were removed earlier, but its database tables and backend routes remain. The counts above include the retained records.

### Export a full production database backup yourself

No dump was created for this handover. In Replit, open **Database → Production Database → Settings** and copy the production connection string. In a Replit Shell, run:

```sh
read -rs PROD_URL; printf '\n'; pg_dump "$PROD_URL" --no-owner --no-privileges -f production-backup.sql; unset PROD_URL
```

Paste the copied connection string only when the shell waits for input; it will not echo. Download `production-backup.sql` from the Files panel, store it securely outside GitHub, then delete it from the workspace. Never add the dump to Git or deploy it with the app. Close the shell after clearing the variable.

## Replit services and integrations

- **Google Sheets connector:** Used by form and lead flows through the `google-sheet` Replit connector.
- **SendGrid connector:** The mail helper first checks `BUILDMOAT_API_KEY` and `SENDGRID_API_KEY`; when neither is usable, it can retrieve credentials through the Replit `sendgrid` connector. Several email paths use SendGrid API/SMTP directly.
- **Resend:** Assessment report email is sent directly to `https://api.resend.com/emails` with `RESEND_API_KEY`.
- **Replit OpenAI integration:** The credentials and integration are configured, and chat/audio/image route modules exist. I found no registration of those routes from the active server entry point, so active application use is **not verified**.
- **Replit object storage:** No application reference or package use found.
- **Replit scheduled deployments:** None found. Authority-assessment retention cleanup is an in-process daily timer in the web server, with a 730-day default. It runs at startup and once per day per running instance; it is not a durable scheduler. The legacy SMF purge endpoint is manual and API-key gated.
- **GitHub and connected services:** GitHub is used for source control. Replit's connected Google Sheets, Resend and SendGrid integrations are workspace integrations, not transferable Railway credentials.

## External service URLs

| Service | Endpoint or use |
| --- | --- |
| BuildMoat production | `https://buildmoat.co.uk` |
| Stripe API | Stripe SDK default API host, `https://api.stripe.com` |
| Stripe webhook | `POST https://buildmoat.co.uk/api/stripe/webhook` |
| Resend | `https://api.resend.com/emails` |
| SendGrid | SendGrid Mail API via SDK; SMTP host `smtp.sendgrid.net`, port 587 |
| Beehiiv | `https://api.beehiiv.com/v2/publications/{publicationId}/subscriptions` |
| Slack | `https://slack.com/api/conversations.open` and `https://slack.com/api/chat.postMessage` |
| Cloudflare Turnstile | `https://challenges.cloudflare.com/turnstile/v0/api.js` and `/turnstile/v0/siteverify` |
| Google Analytics | `https://www.googletagmanager.com/gtag/js?id={measurementId}` |
| Google Sheets | Sheets API v4 through the Replit connector; the application calls `/v4/spreadsheets/...` connector paths. |
| OpenAI | Replit AI integration base URL from `AI_INTEGRATIONS_OPENAI_BASE_URL`; exact host not verified. |

The Stripe webhook URL is the currently deployed endpoint. After a Railway cutover, update the Stripe webhook destination and verify the matching live signing secret in Railway before routing production traffic.

## Domain and DNS

- Domain: `buildmoat.co.uk`.
- The supplied Resend domain panel screenshot showed GoDaddy as provider and the domain as verified for sending. Public nameservers currently resolve to `ns33.domaincontrol.com` and `ns34.domaincontrol.com`, consistent with GoDaddy DNS. The registrar record itself was not independently checked: **NOT VERIFIED**.
- DNS was queried publicly on 25 December 2026. Records observed:
  - Apex `A`: `34.111.179.208`
  - `www` `CNAME`: `buildmoat.co.uk`
  - Apex `MX` priority 0: `buildmoat-co-uk.mail.protection.outlook.com`
  - Apex `TXT`: `replit-verify=1345cfe9-edc7-4012-858c-324c028c46c5`
  - Apex `TXT`: `NETORGFT19935659.onmicrosoft.com`
  - Apex `TXT`: `v=spf1 include:secureserver.net -all`
  - Apex `TXT`: `google-site-verification=4ddeMVGl2m9AwPNuY7Krwq7K-37BzRBV8djgvDrpWd8`
  - `_dmarc` `TXT`: `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;`
  - `resend._domainkey` has a public DKIM TXT key. The key value is intentionally omitted here; it is public DNS data, not an app credential.
  - `send` `CNAME`: `send.forge.rmta.net`
  - `send` `MX` priority 10: `feedback.forge.rmta.net`
  - `send` `TXT`: `v=spf1 include:_spf.forge.rmta.net ~all`
  - No apex AAAA or CAA record was returned by the DNS lookup.

DNS can change. Re-check it at the registrar before cutover. The registrar, DNS host and mail provider are separate settings; confirm account ownership and access manually.

## File audit

- The three requested Northvale demonstration GIFs were present in the workspace but not committed before this handover. They are included in this handover commit.
- The audit found PDF files required by the resource download routes and paid-resource configuration missing from the current worktree. Exact historical originals were recovered from Git history before `7bbd7c5`, not recreated.
- The original anxiety-guide and transformation-gap PDFs had timestamped filenames while route configuration expected different names. The route entries now point to the exact historical filenames.
- All PDF references in `PAID_RESOURCES`, `DOWNLOADABLE_RESOURCES`, the resource definitions and the direct PDF download route resolve to workspace files after restoration.
- `BuildMoat_GRC_Career_Course.pdf` is the exact historical file, but it is a one-page PDF containing only “AI-Proof Your GRC Career Course DRAFT”. It is not a complete paid deliverable. Review or replace it before accepting further sales; no replacement was fabricated here.

## Known issues and migration checks

- `npm run check` currently reports existing TypeScript errors in `client/src/pages/examples/Services.tsx`, the Replit batch/chat/image integration modules, and `server/storage.ts`. The issue list was present before this handover; the build command is separate and has succeeded.
- The production build has emitted a PostCSS plugin warning and a large frontend bundle warning (about 982 KB). These did not stop the build.
- Express sessions use an in-memory store, so sessions are lost on restart and are not shared across scaled instances. The cookie is configured with `secure: false`; review this before Railway production use.
- The server has a fallback session secret string. Railway must set a strong `SESSION_SECRET`; never rely on that fallback.
- `TURNSTILE_SECRET_KEY` is absent, so production demo requests skip server-side Turnstile verification.
- `APP_BASE_URL` is absent and has a Replit-oriented fallback. Set it to `https://buildmoat.co.uk` in the production environment.
- Confirm SendGrid and Resend sender-domain authorization, Beehiiv publication access, Google Sheets access, Slack destination, GA consent behavior, and Stripe live/test webhook secrets in their respective provider accounts.
- Do not run database schema pushes or route production traffic to Railway until the production database has been backed up, restored and verified there.

## Manual actions for the owner

1. Export and securely store the production database using the read-only backup steps above; do not commit the dump.
2. Confirm access to the GoDaddy/DNS and Microsoft 365 mail accounts. Confirm the active domain registrar, which remains **NOT VERIFIED** in this handover.
3. Create Railway environment variables from the names above using secret storage, not a committed `.env` file. Set `DATABASE_URL`, `SESSION_SECRET`, `APP_BASE_URL`, and the provider credentials explicitly. Do not reuse the development database URL for production.
4. Restore the production database to the chosen Railway PostgreSQL service and verify schema and row counts before switching traffic.
5. Review the draft GRC Career Course PDF and all email/Stripe configuration before accepting paid orders on a new deployment.
6. Only after an explicit cutover decision, update DNS and Stripe's webhook destination. This handover did not change DNS, Stripe settings, or the live deployment.
