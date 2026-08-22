# BuildMoat — Paid AI Accountability Starter Kit
## Implementation Prompt for Dev Agent

## Objective

Add a paid digital product to the existing BuildMoat Resources area:

> **AI Accountability Starter Kit**  
> *A practical governance pack for material AI-enabled workflows*

The product must help regulated financial-services teams establish a practical accountability baseline for a priority AI workflow. It is an implementation toolkit, not a generic paid article and not a promise of regulatory compliance.

This product supports the BuildMoat commercial ladder:

1. Free resources: educate and create urgency.
2. Free SMF Accountability Diagnostic: surface an individual or organisational gap.
3. **Paid AI Accountability Starter Kit (£495 + VAT):** enable a team to begin implementation.
4. Paid Executive Accountability Review (£2,500 + VAT): private workshop and decision memo.
5. AI Accountability Diagnostic (£7,500–£10,000): tailored four-week assessment.
6. BuildMoat Co-pilot: managed recurring accountability service.

## Product positioning

### Core promise

> Establish a practical accountability baseline for one priority AI-enabled workflow in one working day.

### Short description

A practical implementation pack for financial-services teams that need to define AI authority, ownership, evidence, change controls and intervention arrangements for a material AI-enabled use case.

### Intended buyers

- Chief Compliance Officers and Heads of Compliance.
- Chief Risk Officers and Operational Risk leaders.
- SMF holders and senior accountable executives.
- MLROs and Financial Crime leaders.
- Heads of AI, Technology, Data and Product.
- Business owners of customer, compliance or operational AI workflows.

### Important claim guardrails

Do not claim, imply or suggest that this product:

- Makes a firm “FCA compliant”, “SM&CR compliant”, or “Consumer Duty compliant”.
- Provides regulatory certification, audit assurance, legal advice or a “reasonable steps defence”.
- Guarantees safe AI, prevents all errors, or replaces management judgment.
- Is an FCA-endorsed product or template.
- Provides technical runtime controls, cryptographic evidence stores, universal agent discovery, real-time drift enforcement or full workflow integration today.

Use this wording where relevant:

> The AI Accountability Starter Kit is an operational governance resource. It does not provide legal advice, regulatory certification, audit assurance or a substitute for a firm’s own governance, risk-management, data-protection and compliance responsibilities.

Use only careful regulatory framing:

> The FCA’s approach to AI is principles-based, outcomes-focused and technology-neutral. The Kit is designed to help teams apply existing governance expectations proportionately to AI-enabled workflows.

## URL and navigation

Create the product page at:

`/resources/ai-accountability-starter-kit`

Add a visible card for it on `/resources` in a new featured block called:

**Implementation tools**

Do not place it behind a login until payment. The sales page must be publicly viewable and indexable.

Add related-resource links to:

- `/resources/ai-use-case-accountability-record`
- `/resources/ai-autonomy-risk-matrix`
- `/resources/ai-accountability-readiness-checklist`
- `/smf-diagnostic`

## Pricing and checkout

### Public price

**£495 + VAT**

Display clearly beside the primary purchase CTA.

### Payments

Use the site’s existing payment solution if there is one. If there is no payment setup, implement Stripe Checkout.

Requirements:

- Use Stripe Checkout in GBP.
- Collect UK VAT where the existing business configuration requires it; do not invent a VAT registration number.
- Collect purchaser name, organisation, work email and billing details.
- Send a purchase confirmation email.
- After successful payment, show a thank-you page with immediate download links.
- Email the same download links to the purchaser.
- The download should be available only after payment, using expiring/signed links if the stack supports them.
- Track `starter_kit_checkout_started`, `starter_kit_purchased`, and each individual download event.

If Stripe cannot be connected without user credentials, implement all UI, routes, success/cancel pages and a clearly documented environment-variable/configuration checklist. Do not use fake payment processing in production.

### Purchase CTA text

Primary: **Get the Starter Kit — £495 + VAT**

