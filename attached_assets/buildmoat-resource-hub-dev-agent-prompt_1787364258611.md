# BuildMoat Resource Hub — Implementation Prompt for Dev Agent

## Objective

Create and publish a curated BuildMoat resource hub on the existing website. The hub must position BuildMoat as the independent accountability layer for material AI-enabled actions in UK financial services.

The goal is not generic SEO content. The goal is to give CCOs, CROs, SMF holders, MLROs, Heads of Compliance, Heads of Operational Risk, Heads of AI and CTOs useful, forwardable executive resources that lead to one commercial offer:

> **BuildMoat AI Accountability Diagnostic** — a four-week executive assessment of priority AI use cases, permitted autonomy, accountable ownership, evidence/control gaps and a 90-day action plan.

## Important product-positioning rules

- Do not claim BuildMoat currently provides real-time enforcement, cryptographic immutability, universal agent discovery, deterministic replay, full regulatory compliance, regulatory certification, legal advice, or a “reasonable steps defence.”
- Use present-tense claims only for resources, frameworks, diagnostics and managed advisory work.
- Use future-facing language for platform capabilities: “designed to support”, “intended to help”, “can be configured to”, or “planned capability”, where appropriate.
- Do not claim that FCA’s Mills Review creates new binding AI-specific rules. Describe the FCA approach as principles-based, outcomes-focused and technology-neutral.
- Do not imply that any framework or checklist is a regulatory assurance score.
- The site should feel executive, practical, calm, credible and not fear-based.

## Site structure

Create a primary page at:

`/resources`

Create the following individual resource pages:

1. `/resources/ai-assistance-to-accountable-action`
2. `/resources/ai-accountability-readiness-checklist`
3. `/resources/ai-use-case-accountability-record`
4. `/resources/ai-autonomy-risk-matrix`
5. `/resources/board-questions-ai-enabled-actions`
6. `/resources/mills-review-ai-accountability`

Create downloadable branded PDFs for resources 1–5. Use the same source content as the web pages, condensed and formatted for executive reading. Resource 6 can be a web page plus PDF if easy; otherwise web page only.

Add the resource hub to the main navigation or footer under “Resources”. Preserve existing `/smf-diagnostic` functionality and link to it prominently.

## Design and UX requirements

- Match the existing BuildMoat brand, typography, colour system and components.
- Use a clean, enterprise, regulated-financial-services style.
- Avoid stock images unless the website already uses them. Prefer typography, diagrams, cards, icons and simple abstract visual elements.
- Make every page responsive and accessible.
- Add clear page titles, meta descriptions, Open Graph data and canonical URLs.
- Add schema markup where appropriate: `Article` for editorial pieces, `HowTo` only where technically appropriate, and `FAQPage` only if visible FAQs are added.
- Every resource page must have one primary CTA and one secondary CTA only.
- Primary CTA: **Take the SMF Accountability Diagnostic** linking to `/smf-diagnostic`.
- Secondary CTA: **Request a confidential conversation** linking to the existing contact/booking route. If none exists, create `/contact` with a simple form collecting name, work email, company, role and a short message.
- Do not gate the resource pages. Make them public and forwardable.
- If downloadable PDF generation is not possible in the stack, create print-friendly pages and a download placeholder component that is easy to replace.

## Resource hub home page

### Hero

**H1:** Practical resources for accountable AI in financial services

**Subheading:** Frameworks, templates and executive tools to help firms define authority, clarify accountability, establish evidence and govern material AI-enabled actions.

Primary CTA: Take the SMF Accountability Diagnostic
Secondary CTA: Request a confidential conversation

### Featured resources

Feature these three cards first:

1. **From AI Assistance to Accountable Action**
   - Executive brief
   - 5-minute read
   - “Five questions every financial-services executive should be able to answer before AI moves from assistance to action.”

2. **AI Accountability Readiness Checklist**
   - Practical checklist
   - 15 minutes
   - “A structured conversation starter for authority, ownership, evidence and intervention.”

