# AI Authority & Value Assessment

## Purpose and scope

The public `/assessment` route is a free, deterministic assessment for one AI-enabled business workflow. It helps a financial institution describe its commercial opportunity, institutional accountability, delegated authority, controls, customer protections, evidence and readiness to extend autonomy.

The assessment is not legal advice, a regulatory compliance determination, independent assurance, deployment approval or a forecast of savings. It does not calculate an overall compliance score or invent commercial metrics. Participant-provided estimates are labelled as unverified.

The existing `/self-assessment` path serves the same new experience. The previous individual AI-readiness questionnaire is no longer the public `/assessment` experience.

## Participant journey

1. The landing page explains the purpose and expected completion time. It does not request contact details.
2. The participant completes four progressive sections: organisation and workflow, commercial context, authority and controls, and readiness.
3. The form requests contact details only after the questions are complete. Marketing opt-in is optional and separate.
4. The server applies versioned rules, stores the result and returns seven findings immediately.
5. SendGrid emails the detailed report. If delivery fails, the on-screen findings remain available and the participant can request a limited, rate-controlled resend.
6. The participant can assess another workflow without re-entering contact details.

Unsubmitted answers and contact drafts persist in the current browser tab's `sessionStorage`; the draft is cleared after successful submission or when the tab session ends. The client does not send answers or contact details to analytics.

## Scoring and classification

The assessment rules are deterministic. They use no LLM or paid model API. Seven public dimensions are returned:

- Commercial opportunity
- Senior Manager accountability
- Delegated business authority
- Runtime enforcement
- Business and customer protection
- Evidence and accountability readiness
- Autonomy expansion readiness

Each finding reflects participant-provided information and is not independently verified. Public results do not include internal lead classification, qualification points, product-fit decisions, pilot readiness or urgent-review flags.

The internal commercial qualification score is separate from pilot readiness. Classification uses mandatory target-organisation, defined-use-case, execution-opportunity, authority-relevance and product-fit gates. Current product-fit validation is deliberately narrow: the registry presently recognises credit-limit management through an API, business application or workflow platform. Other potentially relevant workflows require manual product-fit review rather than an automatic fit claim. Update `PRODUCT_FIT_REGISTRY` only after product capabilities are verified.

UK regulated organisations receive a conditional SMF reference question. The assessment records the participant's selection and the accountable function for the workflow separately. A participant's own job title or SMF status does not automatically assign accountability to that person. Overseas respondents are asked about equivalent executive accountability.

## Data handling and administration

- The assessment table stores contact information, questionnaire answers, seven public findings, separate internal qualification details, email delivery status and follow-up status.
- Free-text fields are sanitised and limited in length. The page instructs participants not to submit customer-identifying or confidential case information.
- Only authenticated administrators can list, classify for follow-up, or delete assessment records. The access token hash and idempotency key are excluded from the admin response.
- The report resend endpoint verifies a high-entropy per-submission token, limits attempts to five, and applies a 30-second cooldown.
- Assessment records are automatically purged after 730 days by default, matching the website's stated 24-month retention period. `AUTHORITY_ASSESSMENT_RETENTION_DAYS` can set a value from 30 to 3,650 days. Admins can also delete a record sooner.
- Assessment marketing subscription occurs only after an explicit opt-in.
- Founder notification is sent for sandbox candidates, partnership reviews, urgent live-workflow findings and high-potential manual product-fit reviews.

The internal dashboard is `/admin/authority-assessments`, linked from the unified admin inbox. It supports filters for classification, sector, workflow, stage, authority finding, commercial finding, submission date and follow-up status.

## Development and release

The new table has been applied to the development database. Production schema changes remain subject to the normal Replit Publish schema review. Do not add startup-time DDL or run schema changes against production manually.

Before broadening the product-fit registry or changing scoring, add a scenario test for the affected organisation, workflow, role and readiness path, increment `AUTHORITY_ASSESSMENT_RULES_VERSION`, and verify both the public report and internal qualification output. The current rules version is `2026-12-21.3`.