Secondary (non-purchase): **View the free Accountability Record**

The secondary CTA links to `/resources/ai-use-case-accountability-record`.

## Page SEO

**Title:** AI Accountability Starter Kit for Financial Services | BuildMoat

**Meta description:** A practical governance toolkit for financial-services teams defining AI authority, accountability, evidence, change controls and intervention for material workflows.

**Open Graph title:** AI Accountability Starter Kit | BuildMoat

**Open Graph description:** Define authority, ownership, evidence and intervention for a priority AI-enabled workflow.

Use `Product` structured data only if it accurately reflects the visible product, price and currency. Do not add ratings/reviews schema unless genuine reviews exist.

## Design requirements

- Match existing BuildMoat brand, typography, spacing, colours and component library.
- The look should be executive, clean and enterprise-grade—not “course marketplace” or overly consumer.
- Use a subtle “Paid implementation kit” label in the hero.
- Include a price card that remains visible or easy to access on desktop.
- Make mobile layout fully responsive.
- Ensure keyboard accessibility, semantic headings, visible focus states, appropriate colour contrast and labelled form controls.
- Avoid stock imagery unless already established in the existing site design. Prefer simple line icons, subtle abstract diagrams and document previews.
- Do not use false scarcity such as countdown timers or “only 3 left”.

# Full product-page copy

## Hero

**Eyebrow:** Paid implementation kit

**H1:** Build an accountable AI workflow in one working day

**Subheading:** A practical governance pack for financial-services teams that need to define authority, ownership, evidence and intervention for a material AI-enabled use case.

**Price:** £495 + VAT

**Primary CTA:** Get the Starter Kit — £495 + VAT

**Secondary CTA:** View the free Accountability Record

**Microcopy beneath CTA:** Instant digital access after purchase. Designed for internal implementation workshops and priority AI workflows.

## Trust/clarity strip

Display as four short items with simple icons:

- Practical templates, not policy theory
- Designed for regulated financial-services teams
- Suitable for one priority workflow
- Publicly readable sales page; digital files released after purchase

## Section: The problem

### H2: You have an AI workflow. Now make its accountability explicit.

Many teams can build or procure an AI-enabled workflow before they have agreed the operating conditions around it.

The result is often uncertainty:

- Is the system only assisting staff, or is it influencing, initiating or executing actions?
- Who owns the customer, operational or compliance outcome?
- What data, tools and systems can it access?
- What evidence would be available after a complaint, incident, audit or executive challenge?
- Who can restrict, pause or revoke the workflow’s authority if something goes wrong?

The AI Accountability Starter Kit gives a cross-functional team a practical structure to answer these questions for one priority workflow.

## Section: What you can accomplish

### H2: What you can establish in one working day

Use a prominent six-item grid:

1. **Classify autonomy**  
Decide whether the workflow assists, recommends, initiates or executes an action.

2. **Define authority**  
Record permitted actions, prohibited actions, thresholds and human-approval requirements.

3. **Assign accountable ownership**  
Clarify business ownership, executive sponsorship, Technology responsibilities and independent challenge.

4. **Map system context**  
Document model/provider, data sources, prompts or instructions, tools, APIs, third parties and permissions.

5. **Set an evidence standard**  
Define the records needed to understand a material AI-enabled action later.

6. **Prepare intervention**  
Set escalation triggers, restriction or pause authorities, fallback arrangements and review routines.

## Section: What is included

### H2: The complete AI Accountability Starter Kit

Create eight expandable cards or a clear table. State that the editable files are included in the post-purchase bundle.

### 1. AI Use-Case Accountability Record

An editable record for documenting a workflow’s business purpose, autonomy, mandate, accountable owners, system context, controls, evidence and intervention path.

**Included formats:** Editable DOCX, editable XLSX/Google Sheets-compatible version, printable PDF, completed fictional example.

### 2. AI Autonomy Risk Matrix

A decision framework for determining whether a workflow may assist, recommend, initiate or execute actions based on the consequence of failure.