3. **AI Use-Case Accountability Record**
   - Downloadable template
   - 10-minute setup
   - “A practical record for documenting an AI use case’s mandate, controls, evidence and intervention path.”

### Categories

Create four category sections with cards:

- For Boards and Senior Managers
- For Risk, Compliance and Operational Resilience
- For AI, Technology and Product Teams
- Regulatory Insight

### Persistent conversion block

**Heading:** Turn uncertainty into an accountable AI action plan

**Body:** BuildMoat’s AI Accountability Diagnostic maps priority AI workflows, defines permitted autonomy, clarifies accountable ownership and identifies the evidence and control gaps that matter most.

Primary CTA: Take the SMF Accountability Diagnostic
Secondary CTA: Request a confidential conversation

---

# Resource 1: Executive Brief

## URL
`/resources/ai-assistance-to-accountable-action`

## SEO

**Title:** From AI Assistance to Accountable Action | BuildMoat

**Meta description:** A practical executive brief for financial-services leaders on governing AI-enabled actions through authority, accountability, evidence and intervention.

## Page content

### H1
From AI Assistance to Accountable Action

### Subtitle
Five questions every financial-services executive should be able to answer.

### Intro

Financial-services firms are moving quickly from AI that helps people draft, search and summarise to AI that can influence, initiate and—in bounded settings—execute operational actions.

That shift creates a different governance challenge.

For an ordinary internal copilot, the principal questions may be data security, acceptable use and quality. But when AI contributes to a customer communication, complaint outcome, compliance case, affordability workflow, payment instruction, investment process or change to a customer record, the firm must be able to answer more fundamental questions:

- Who gave the system authority to act?
- What boundaries governed its behaviour?
- Who remains accountable for the outcome?
- What evidence exists of what happened?
- How can the firm intervene if an outcome is harmful, inaccurate or outside approved limits?

This is not solely a technology issue. It is a question of delegated authority, executive accountability and operational control.

> The question is no longer only: “Was the AI tested?” The question is: “Can we show who authorised this action, what controls applied, what happened and how we responded?”

### Section: The governance gap

Most firms already have important elements of control: information security, access management, data protection, third-party risk, model-risk or testing practices, Consumer Duty governance, operational resilience, GRC tooling and application logs.

These matter, but they do not necessarily create a coherent accountability record for a material AI-enabled action.

Examples:

- A model may have been assessed before deployment, but the firm may not know which prompt, data source, tool permission or policy rule applied when an outcome occurred.
- An engineering log may show an API call succeeded, but not whether the action was within an approved business mandate.
- A policy may exist, but the firm may not be able to show how it was translated into usable controls, approvals or action boundaries.
- Technology may own the system while Compliance owns the policy, but nobody may clearly own the real-world customer or operational outcome.

As AI shifts from assistance to action, accountability needs to operate at the level of the deployed use case and, for material events, the action itself.

### Section: Five executive questions

#### 1. What authority has this AI system actually been given?

Distinguish AI that assists from AI that recommends, initiates or executes an action. The firm should know the system’s approved mandate, prohibited actions, thresholds and human-approval requirements.

| Level | Description | Illustrative example | Governance expectation |
|---|---|---|---|
| Assistive | Produces information, drafts or analysis; a human owns the decision | Internal policy search or case-summary drafting | Safe-use controls, quality checks and human review |
| Recommending | Produces a recommendation or ranking that materially influences a decision | Complaint prioritisation or next-best-action recommendation | Clear decision owner, evaluation, challenge and outcome monitoring |
| Bounded execution | Takes predefined actions within approved limits | Creates a service case or sends an approved low-risk communication | Explicit mandate, action limits, evidence and intervention path |
| Material action | Can affect customer outcomes, money, rights, compliance or a critical service | Changes customer records or materially influences a decision | Enhanced assurance, independent challenge, robust evidence and tested recovery |

**Executive test:** Could the firm explain, in plain language, what the system is permitted and prohibited from doing?

