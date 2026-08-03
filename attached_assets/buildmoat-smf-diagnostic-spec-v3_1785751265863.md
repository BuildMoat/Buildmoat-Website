# Developer Specification v3.0
## Interactive SMF Accountability & AI Exposure Diagnostic

**Changelog from v2.0:** expanded from 4 to 6 pillars, added trust/data-handling layer before the lead gate, added tiered CTA logic by exposure band, added legal disclaimer requirement, added anonymized pre-gate score reveal, added post-diagnostic nurture path.

---

## 1. Feature Purpose & Business Logic

### Business Goals
- **High-Intent Enterprise Lead Capture**: convert visiting compliance executives into qualified sales opportunities via a personalized AI Evidence & Regulatory Readiness Report.
- **Role-Tailored Engagement**: adapt questions and feedback to SMF16 (Compliance Oversight), SMF17 (MLRO), SMF4 (CRO), SMF1/SMF3 (CEO/ED), Head of Model Risk/AI Governance, or Risk & Compliance Advisor.
- **Pre-Meeting Intelligence**: pass role, pipeline, score, and specific evidence gaps to sales before discovery calls.
- **Trust preservation**: the diagnostic must not itself become a reason for a cautious compliance professional to disengage. See Section 5.

### Design principle this version adds
This tool asks a personally-accountable individual to self-report weaknesses in their own oversight record. That is inherently sensitive. Every UX decision below is built to reduce the perceived risk of answering honestly, not just to maximize completion rate. A high completion rate from people who under-report their real exposure is a worse outcome than a lower completion rate from people who answer truthfully.

---

## 2. User Journey

```
[ Step 1: Persona & Pipeline Setup ]
                ↓
[ Step 2: 6-Pillar Interactive Assessment ]
                ↓
[ Step 3: Anonymized Instant Score Reveal ]
                ↓
[ Step 4: Full Report Lead Gate ] (email required for detail + PDF)
                ↓
[ Step 5: Tiered Report & Next-Step CTA ] (varies by exposure band)
```

The key structural change from v2.0: **the score band is shown before any identity is captured.** This does two things. It rewards completion immediately (reduces drop-off at the gate), and it means the user decides to attach their name to a result they've already seen, not one they're gambling on.

---

## 3. Step-by-Step Spec

### Step 1: Role & Pipeline Selection
UI: card selectors or structured dropdowns, unchanged from v2.0.

**Field 1: Primary Regulatory Function / Role** (required)
- SMF16 – Head of Compliance / Compliance Oversight
- SMF17 – Money Laundering Reporting Officer (MLRO)
- SMF4 – Chief Risk Officer (CRO)
- SMF1 / SMF3 – Chief Executive / Executive Director
- Head of Model Risk / AI Governance
- Risk & Compliance Advisor / Consultant

**Field 2: Target AI / Automated Decision System** (required), suggestions by role:

| Role | Suggested pipelines |
|---|---|
| SMF16 | Customer Outcomes & Vulnerability (Consumer Duty); Automated Credit Underwriting & Affordability; AI-Assisted Customer Advice & Operations |
| SMF17 | AML Transaction Monitoring & Alert Triage; Sanctions & PEP Screening Engines; Fraud Detection & Escalation Systems |
| SMF4 / Other | Algorithmic Trading & Portfolio Management; Third-Party Enterprise AI Workflows (DORA/ICT); High-Risk EU AI Act Systems |

**New micro-copy under Step 1, required, small print:**
> "Your answers are used to generate your personal report. Raw responses are not linked to your name or firm until you choose to receive the full report in Step 4. See [data handling](#) for retention and deletion terms."

This line has to exist before the user answers a single substantive question. It is the single highest-leverage trust signal in the whole flow.

---

### Step 2: The 6-Pillar Assessment Matrix

Each question offers 3 choices: 🔴 High Exposure (1pt), 🟡 Moderate Exposure (2pt), 🟢 BuildMoat Standard (3pt). Score range now 6–18.

**Q1 — Pre-Commit Operating Boundaries**
"How are approved AI operating parameters (confidence limits, risk bounds, rules) linked to live system executions?"
- 🔴 Stored in static policy PDFs, SharePoint files, or committee meeting minutes.
- 🟡 Tracked in technical documentation or developer Git repos, requiring manual cross-referencing.
- 🟢 Automatically referenced at runtime via signed, timestamped attribution records.