**Included formats:** Workshop-ready PDF, editable slide deck and facilitation notes.

### 3. AI Governance RACI Template

A responsibility-mapping template covering business owner, executive sponsor, first-line operation, Technology/Data/AI, Risk, Compliance, Internal Audit, change approval, risk acceptance and intervention authority.

**Included formats:** Editable XLSX/Google Sheets-compatible template and PDF example.

### 4. Material AI Change-Control Template

A practical assessment form for changes to models, providers, prompts, workflow logic, data/retrieval sources, tool integrations, permissions, customer scope and autonomy levels.

**Included formats:** Editable DOCX and XLSX/Google Sheets-compatible tracker.

### 5. AI Incident and Intervention Runbook

A structured runbook for escalation triggers, investigation, restriction, pause, access revocation, safe fallback, customer remediation and post-incident learning.

**Included formats:** Editable DOCX and printable PDF.

### 6. Executive and Board MI Template

A monthly reporting structure for AI use cases, autonomy levels, material changes, exceptions, overrides, errors, complaints, incidents, open actions and key decisions required.

**Included formats:** Editable PowerPoint deck and XLSX/Google Sheets-compatible data template.

### 7. 90-Day Implementation Plan

A sequenced plan for moving from an initial inventory to governance, evidence, intervention and executive reporting across priority workflows.

**Included formats:** Editable project plan and PDF.

### 8. Implementation Guide

A concise, step-by-step guide explaining how to run a one-day implementation workshop and turn its outputs into a 90-day action plan.

**Included formats:** PDF guide. Add a short recorded walkthrough only if a real recording exists; otherwise do not promise video content.

## Section: Who it is for

### H2: Built for the people who need AI adoption to be governable

- **Compliance and Risk leaders** who need to turn policy principles into practical control expectations.
- **SMF holders and senior executives** who need a clear view of accountability, oversight and interventions.
- **AI, Technology and Product leaders** who need a route to deploy useful workflows without creating avoidable governance uncertainty.
- **Business owners** responsible for AI-enabled customer, compliance or operational processes.

## Section: When to use it

### H2: Use it when one of these is true

- A live or planned AI workflow has unclear ownership or approval boundaries.
- Risk or Compliance needs a structured basis for challenging a priority use case.
- Leadership is asking whether an AI workflow can be defended after a customer outcome, incident or audit.
- A tool is evolving from drafting and research into recommendation, workflow initiation or bounded execution.
- Your teams are debating AI policy in the abstract and need to make decisions on one real workflow.

## Section: Suggested one-day implementation agenda

### H2: A practical one-day working session

Create a simple timeline component:

**09:00–09:30 — Select the workflow and define the business outcome**  
Confirm scope, owner, customer/process impact and intended benefit.

**09:30–10:30 — Classify autonomy and authority**  
Use the Autonomy Risk Matrix to identify permitted actions, boundaries and human approval requirements.

**10:45–12:00 — Map accountability and system context**  
Complete the RACI and document model, data, tools, permissions, third parties and dependencies.

**13:00–14:30 — Define controls and evidence**  
Complete the Accountability Record and agree the evidence required for material actions, exceptions and changes.

**14:45–15:45 — Design intervention and fallback**  
Use the Incident and Intervention Runbook to identify triggers, authority, pause/restrict options and recovery steps.

**16:00–16:45 — Agree executive actions**  
Use the 90-Day Plan and MI Template to assign owners, dates, risk decisions and reporting cadence.

**16:45–17:00 — Confirm next steps**  
Identify what requires executive approval, specialist advice or independent challenge.

## Section: What it is not

### H2: Important boundaries

The AI Accountability Starter Kit:

- Is not legal advice, regulatory certification or audit assurance.
- Does not determine whether a workflow is compliant with every applicable obligation.
- Does not replace the firm’s own governance, risk-management, compliance, data-protection, security or outsourcing responsibilities.
- Does not replace independent validation or specialist review where these are appropriate.
- Does not guarantee that an AI-enabled workflow is safe, fair, suitable or free from error.