**Warning sign:** A tool is called a copilot but can trigger workflow changes, send communications, access sensitive data or materially shape a decision without an approved mandate.

#### 2. Who is accountable for the outcome?

AI does not remove accountability; it changes the mechanics of delegation. The firm should be able to identify the business owner, executive sponsor, first-line operator, Technology/Data owner, independent Risk and Compliance challenge, and the people authorised to approve changes, accept exceptions or suspend use.

**Executive test:** If an AI-enabled outcome created customer harm or regulatory concern tomorrow, could the firm quickly identify the accountable owner and relevant oversight decisions?

**Warning sign:** “Technology owns the tool; Compliance owns the policy,” but nobody owns the real-world outcome.

#### 3. What can the system see, use and do?

An AI-enabled action is the result of a wider system:

`model + instructions + data + retrieval + tools + permissions + human hand-offs + controls`

For each material workflow, the firm should understand the model/provider, relevant configuration, prompts or workflow logic, data and retrieval sources, tools and APIs, enterprise systems, third parties and permission limits.

**Executive test:** Can the firm produce a current, intelligible map of what the workflow can access, influence and trigger?

**Warning sign:** Permissions and tool access live in informal implementation notes or developer knowledge rather than approved, reviewable controls.

#### 4. Can the firm reconstruct a material action?

Perfect deterministic replay is not always realistic for generative systems. A more practical objective is forensic reconstructibility: retaining enough evidence to understand the action sequence, decision context, controls in force and human involvement.

For material actions, evidence may include system/agent and user identity; business mandate; model/provider and workflow version where available; relevant instruction reference; data and retrieved-source references; tool calls; applicable policy controls; human reviews, overrides and exceptions; action outcome; and remediation.

**Executive test:** Could an independent reviewer understand why a material AI-enabled action occurred and whether it sat within approved authority?

**Warning sign:** Logs are spread across engineering, cloud, vendor and workflow tools with no human-readable accountability record.

#### 5. Can the firm intervene and learn?

Mature governance includes practical intervention: require human approval, restrict access to tools or data, reduce authority, revoke credentials, isolate a workflow, suspend it and activate a safe fallback process.

The firm should also monitor exceptions, overrides, complaints, errors, control failures, material changes and remediation actions.

**Executive test:** Can the firm intervene proportionately, under clear authority and with a safe fallback, before an issue becomes material?

**Warning sign:** The only intervention is “turn it off,” with no defined authority, runbook, fallback or remediation approach.

### Section: Maturity model

| Position | What it looks like | Priority action |
|---|---|---|
| Unseen | AI activity is decentralised and not reliably inventoried | Create a use-case inventory and identify accountable owners |
| Documented | Policies or assessments exist but practical authority is unclear | Define permitted autonomy, decision rights and approval thresholds |
| Governed | Key controls exist but evidence is fragmented and retrospective | Standardise evidence, approvals, exceptions and change controls |
| Assurable | Material workflows are traceable, challengeable and reviewable | Improve outcome monitoring and independent assurance |
| Controlled autonomy | Bounded actions operate within defined, observable limits and tested intervention paths | Scale carefully while retaining oversight and resilience |

### Section: What to do now

1. Create one view of live, planned and shadow AI use cases.
2. Prioritise workflows that influence or initiate customer, financial, compliance or operational actions.
3. Define permitted autonomy and explicit decision boundaries.
4. Assign accountable ownership and independent challenge.
5. Set a risk-proportionate evidence standard.
6. Design and test intervention, fallback and remediation paths.

### CTA block

**Heading:** Establish accountable AI action in four weeks

**Body:** BuildMoat’s AI Accountability Diagnostic gives leadership a decision-ready view of priority AI use cases: permitted autonomy, accountable ownership, evidence requirements, control gaps and a 90-day action plan.

Primary CTA: Take the SMF Accountability Diagnostic
Secondary CTA: Request a confidential conversation

---

# Resource 2: AI Accountability Readiness Checklist

## URL
`/resources/ai-accountability-readiness-checklist`