**Q2 — Execution & Decision Logging**
"How do you produce proof of what an AI system or agent executed 30 days ago?"
- 🔴 Post-hoc forensic reconstruction, querying raw database logs, server scripts, or ticket histories after an inquiry arrives.
- 🟡 Basic system logs exist, but inputs, context metadata, and decision outputs are fragmented across multiple tools.
- 🟢 Asynchronous, zero-PII cryptographic hashes of inputs, outputs, and parameters captured in an immutable ledger at runtime.

**Q3 — Human Oversight & Escalation**
"Where is human-in-the-loop (HITL) review, analyst override, or SMF sign-off recorded?"
- 🔴 Email threads, Teams/Slack messages, or free-text comments in ticketing platforms.
- 🟡 Logged in a workflow tool, but lacking cryptographic proof linking the specific model state to the human decision.
- 🟢 Staff and SMFs sign structured decision envelopes generating immutable timestamped signatures bound to the record.

**Q4 — Dynamic Horizon & Policy Updates**
"When regulatory guidance (FCA, PRA, DORA) or internal risk appetite changes, how are boundary updates authorized and audited?"
- 🔴 Technical teams update models/rules via internal requests without formal SMF sign-off logs.
- 🟡 Change-control tickets exist, but linking historical decision batches to specific policy revisions requires manual mapping.
- 🟢 Boundary updates require explicit SMF digital authorization, maintaining an unbroken chain of policy revisions over time.

**Q5 — Third-Party & Vendor AI Accountability** *(new)*
"When a vendor or third-party AI system makes or informs a decision inside your regulated process, who holds the evidencing obligation, and how is it captured?"
- 🔴 Vendor contracts reference general SLAs; no firm-side record of what the vendor's system actually did on a given decision.
- 🟡 Vendor provides periodic reports or logs, but they aren't mapped to your firm's own decision records or SMF sign-off.
- 🟢 Vendor AI outputs are ingested into your own evidencing layer at the point of use, attributed to the accountable SMF regardless of where the model runs.

**Q6 — Emergent Event Response** *(new)*
"When an AI system produces an outcome nobody anticipated or wrote a policy for, what happens in the first 24 hours?"
- 🔴 Ad hoc: whoever notices raises it informally, no defined protocol or owner.
- 🟡 An incident process exists but wasn't designed with AI-specific decision logic in mind, so root-cause and attribution take manual reconstruction.
- 🟢 A defined emergent-event protocol triggers automatically, capturing what was known, who was notified, and what action was taken, timestamped as it happens.

---

### Step 3: Anonymized Instant Score Reveal *(new step, no gate yet)*

Immediately after Q6, before any identity is requested, show:

- Total score out of 18 and exposure tier name only (see table below).
- One sentence of tier-level framing (not the full breakdown).
- No question-by-question detail yet, that's reserved for the gated report.

This is the moment that used to be hidden behind the form. Showing it here converts curiosity into an informed choice to proceed, rather than a blind trade of contact details for an unknown result.

**Score bands:**

| Score | Tier | Framing shown at this step |
|---|---|---|
| 6–9 | Critical Exposure | "Your current evidence model relies on reconstruction after the fact. Under SM&CR this is the highest-risk position to defend from." |
| 10–14 | Moderate Exposure | "You have real controls in place, but evidence is fragmented across systems. Assembling a defensible record still takes manual work." |
| 15–18 | Defensible Standard | "Your evidence architecture already reflects continuous, attributable capture. Few firms are at this stage yet." |

Beneath the score, a single CTA: **"Get your full breakdown and benchmark"** → leads to Step 4.

---

### Step 4: Full Report Lead Gate

**Form fields:**
- Work Email* (validate against business domains, block personal domains)
- First & Last Name*
- Firm / Institution Name*
- Job Title*
- Phone Number (optional)

**Required micro-copy directly above the submit button:**
> "We'll email your full report as a PDF. Your individual answers are stored against your contact record only after you submit this form, and are retained for 30 days unless you ask us to delete them. We don't share this data with third parties. [Privacy policy →]"

**Required legal disclaimer, footer of the gate and the emailed report:**
> "This diagnostic is a self-assessment tool for directional guidance only. It does not constitute regulatory, compliance, or legal advice, and completing it does not evidence compliance with SM&CR or any other regulatory obligation."

This line matters more for BuildMoat than it would for almost any other category. You are selling evidentiary rigor. If your own lead-gen tool looks like it's dispensing compliance opinions without a disclaimer, that's a credibility problem your own buyer is trained to notice.

---

### Step 5: Full Report & Tiered CTA