It is a practical governance resource designed to help teams establish a clear, proportionate accountability baseline and identify where deeper assessment is required.

## Section: How it fits BuildMoat’s approach

### H2: A practical first step, with support when needed

The Kit helps a team establish a baseline for one workflow. Firms that need independent challenge, a review across multiple use cases or a decision-ready executive roadmap can progress to BuildMoat’s AI Accountability Diagnostic.

**Diagnostic outcomes:**

- Prioritised AI use-case inventory.
- Autonomy and materiality heatmap.
- Accountability and ownership mapping.
- Control and evidence gap assessment.
- Deep-dive review of a priority workflow.
- Executive readout and 90-day action plan.

Include an inline CTA:

**Need tailored support? Request a confidential conversation**

## Section: Frequently asked questions

### Is this only for fully autonomous AI agents?

No. It is relevant wherever AI materially influences a human decision, routes a customer or case, drafts sensitive communications, retrieves information, initiates workflow steps or executes bounded actions.

### Can we use this for more than one workflow?

Yes. The included templates are designed to be reused internally. Start with one priority workflow to establish a practical standard, then apply it proportionately across other use cases.

### Is the Kit appropriate for a small firm?

Yes, provided the firm adapts the templates proportionately to the use case, customer impact, data sensitivity and operational consequence of failure.

### Does purchasing the Kit include consultancy?

No. The Kit is a self-service digital product. For tailored advice, independent challenge or facilitated workshops, request a confidential conversation about the AI Accountability Diagnostic or an Executive Accountability Review.

### Is this a regulatory compliance product?

No. It is an operational governance toolkit. It does not provide legal advice, regulatory certification, audit assurance or a substitute for a firm’s own responsibilities.

## Final purchase section

### H2: Start with one material workflow

**Body:** Give your team a practical way to define AI authority, accountability, evidence and intervention—before the workflow gains greater operational influence.

**Price:** £495 + VAT

**Primary CTA:** Get the Starter Kit — £495 + VAT

**Secondary CTA:** View the free Accountability Record

**Microcopy:** Digital product. Instant access following successful payment.

# Post-purchase experience

## Thank-you page URL

`/resources/ai-accountability-starter-kit/thank-you`

### H1
Your AI Accountability Starter Kit is ready

### Body

Thank you for your purchase. Your download bundle contains the editable templates, workshop materials, worked example and implementation guide.

Start with the Implementation Guide, then choose one priority workflow and complete the AI Use-Case Accountability Record with the relevant business, Technology, Risk and Compliance stakeholders.

### Download list

Create individual download buttons for:

1. `01-Read-Me-Start-Here.pdf`
2. `02-AI-Use-Case-Accountability-Record.docx`
3. `02-AI-Use-Case-Accountability-Record.xlsx`
4. `02-AI-Use-Case-Accountability-Record-Worked-Example.pdf`
5. `03-AI-Autonomy-Risk-Matrix.pdf`
6. `03-AI-Autonomy-Risk-Matrix-Workshop-Deck.pptx`
7. `04-AI-Governance-RACI.xlsx`
8. `05-Material-AI-Change-Control-Template.docx`
9. `05-Material-AI-Change-Control-Tracker.xlsx`
10. `06-AI-Incident-and-Intervention-Runbook.docx`
11. `07-Executive-and-Board-MI-Template.pptx`
12. `07-Executive-and-Board-MI-Data-Template.xlsx`
13. `08-90-Day-Implementation-Plan.xlsx`
14. `09-Implementation-Guide.pdf`

Also offer one:

**Download the complete ZIP bundle**

### Next-step CTA

**Heading:** Need independent challenge or help applying the Kit?

**Body:** BuildMoat’s AI Accountability Diagnostic provides a tailored review of priority use cases, accountable ownership, evidence and control gaps, and a decision-ready 90-day roadmap.