## SEO

**Title:** AI Accountability Readiness Checklist | BuildMoat

**Meta description:** A practical checklist for financial-services leaders assessing authority, accountability, evidence and intervention for AI-enabled workflows.

## Page content

### H1
AI Accountability Readiness Checklist

### Subtitle
A practical 20-question conversation starter for material AI-enabled workflows.

### Intro

This checklist is designed to help financial-services leaders identify where governance is clear and where accountability may be fragmented as AI moves from assistance toward recommendation, workflow initiation or bounded execution.

It is not legal advice, an audit, regulatory certification or a compliance score. It is a structured starting point for conversation between business, Technology, Risk and Compliance.

### Instructions

For each question, choose:

- **Yes** — evidence exists and is current.
- **Partly** — some elements exist but are incomplete, inconsistent or not evidenced.
- **No** — the firm cannot currently demonstrate this.

Score Yes = 1, Partly = 0.5, No = 0. Do not display a “compliance score”; display a maturity-oriented result after completion.

### Section A: Authority

1. Have we identified the AI-enabled workflows that can influence, initiate or execute a material action?
2. Does each priority workflow have an explicitly approved business purpose and permitted-autonomy level?
3. Are prohibited actions, escalation thresholds and human-approval requirements documented?
4. Are authority limits defined for relevant customer, product, jurisdiction, transaction or operational-risk boundaries?

### Section B: Accountability

5. Does each priority workflow have a named business owner accountable for the outcome?
6. Is executive sponsorship and relevant senior accountability clear?
7. Are first-line operation, Technology/Data ownership and independent Risk/Compliance challenge distinct?
8. Is there a documented authority for approving material changes, accepting exceptions and suspending use?

### Section C: Context and access

9. Can we identify the model/provider, workflow version and material configuration used by each priority workflow?
10. Are prompts, retrieval sources, data sources, APIs, tools and third parties documented?
11. Are data and tool permissions bounded, reviewed and appropriate to the use case?
12. Are material changes to models, prompts, data, tools, permissions or customer scope assessed before release?

### Section D: Evidence and assurance

13. Can we capture or retrieve a record of material AI-enabled actions and relevant human decisions?
14. Can we identify the applicable mandate, control boundary and approval state at the time of a material action?
15. Can an independent reviewer reconstruct a material outcome without relying on informal recollection or a prolonged manual investigation?
16. Are evidence access, protection and retention requirements defined proportionately?

### Section E: Intervention and learning

17. Are there defined triggers for escalation, additional review or suspension of a workflow?
18. Can a named individual or team restrict tools, access, authority or use of the workflow promptly?
19. Is there a tested fallback, incident-management and customer-remediation approach where relevant?
20. Does management receive useful information on exceptions, overrides, errors, complaints, incidents, changes and remediation?

### Results guidance

| Indicative result | Interpretation | Suggested next step |
|---|---|---|
| 0–7 | Accountability is likely fragmented or largely undocumented | Establish an inventory, owners and basic autonomy classifications |
| 7.5–13 | Governance foundations exist, but priority evidence or intervention gaps likely remain | Review one material workflow in depth and define a minimum accountability record |
| 13.5–17 | The operating model is forming, but consistency and assurance require attention | Standardise controls, evidence and change governance across priority workflows |
| 17.5–20 | Strong foundations for controlled autonomy | Test resilience, challenge effectiveness and ongoing outcome monitoring |

### CTA block

**Heading:** Turn the checklist into an executive action plan

**Body:** BuildMoat’s AI Accountability Diagnostic applies this framework to your priority AI workflows, maps accountable ownership and provides a 90-day roadmap.

Primary CTA: Take the SMF Accountability Diagnostic
Secondary CTA: Request a confidential conversation

---

# Resource 3: AI Use-Case Accountability Record

## URL
`/resources/ai-use-case-accountability-record`

## SEO

**Title:** AI Use-Case Accountability Record Template | BuildMoat