After gate submission: reveal the full question-by-question breakdown, tier, and a benchmark line ("firms answering similarly to you score in the X range on average" — only ship this once you have enough real diagnostic completions to make it true, don't invent a benchmark before you have the data).

**CTA logic by tier (this is the structural fix from v2.0, where every tier got the same hard ask):**

| Tier | Primary CTA | Rationale |
|---|---|---|
| Critical Exposure (6–9) | Book a 15-minute exposure review call | Highest urgency, highest-intent lead, sales-ready now |
| Moderate Exposure (10–14) | Choice of: book a call, or download the free SM&CR Attribution Certificate template | Real pain but not necessarily urgent, let them self-select pace |
| Defensible Standard (15–18) | Invite to the free Attribution Certificate template + invite to contribute to a case study / peer roundtable ("Reasonable Steps" community) | Low sales urgency, high potential as a reference customer or community seed; a hard sales ask here misreads the signal they just gave you |

All tiers also get added to the beehiiv "Accountability Record" nurture sequence regardless of whether they book a call, this connects the diagnostic to the funnel you've already built rather than treating it as a standalone tool.

---

## 4. Data Schema & Webhook Integration

### Front-End JSON Schema

```json
{
  "diagnostic_metadata": {
    "version": "3.0",
    "timestamp_utc": "2026-08-03T10:45:00Z",
    "identity_linked": false
  },
  "user_profile": {
    "smf_role": "SMF16",
    "target_pipeline": "Customer Outcomes & Vulnerability (Consumer Duty)"
  },
  "assessment_responses": {
    "q1_precommit_bounds": { "points": 1, "label": "Static PDF/SharePoint" },
    "q2_execution_logging": { "points": 1, "label": "Post-Hoc Database Query" },
    "q3_human_oversight": { "points": 2, "label": "Unlinked Workflow Tool" },
    "q4_horizon_updates": { "points": 1, "label": "Manual Technical Requests" },
    "q5_vendor_accountability": { "points": 2, "label": "Periodic Vendor Reports, Unmapped" },
    "q6_emergent_event": { "points": 1, "label": "Ad Hoc Response" }
  },
  "scoring_result": {
    "total_score": 8,
    "max_score": 18,
    "exposure_tier": "CRITICAL_EXPOSURE"
  }
}
```

**Identity fields are a separate object, only populated and only merged with `assessment_responses` after Step 4 submission:**

```json
{
  "lead_profile": {
    "first_name": "Sarah",
    "last_name": "Jenkins",
    "work_email": "s.jenkins@midtierbank.co.uk",
    "firm_name": "MidTier Bank Ltd",
    "job_title": "Head of Compliance",
    "consent_timestamp_utc": "2026-08-03T10:47:12Z",
    "retention_expiry_utc": "2026-09-02T10:47:12Z"
  }
}
```

Keeping these as two objects that only get joined on explicit consent, rather than one flat record collected up front, is the technical implementation of the trust principle in Section 1. It also gives you a clean answer if a prospect later asks "what did you do with my answers before I submitted the form": nothing, they weren't attached to you yet.

### Internal Lead Notification (CRM webhook, unchanged in spirit from v2.0)

```
Subject: New Lead: [SMF Role] Diagnostic Submission - [Firm Name]

Prospect: [First Name] [Last Name] ([Job Title])
Firm: [Firm Name]
Email: [Work Email]
Role Selected: [SMF Role]
Target AI Pipeline: [Target Pipeline]

Diagnostic Summary:
- Exposure Score: [Total Score] / 18 ([Exposure Tier])
- Q1 Pre-Commit Boundaries: [Q1 Label]
- Q2 Execution Logging: [Q2 Label]
- Q3 Human Oversight: [Q3 Label]
- Q4 Horizon Updates: [Q4 Label]
- Q5 Vendor Accountability: [Q5 Label]
- Q6 Emergent Event Response: [Q6 Label]

Recommended CTA (per tier logic): [Book Call / Template Download / Community Invite]
Action: View in CRM / Prepare pre-meeting diagnostic brief.
```

Dropped the emoji from the subject line, it reads well in a founder's internal Slack, less well forwarded into a regulated firm's compliance inbox if the prospect ever gets CC'd by mistake.

---

## 5. Open Decisions Before Build

1. ~~**Retention period**~~ — **Confirmed: 30 days.** Reflected in the gate copy and the schema's `retention_expiry_utc` above. Make sure the actual database TTL enforces this, not just the copy.
2. ~~**Benchmark claim**~~ — **Confirmed: not shown at launch.** No benchmark line ships until there's real completion data behind it.
3. ~~**Who owns the "Defensible Standard" tier relationship**~~ — **Confirmed: Emeka follows up personally.** Route these leads directly to him rather than the generic nurture sequence.