CTA: Request a confidential conversation

# Product files to create

Create the following actual documents, using BuildMoat branding. They must be substantive and usable—not empty shells.

## 01 Read Me / Start Here (PDF)

Include:

- What the Kit is and is not.
- Suggested order of use.
- One-day workshop agenda.
- Roles to involve: business owner, Technology/AI, Compliance, Risk, operational owner, data/privacy/security where relevant.
- Practical completion tips.
- Statement that the templates should be adapted proportionately and reviewed under the firm’s own governance processes.

## 02 AI Use-Case Accountability Record (DOCX and XLSX)

Use the fields in the existing free resource. Include structured sections for:

- Use-case profile.
- Autonomy and mandate.
- Accountability and governance.
- System and data context.
- Risk and customer impact.
- Controls and assurance.
- Evidence record.
- Intervention and recovery.
- Review status and actions.

The XLSX version should have clear tab structure:

1. Instructions
2. Use Case Profile
3. Accountability RACI
4. System Context
5. Controls and Evidence
6. Intervention and Recovery
7. Actions

## 02 Worked Example (PDF)

Complete the record for a fictional “AI complaints-triage and response-drafting workflow.” Use these facts:

- Purpose: classify complaints, identify urgency and potential vulnerability, retrieve approved internal policy material, prepare a draft response and route to a human handler.
- Autonomy: recommending; cannot close complaints, approve compensation, send final responses or alter customer records without human approval.
- Permitted: classification, prioritisation, policy retrieval, draft response.
- Prohibited: final decision, compensation/refund approval, final customer message, customer-record amendment, use of non-approved external sources.
- Evidence: case ID, user identity, workflow version, prompt/reference, retrieved sources, recommendation, vulnerability flag, draft, reviewer, final disposition, overrides, exceptions and resolution outcome.
- Intervention: Complaints Operations Manager may pause; Technology may revoke retrieval/API access; manual-routing fallback; material errors trigger Compliance review and a sample check of affected cases.

## 03 AI Autonomy Risk Matrix (PDF and PPTX)

Create a 4x4 matrix:

- Horizontal: Assist / Recommend / Initiate / Execute.
- Vertical: Low operational impact / Customer impact / Financial or regulatory impact / Material customer, market or resilience impact.

Include recommended safeguards in each cell, based on the free resource page. Include facilitation notes and decision questions.

## 04 AI Governance RACI (XLSX)

Include rows for:

- Use-case approval.
- Autonomy classification.
- Model/provider selection.
- Prompt/workflow approval.
- Data and retrieval approval.
- Tool/API permission approval.
- Pre-deployment testing.
- Operational monitoring.
- Outcome monitoring.
- Material change approval.
- Risk acceptance.
- Incident investigation.
- Customer remediation.
- Workflow restriction/suspension.
- Periodic review.
- Board/committee reporting.

Columns should include Business Owner, Executive Sponsor, Product/Operations, AI/Technology, Data/Privacy/Security, Risk, Compliance, Legal, Internal Audit and relevant Governance Forum. Use R/A/C/I guidance.

## 05 Material AI Change-Control Template (DOCX and XLSX)

Include:

- Change request ID, date, owner and urgency.
- Change types: model/provider, prompt/instruction, workflow logic, data/retrieval, tools/APIs, permissions, customer segment, product/jurisdiction, autonomy level, monitoring/control, third party.
- Description and reason.
- Affected use cases and customer/process impact.
- Materiality assessment: low, medium, high.
- Required test/evidence.
- Required approvers.
- Required communication/committee escalation.
- Implementation date and rollback plan.
- Post-implementation review.

## 06 AI Incident and Intervention Runbook (DOCX)

Include:

- Purpose and scope.
- Definitions for incident, exception, near miss and material event.
- Severity classification.
- Common triggers: unexpected action, policy-boundary breach, data-access issue, harmful or unsuitable output, customer complaint trend, unexplained override pattern, third-party outage/change, security concern.
- Immediate containment actions.
- Authority to require human review, restrict data/tools, lower autonomy, revoke credentials, isolate/suspend workflow.
- Investigation evidence checklist.
- Internal escalation and governance notifications.
- Customer-impact and remediation assessment.
- External reporting/legal/regulatory consideration prompt (not advice).
- Recovery, testing and reactivation criteria.
- Lessons learned and action tracking.

## 07 Executive and Board MI Template (PPTX and XLSX)

PPTX should contain a short 8–10 slide template:

1. Executive summary and decisions required.
2. AI use-case inventory and autonomy heatmap.
3. Material changes and approvals.
4. Key risk/control indicators.
5. Exceptions, overrides and boundary events.
6. Customer outcomes, complaints and remediation where relevant.
7. Incidents, near misses and lessons learned.
8. Open actions, owners and overdue items.
9. Risk appetite / autonomy decisions required.
10. Appendix: detailed use-case view.

The XLSX template should provide fields to gather the data underpinning each slide.

## 08 90-Day Implementation Plan (XLSX)

Create a plan grouped into three 30-day phases:

- Days 1–30: inventory, prioritisation, ownership, autonomy classification.
- Days 31–60: controls, evidence standards, change process, intervention design.
- Days 61–90: MI, testing, governance cadence, independent challenge, remediation closure.

Use columns for workstream, activity, owner, dependencies, output, target date, status, risk/issue and notes.

## 09 Implementation Guide (PDF)

Create a polished 8–12 page guide containing:

- Executive overview.
- Who should use the Kit.
- How to select a priority workflow.
- The one-day workshop agenda.
- Step-by-step instructions for each template.
- Guidance on proportionate application.
- Warning signs that should trigger deeper review.
- How to use outputs in governance and reporting.
- What to do after the first workflow.
- Disclaimer.

# Technical requirements

- Use a source-of-truth content folder such as `/content/products/ai-accountability-starter-kit/`.
- Keep all file names stable and human-readable.
- Store paid files in non-public object storage or protected route. Do not expose direct public asset URLs in page source before purchase.
- Implement entitlement check based on successful payment session/customer email.
- Ensure purchase and download access work on desktop and mobile.
- Ensure users can re-access their purchase from the purchase-confirmation email. If user accounts are not in scope, provide a secure email-based link-reissue path or support-contact route.
- Add an order/support email section using the existing support contact. If there is no existing contact, add a configurable `support@` email placeholder only in environment/config documentation, not as a fabricated live address.

# Analytics events

Track:

- `starter_kit_page_view`
- `starter_kit_cta_click`
- `starter_kit_checkout_started`
- `starter_kit_checkout_completed`
- `starter_kit_purchase_cancelled`
- `starter_kit_download_all`
- `starter_kit_download_individual` with file name
- `starter_kit_diagnostic_cta_click`
- `starter_kit_contact_cta_click`

# QA checklist

Before release, verify:

- Price displays as £495 + VAT consistently.
- All product claims use careful, non-certification language.
- Checkout is live only once real Stripe/payment configuration is complete.
- Success/cancel pages work.
- Purchase confirmation email and protected downloads work.
- All fourteen individual resources and ZIP bundle are present.
- Every resource file is substantive, branded and editable where stated.
- Resource hub product card links correctly.
- Related-resource links work.
- SMF Diagnostic link works.
- Contact/booking CTA works.
- Mobile, accessibility and keyboard testing pass.
- No direct paid-file URLs are accessible prior to purchase.
- Metadata, canonical URL and Product structured data are valid.
- Analytics events fire without collecting unnecessary sensitive information.

# Deliverable

Implement the entire paid product page, checkout and post-purchase delivery flow. Create the actual branded documents listed above and add them as protected post-purchase downloads. Provide a final implementation summary listing:

- Routes created.
- Files created.
- Payment configuration required, if any.
- Environment variables required, if any.
- Any manual deployment/configuration steps.
- Test purchase flow and test result.