**Meta description:** Download a practical template for recording AI use-case authority, accountable ownership, evidence, controls and intervention paths.

## Page content

### H1
AI Use-Case Accountability Record

### Subtitle
A practical template for documenting authority, accountability, controls, evidence and intervention for a material AI-enabled workflow.

### Intro

An AI policy is not enough to govern a real workflow. Firms need a practical record that makes the use case understandable to business owners, Technology, Risk, Compliance, Internal Audit and senior leadership.

Use this template for priority workflows that influence customer, financial, compliance or operational outcomes. It is designed to support consistent internal governance and does not constitute legal advice, a regulatory assessment or certification.

### Template fields

#### 1. Use-case profile

- Use-case name
- Business purpose
- Process or customer journey affected
- Date created / last reviewed / next review
- Business owner
- Technology or AI owner
- Executive sponsor

#### 2. Autonomy and mandate

- Autonomy classification: Assistive / Recommending / Bounded execution / Material action
- Approved business purpose
- Actions the system is permitted to take
- Actions explicitly prohibited
- Human approval requirements
- Monetary, operational, product, customer or jurisdictional boundaries

#### 3. Accountability and governance

- Accountable business owner
- Relevant executive or senior sponsor
- First-line operating owner
- Technology/Data/AI owner
- Risk and Compliance challenge owner
- Change approver
- Exception / risk-acceptance authority
- Suspension/intervention authority
- Relevant governance forum(s)

#### 4. System and data context

- Model/provider and relevant configuration where available
- Workflow/version reference
- System instructions or prompt reference
- Data sources and retrieval sources
- Customer or personal data categories
- Tools, APIs and downstream systems
- Third parties and subcontractor dependencies
- User/service identities and permissions

#### 5. Risk and customer impact

- Customer outcome or conduct relevance
- Vulnerable-customer considerations where applicable
- Data-protection and confidentiality considerations
- Financial, operational and compliance impact
- Operational-resilience dependency or important-business-service relevance
- Key failure modes and foreseeable harms
- Inherent risk and residual risk assessment

#### 6. Controls and assurance

- Pre-deployment evaluation and testing
- Human-review or approval controls
- Access and permission controls
- Policy, threshold and action-boundary controls
- Monitoring and exception controls
- Change-control requirements
- Third-party assurance requirements
- Independent challenge/review requirements

#### 7. Evidence record

- Required record of system/agent and human identity
- Mandate and approval state
- Model/provider and workflow version where available
- Prompt/instruction reference
- Relevant source-data or retrieval references
- Tool calls and downstream actions
- Policy/control version applied
- Human review, overrides and exceptions
- Outcome, incident and remediation record
- Evidence owner, access controls and retention period

#### 8. Intervention and recovery

- Escalation triggers
- Who can require additional review
- Who can restrict data, tools, permissions or authority
- Pause/suspension process
- Safe fallback process
- Incident response process
- Customer remediation and communications process where relevant
- Lessons learned and periodic review process

### Fictional worked example

#### Use case
AI complaints-triage and response-drafting workflow

#### Business purpose
To classify incoming customer complaints, identify urgency and vulnerability indicators, retrieve relevant internal policy material, prepare a draft response and route the case to an appropriate human handler.

#### Autonomy level
Recommending. The workflow cannot close a complaint, change a customer record or send a final response without human approval.

#### Authority and boundaries
- Permitted: classify, prioritise, recommend queue, retrieve approved internal guidance and draft a response.
- Prohibited: final complaint determination, settlement/refund approval, final customer communication, amendment of customer records and use of non-approved external sources.
- Human approval: required before external communication or material case decision.

#### Evidence retained
Case ID; human user identity; workflow version; approved prompt/reference; retrieved policy sources; recommended category; vulnerability flag; draft output; reviewer identity; final disposition; overrides; exception reason; outcome and complaint resolution data.

#### Intervention
The Complaints Operations Manager can pause the workflow. Technology can revoke access to retrieval sources and the case-management API. A fallback manual-routing process is documented. Material errors trigger Compliance review and a sample check of potentially affected cases.

### CTA block

**Heading:** Need help completing this record for your priority AI workflow?

**Body:** BuildMoat’s AI Accountability Diagnostic maps priority use cases, identifies the information and controls that matter, and produces a decision-ready accountability record.

Primary CTA: Take the SMF Accountability Diagnostic
Secondary CTA: Request a confidential conversation

---

# Resource 4: AI Autonomy Risk Matrix

## URL
`/resources/ai-autonomy-risk-matrix`

## SEO

**Title:** AI Autonomy Risk Matrix | BuildMoat

**Meta description:** A practical framework for deciding when AI may assist, recommend, initiate or execute actions in financial services.

## Page content

### H1
When Can AI Assist, Recommend or Act?

### Subtitle
A practical autonomy-risk matrix for material AI-enabled workflows in financial services.

### Intro

The useful governance question is not “Is AI safe?” It is: **what degree of autonomy is acceptable for this use case, given its potential impact if something goes wrong?**

This framework helps firms make that decision in a structured, risk-proportionate way. It does not replace the firm’s risk appetite, policy, legal analysis or governance processes.

### Matrix description

Use two dimensions:

- **Autonomy:** Assist → Recommend → Initiate → Execute
- **Consequence of failure:** Low operational impact → Customer impact → Financial/regulatory impact → Material customer, market or resilience impact

Create a clear visual 4x4 matrix using the following labels:

| Consequence of failure / Autonomy | Assist | Recommend | Initiate | Execute |
|---|---|---|---|---|
| Low operational impact | Basic controls | Clear human owner | Defined workflow boundary | Restricted, low-risk automation |
| Customer impact | Human review | Outcome testing and challenge | Enhanced approvals and evidence | Exceptional approval; normally avoid unless tightly bounded |
| Financial or regulatory impact | Human-led decision | Independent challenge and strong evidence | Narrow mandate, enhanced controls | Senior approval, rigorous assurance and tested intervention |
| Material customer, market or resilience impact | Assistive use only unless exceptional case | Enhanced governance | Generally avoid without compelling safeguards | Generally prohibited or subject to exceptional governance |

### Four autonomy levels

#### Assist
The system drafts, searches, analyses or summarises. A human decides and acts.

**Minimum safeguards:** safe-use standards, training, appropriate data controls, quality assurance and human responsibility.

#### Recommend
The system produces a ranking, classification, score or suggested action that materially influences a person’s decision.

**Minimum safeguards:** named decision owner, evaluation, meaningful human review, outcome monitoring, challenge and ability to override.

#### Initiate
The system triggers a workflow step or creates a proposed action within defined rules, usually requiring later approval for consequential outcomes.

**Minimum safeguards:** explicit mandate, workflow limits, identity and access control, action records, monitoring and intervention path.

#### Execute
The system takes a consequential action without case-by-case human approval.

**Minimum safeguards:** exceptional governance, narrow scope, explicit risk appetite, strong authority limits, evidence, independent challenge, tested intervention, fallback and remediation.

### Decision questions

Before increasing autonomy, ask:

1. What is the worst plausible consequence for a customer, firm or market?
2. Is the action reversible? If so, how quickly and at what cost?
3. Can a human meaningfully review the action before harm occurs?
4. Are authority, permissions and operating limits explicit and enforceable?
5. Can the firm reconstruct what occurred and demonstrate the control state?
6. Can the firm restrict, pause or revoke authority with a safe fallback?
7. Is the expected benefit sufficient to justify the residual risk?

### Practical use

Use the matrix in an executive workshop to classify each priority workflow. The output should be a clear decision:

- Proceed as assistive AI.
- Proceed with human approval and outcome monitoring.
- Proceed only within defined bounded-execution controls.
- Defer or prohibit until controls, evidence and intervention are stronger.

### CTA block

**Heading:** Set a proportionate autonomy model for your AI estate

**Body:** BuildMoat’s AI Accountability Diagnostic maps priority workflows against autonomy and impact, then translates findings into accountable decisions and a 90-day roadmap.

Primary CTA: Take the SMF Accountability Diagnostic
Secondary CTA: Request a confidential conversation

---

# Resource 5: Board Questions Pack

## URL
`/resources/board-questions-ai-enabled-actions`

## SEO

**Title:** Ten Board Questions About AI-Enabled Actions | BuildMoat

**Meta description:** A board briefing for financial-services leaders on authority, accountability, evidence and intervention for AI-enabled actions.

## Page content

### H1
Ten Questions a Board Should Ask About AI-Enabled Actions

### Subtitle
A practical discussion guide for boards, senior leaders and governance committees.

### Intro

Boards do not need to approve every AI experiment. They do need confidence that the firm understands where AI is materially affecting customers, operations, compliance or resilience—and that accountable leaders have appropriate controls, evidence and intervention arrangements.

This discussion guide is designed to support constructive executive challenge. It is not legal advice or a substitute for a board’s own governance responsibilities.

### The ten questions

#### 1. Which AI-enabled workflows can materially affect customers, financial outcomes, regulatory obligations or important business services?

Ask for a prioritised inventory, not a list of every tool licence.

#### 2. Which systems can recommend, initiate or execute actions rather than only assist staff?

Focus on delegated operational authority, not only model sophistication.

#### 3. Who approved the permitted authority and boundaries for each material workflow?

Ask what is allowed, prohibited and subject to human approval.

#### 4. Who owns the outcome when an AI-enabled workflow affects a customer or operational process?

Clarify business ownership, executive oversight and independent challenge.

#### 5. What data, tools, systems and third parties can each workflow access?

Ask whether permissions are proportionate and whether important dependencies are understood.

#### 6. How are material changes assessed and approved?

Include model/provider changes, prompts, retrieval sources, tool integrations, permissions, customer scope and autonomy level.

#### 7. What evidence would allow the firm to reconstruct a material AI-enabled action?

Ask whether the firm can establish authority, context, controls, human involvement, action and outcome.

#### 8. What management information demonstrates that customer and control outcomes remain acceptable?

Expect information on exceptions, overrides, errors, complaints, incidents, changes, remediation and trends.

#### 9. Who can restrict, suspend or revoke AI authority, and what is the tested fallback process?

Ensure intervention is a practical operational capability, not only an aspiration.

#### 10. What decisions or investments are required in the next 90 days?

Ask management for a prioritised plan with owners, timing, risk decisions and evidence of progress.

### Suggested board pack outputs

A useful management pack for material AI-enabled workflows may include:

- AI use-case inventory and prioritisation.
- Autonomy and impact heatmap.
- Accountable ownership map.
- Material changes and approvals.
- Exceptions, incidents, complaints, overrides and remediation.
- Control/evidence gaps and action status.
- Key risk decisions requiring executive or board input.

### CTA block

**Heading:** Give leadership a decision-ready view of material AI workflows

**Body:** BuildMoat’s AI Accountability Diagnostic provides a prioritised inventory, autonomy assessment, accountability map, evidence/control gap review and 90-day action plan.

Primary CTA: Take the SMF Accountability Diagnostic
Secondary CTA: Request a confidential conversation

---

# Resource 6: Mills Review Explainer

## URL
`/resources/mills-review-ai-accountability`

## SEO

**Title:** What the Mills Review Means for AI Accountability | BuildMoat

**Meta description:** A practical BuildMoat explainer on what the FCA Mills Review signals for AI accountability in UK financial services.

## Page content

### H1
What the Mills Review Means for AI Accountability in Financial Services

### Subtitle
A practical reading for leaders moving from AI experimentation towards accountable deployment.

### Intro

The FCA’s Mills Review considers how AI could reshape retail financial services and the implications for consumers, firms, markets and regulation. It is an important strategic signal for firms developing AI-enabled products, operations and control functions.

It does not create an immediate standalone AI rulebook for UK financial services. The FCA’s approach remains principles-based, outcomes-focused and technology-neutral. Existing expectations around governance, consumer outcomes, operational resilience, data, outsourcing and individual accountability continue to apply when a firm uses AI.

The Review nonetheless brings sharper attention to the transition from assistance toward autonomy. For firms, the practical implication is straightforward: AI-enabled activity needs to be governable in the context in which it is deployed.

### Section: What the Review signals

The Review signals increasing importance of:

- Understanding where AI is influencing or making operational decisions.
- Monitoring the transition toward more autonomous models.
- Developing trusted foundations for agentic participation in financial services.
- Clarifying how AI agents may be authorised, identified and held accountable.
- Maintaining consumer protection and effective oversight as technology changes.
- Preparing for a more data- and technology-enabled model of supervision over time.

### Section: What it does not mean

The Review does not mean:

- Every firm must immediately deploy autonomous AI.
- Every AI use case needs the same level of governance.
- Existing accountability frameworks no longer matter.
- A software tool can certify compliance or replace management judgment.
- Firms should wait for a new AI-specific rulebook before establishing practical controls.

### Section: The practical questions for firms

For every priority AI use case, firms should be able to answer:

1. What is the use case and what outcome can it influence?
2. Is the system assisting, recommending, initiating or executing an action?
3. Who has approved the permitted authority and who owns the outcome?
4. Which data, tools, systems and third parties are involved?
5. What evidence is retained for material actions and decisions?
6. What controls apply when the system changes, fails or produces an unexpected outcome?
7. Who can intervene, and what happens to customers and operations if the workflow is restricted or paused?

### Section: What to do now

1. Inventory live and planned AI use cases.
2. Prioritise those with customer, financial, compliance or important-operational-service impact.
3. Classify autonomy and set appropriate approval requirements.
4. Map accountable ownership, independent challenge and intervention authority.
5. Define minimum evidence and change-control requirements.
6. Use a priority workflow to test whether governance works in practice.

### BuildMoat perspective

The opportunity is not to treat AI as a wholly separate compliance domain. It is to make existing governance principles operational for AI-enabled actions. That means translating accountability into practical authority boundaries, evidence records, review routines and intervention paths.

### CTA block

**Heading:** Move from regulatory signal to practical action

**Body:** Use BuildMoat’s AI Accountability Diagnostic to assess priority AI workflows, define permitted autonomy and identify the accountability, evidence and control gaps that require action.

Primary CTA: Take the SMF Accountability Diagnostic
Secondary CTA: Request a confidential conversation

---

# Shared FAQ (optional section for Resource 1 and hub)

## Is this a new FCA AI rulebook?

No. The FCA’s approach is principles-based, outcomes-focused and technology-neutral. Firms should apply existing regulatory obligations to AI-enabled activities in a proportionate way.

## Does every AI tool require the same governance?

No. Controls should be proportionate to autonomy, customer impact, operational criticality, data sensitivity, irreversibility and the potential consequence of failure.

## Is this only relevant to fully autonomous agents?

No. The accountability challenge can begin earlier, where AI materially influences human decisions, routes customers, drafts sensitive communications, retrieves information or triggers workflow steps.

## Does BuildMoat provide legal advice or certification?

No. BuildMoat provides practical governance frameworks, diagnostics and accountability tooling/services. Firms remain responsible for their own legal, regulatory, risk and governance decisions.

# QA checklist

Before publishing:

- Check all CTAs work.
- Ensure `/smf-diagnostic` is linked from all pages.
- Check contact/booking route works.
- Verify mobile layout and PDF download behaviour.
- Verify no absolute or unsupported regulatory claims remain.
- Verify all resource pages contain the required disclaimer language.
- Run accessibility checks: semantic headings, keyboard navigation, contrast, alt text for diagrams and labels for interactive checklist controls.
- Ensure no dead links and no placeholder copy remains.
- Add analytics events for resource-view, PDF-download, SMF-diagnostic-click, contact-click and form-submit.
