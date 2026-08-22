export type ResourceSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type ResourceDefinition = {
  id: string;
  path: string;
  title: string;
  subtitle: string;
  description: string;
  type: string;
  duration: string;
  metaTitle: string;
  metaDescription: string;
  sections: ResourceSection[];
  pdfFilename: string;
};

const ctaSections = (heading: string, body: string): ResourceSection[] => [
  { heading, paragraphs: [body] },
];

export const RESOURCE_DEFINITIONS: ResourceDefinition[] = [
  {
    id: "ai-assistance-to-accountable-action",
    path: "/resources/ai-assistance-to-accountable-action",
    title: "From AI Assistance to Accountable Action",
    subtitle: "Five questions every financial-services executive should be able to answer.",
    description: "A practical executive brief for governing AI-enabled actions through authority, accountability, evidence and intervention.",
    type: "Executive brief",
    duration: "5-minute read",
    metaTitle: "From AI Assistance to Accountable Action | BuildMoat",
    metaDescription: "A practical executive brief for financial-services leaders on governing AI-enabled actions through authority, accountability, evidence and intervention.",
    pdfFilename: "BuildMoat_From_AI_Assistance_to_Accountable_Action.pdf",
    sections: [
      {
        heading: "The shift from assistance to action",
        paragraphs: [
          "Financial-services firms are moving quickly from AI that helps people draft, search and summarise to AI that can influence, initiate and, in bounded settings, execute operational actions.",
          "That shift creates a different governance challenge. When AI contributes to a customer communication, complaint outcome, compliance case, affordability workflow, payment instruction, investment process or change to a customer record, the firm must answer more fundamental questions.",
        ],
        bullets: [
          "Who gave the system authority to act?",
          "What boundaries governed its behaviour?",
          "Who remains accountable for the outcome?",
          "What evidence exists of what happened?",
          "How can the firm intervene if an outcome is harmful, inaccurate or outside approved limits?",
        ],
      },
      {
        heading: "The governance gap",
        paragraphs: [
          "Most firms already have important elements of control: information security, access management, data protection, third-party risk, model-risk or testing practices, Consumer Duty governance, operational resilience, GRC tooling and application logs.",
          "These matter, but they do not necessarily create a coherent accountability record for a material AI-enabled action. As AI shifts from assistance to action, accountability needs to operate at the level of the deployed use case and, for material events, the action itself.",
        ],
        bullets: [
          "A model may have been assessed before deployment, without showing which prompt, data source, tool permission or policy rule applied when an outcome occurred.",
          "An engineering log may show an API call succeeded, without showing whether the action was within an approved business mandate.",
          "Technology may own the system while Compliance owns the policy, but nobody may clearly own the real-world customer or operational outcome.",
        ],
      },
      {
        heading: "Five executive questions",
        numbered: [
          "What authority has this AI system actually been given? Distinguish AI that assists from AI that recommends, initiates or executes an action. Know the approved mandate, prohibited actions, thresholds and human-approval requirements.",
          "Who is accountable for the outcome? Identify the business owner, executive sponsor, first-line operator, Technology/Data owner, independent Risk and Compliance challenge, and those authorised to approve changes, accept exceptions or suspend use.",
          "What can the system see, use and do? Map the model, instructions, data, retrieval, tools, permissions, human hand-offs and controls across the workflow.",
          "Can the firm reconstruct a material action? Retain enough evidence to understand the action sequence, decision context, controls in force and human involvement.",
          "Can the firm intervene and learn? Define proportionate ways to require human approval, restrict authority, suspend a workflow and activate a safe fallback, then monitor exceptions, overrides, complaints, errors and remediation.",
        ],
      },
      {
        heading: "A practical maturity model",
        table: {
          headers: ["Position", "What it looks like", "Priority action"],
          rows: [
            ["Unseen", "AI activity is decentralised and not reliably inventoried.", "Create a use-case inventory and identify accountable owners."],
            ["Documented", "Policies or assessments exist but practical authority is unclear.", "Define permitted autonomy, decision rights and approval thresholds."],
            ["Governed", "Key controls exist but evidence is fragmented and retrospective.", "Standardise evidence, approvals, exceptions and change controls."],
            ["Assurable", "Material workflows are traceable, challengeable and reviewable.", "Improve outcome monitoring and independent assurance."],
            ["Controlled autonomy", "Bounded actions operate within observable limits and tested intervention paths.", "Scale carefully while retaining oversight and resilience."],
          ],
        },
      },
      {
        heading: "What to do now",
        numbered: [
          "Create one view of live, planned and shadow AI use cases.",
          "Prioritise workflows that influence or initiate customer, financial, compliance or operational actions.",
          "Define permitted autonomy and explicit decision boundaries.",
          "Assign accountable ownership and independent challenge.",
          "Set a risk-proportionate evidence standard.",
          "Design and test intervention, fallback and remediation paths.",
        ],
      },
      ...ctaSections("Establish accountable AI action in four weeks", "BuildMoat’s AI Accountability Diagnostic gives leadership a decision-ready view of priority AI use cases: permitted autonomy, accountable ownership, evidence requirements, control gaps and a 90-day action plan."),
    ],
  },
  {
    id: "ai-accountability-readiness-checklist",
    path: "/resources/ai-accountability-readiness-checklist",
    title: "AI Accountability Readiness Checklist",
    subtitle: "A practical 20-question conversation starter for material AI-enabled workflows.",
    description: "A structured checklist for authority, ownership, evidence and intervention across business, Technology, Risk and Compliance.",
    type: "Practical checklist",
    duration: "15 minutes",
    metaTitle: "AI Accountability Readiness Checklist | BuildMoat",
    metaDescription: "A practical checklist for financial-services leaders assessing authority, accountability, evidence and intervention for AI-enabled workflows.",
    pdfFilename: "BuildMoat_AI_Accountability_Readiness_Checklist.pdf",
    sections: [
      {
        heading: "How to use this checklist",
        paragraphs: [
          "Use this checklist to identify where governance is clear and where accountability may be fragmented as AI moves from assistance toward recommendation, workflow initiation or bounded execution.",
          "It is not legal advice, an audit, regulatory certification or a compliance score. It is a structured starting point for conversation between business, Technology, Risk and Compliance.",
          "For each question, choose Yes, Partly or No. Yes means evidence exists and is current. Partly means some elements exist but are incomplete, inconsistent or not evidenced. No means the firm cannot currently demonstrate this.",
        ],
      },
      {
        heading: "A. Authority",
        numbered: [
          "Have we identified the AI-enabled workflows that can influence, initiate or execute a material action?",
          "Does each priority workflow have an explicitly approved business purpose and permitted-autonomy level?",
          "Are prohibited actions, escalation thresholds and human-approval requirements documented?",
          "Are authority limits defined for relevant customer, product, jurisdiction, transaction or operational-risk boundaries?",
        ],
      },
      {
        heading: "B. Accountability",
        numbered: [
          "Does each priority workflow have a named business owner accountable for the outcome?",
          "Is executive sponsorship and relevant senior accountability clear?",
          "Are first-line operation, Technology/Data ownership and independent Risk/Compliance challenge distinct?",
          "Is there documented authority for approving material changes, accepting exceptions and suspending use?",
        ],
      },
      {
        heading: "C. Context and access",
        numbered: [
          "Can we identify the model/provider, workflow version and material configuration used by each priority workflow?",
          "Are prompts, retrieval sources, data sources, APIs, tools and third parties documented?",
          "Are data and tool permissions bounded, reviewed and appropriate to the use case?",
          "Are material changes to models, prompts, data, tools, permissions or customer scope assessed before release?",
        ],
      },
      {
        heading: "D. Evidence and assurance",
        numbered: [
          "Can we capture or retrieve a record of material AI-enabled actions and relevant human decisions?",
          "Can we identify the applicable mandate, control boundary and approval state at the time of a material action?",
          "Can an independent reviewer reconstruct a material outcome without relying on informal recollection or a prolonged manual investigation?",
          "Are evidence access, protection and retention requirements defined proportionately?",
        ],
      },
      {
        heading: "E. Intervention and learning",
        numbered: [
          "Are there defined triggers for escalation, additional review or suspension of a workflow?",
          "Can a named individual or team restrict tools, access, authority or use of the workflow promptly?",
          "Is there a tested fallback, incident-management and customer-remediation approach where relevant?",
          "Does management receive useful information on exceptions, overrides, errors, complaints, incidents, changes and remediation?",
        ],
      },
      {
        heading: "Results guidance",
        table: {
          headers: ["Indicative result", "Interpretation", "Suggested next step"],
          rows: [
            ["0–7", "Accountability is likely fragmented or largely undocumented.", "Establish an inventory, owners and basic autonomy classifications."],
            ["7.5–13", "Governance foundations exist, but priority evidence or intervention gaps likely remain.", "Review one material workflow in depth and define a minimum accountability record."],
            ["13.5–17", "The operating model is forming, but consistency and assurance require attention.", "Standardise controls, evidence and change governance."],
            ["17.5–20", "Strong foundations for controlled autonomy.", "Test resilience, challenge effectiveness and ongoing outcome monitoring."],
          ],
        },
      },
      ...ctaSections("Turn the checklist into an executive action plan", "BuildMoat’s AI Accountability Diagnostic applies this framework to your priority AI workflows, maps accountable ownership and provides a 90-day roadmap."),
    ],
  },
  {
    id: "ai-use-case-accountability-record",
    path: "/resources/ai-use-case-accountability-record",
    title: "AI Use-Case Accountability Record",
    subtitle: "A practical template for documenting authority, accountability, controls, evidence and intervention for a material AI-enabled workflow.",
    description: "A reusable record for making an AI use case understandable to business owners, Technology, Risk, Compliance, Internal Audit and senior leadership.",
    type: "Downloadable template",
    duration: "10-minute setup",
    metaTitle: "AI Use-Case Accountability Record Template | BuildMoat",
    metaDescription: "Download a practical template for recording AI use-case authority, accountable ownership, evidence, controls and intervention paths.",
    pdfFilename: "BuildMoat_AI_Use_Case_Accountability_Record.pdf",
    sections: [
      {
        heading: "Why use this record",
        paragraphs: [
          "An AI policy is not enough to govern a real workflow. Firms need a practical record that makes the use case understandable to business owners, Technology, Risk, Compliance, Internal Audit and senior leadership.",
          "Use this template for priority workflows that influence customer, financial, compliance or operational outcomes. It supports consistent internal governance and does not constitute legal advice, a regulatory assessment or certification.",
        ],
      },
      {
        heading: "1. Use-case profile",
        bullets: ["Use-case name", "Business purpose", "Process or customer journey affected", "Date created, last reviewed and next review", "Business owner", "Technology or AI owner", "Executive sponsor"],
      },
      {
        heading: "2. Autonomy and mandate",
        bullets: ["Autonomy classification: Assistive, Recommending, Bounded execution or Material action", "Approved business purpose", "Actions the system is permitted to take", "Actions explicitly prohibited", "Human approval requirements", "Monetary, operational, product, customer or jurisdictional boundaries"],
      },
      {
        heading: "3. Accountability and governance",
        bullets: ["Accountable business owner", "Relevant executive or senior sponsor", "First-line operating owner", "Technology, Data or AI owner", "Risk and Compliance challenge owner", "Change approver", "Exception or risk-acceptance authority", "Suspension or intervention authority", "Relevant governance forums"],
      },
      {
        heading: "4. System and data context",
        bullets: ["Model/provider and relevant configuration where available", "Workflow/version reference", "System instructions or prompt reference", "Data and retrieval sources", "Customer or personal data categories", "Tools, APIs and downstream systems", "Third parties and subcontractor dependencies", "User/service identities and permissions"],
      },
      {
        heading: "5. Risk and customer impact",
        bullets: ["Customer outcome or conduct relevance", "Vulnerable-customer considerations where applicable", "Data-protection and confidentiality considerations", "Financial, operational and compliance impact", "Operational-resilience dependency or important-business-service relevance", "Key failure modes and foreseeable harms", "Inherent and residual risk assessment"],
      },
      {
        heading: "6. Controls and assurance",
        bullets: ["Pre-deployment evaluation and testing", "Human-review or approval controls", "Access and permission controls", "Policy, threshold and action-boundary controls", "Monitoring and exception controls", "Change-control requirements", "Third-party assurance requirements", "Independent challenge or review requirements"],
      },
      {
        heading: "7. Evidence record",
        bullets: ["System/agent and human identity", "Mandate and approval state", "Model/provider and workflow version where available", "Prompt or instruction reference", "Relevant source-data or retrieval references", "Tool calls and downstream actions", "Policy/control version applied", "Human review, overrides and exceptions", "Outcome, incident and remediation record", "Evidence owner, access controls and retention period"],
      },
      {
        heading: "8. Intervention and recovery",
        bullets: ["Escalation triggers", "Who can require additional review", "Who can restrict data, tools, permissions or authority", "Pause or suspension process", "Safe fallback process", "Incident response process", "Customer remediation and communications process where relevant", "Lessons learned and periodic review process"],
      },
      {
        heading: "Fictional worked example",
        paragraphs: [
          "Use case: AI complaints-triage and response-drafting workflow.",
          "Business purpose: classify incoming customer complaints, identify urgency and vulnerability indicators, retrieve relevant internal policy material, prepare a draft response and route the case to an appropriate human handler.",
          "Autonomy level: Recommending. The workflow cannot close a complaint, change a customer record or send a final response without human approval.",
          "Permitted: classify, prioritise, recommend queue, retrieve approved internal guidance and draft a response. Prohibited: final complaint determination, settlement/refund approval, final customer communication, amendment of customer records and use of non-approved external sources.",
          "Evidence retained: case ID, human user identity, workflow version, approved prompt/reference, retrieved policy sources, recommended category, vulnerability flag, draft output, reviewer identity, final disposition, overrides, exception reason, outcome and complaint resolution data.",
        ],
      },
      ...ctaSections("Need help completing this record for your priority AI workflow?", "BuildMoat’s AI Accountability Diagnostic maps priority use cases, identifies the information and controls that matter, and produces a decision-ready accountability record."),
    ],
  },
  {
    id: "ai-autonomy-risk-matrix",
    path: "/resources/ai-autonomy-risk-matrix",
    title: "When Can AI Assist, Recommend or Act?",
    subtitle: "A practical autonomy-risk matrix for material AI-enabled workflows in financial services.",
    description: "A framework for deciding when AI may assist, recommend, initiate or execute actions in a proportionate way.",
    type: "Decision framework",
    duration: "10-minute read",
    metaTitle: "AI Autonomy Risk Matrix | BuildMoat",
    metaDescription: "A practical framework for deciding when AI may assist, recommend, initiate or execute actions in financial services.",
    pdfFilename: "BuildMoat_AI_Autonomy_Risk_Matrix.pdf",
    sections: [
      {
        heading: "The decision to make",
        paragraphs: [
          "The useful governance question is not “Is AI safe?” It is: what degree of autonomy is acceptable for this use case, given its potential impact if something goes wrong?",
          "This framework helps firms make that decision in a structured, risk-proportionate way. It does not replace the firm’s risk appetite, policy, legal analysis or governance processes.",
        ],
      },
      {
        heading: "Autonomy-risk matrix",
        table: {
          headers: ["Consequence of failure / Autonomy", "Assist", "Recommend", "Initiate", "Execute"],
          rows: [
            ["Low operational impact", "Basic controls", "Clear human owner", "Defined workflow boundary", "Restricted, low-risk automation"],
            ["Customer impact", "Human review", "Outcome testing and challenge", "Enhanced approvals and evidence", "Exceptional approval; normally avoid unless tightly bounded"],
            ["Financial or regulatory impact", "Human-led decision", "Independent challenge and strong evidence", "Narrow mandate, enhanced controls", "Senior approval, rigorous assurance and tested intervention"],
            ["Material customer, market or resilience impact", "Assistive use only unless exceptional case", "Enhanced governance", "Generally avoid without compelling safeguards", "Generally prohibited or subject to exceptional governance"],
          ],
        },
      },
      {
        heading: "Four autonomy levels",
        paragraphs: [
          "Assist: The system drafts, searches, analyses or summarises. A human decides and acts. Minimum safeguards include safe-use standards, training, appropriate data controls, quality assurance and human responsibility.",
          "Recommend: The system produces a ranking, classification, score or suggested action that materially influences a person’s decision. Minimum safeguards include a named decision owner, evaluation, meaningful human review, outcome monitoring, challenge and ability to override.",
          "Initiate: The system triggers a workflow step or creates a proposed action within defined rules, usually requiring later approval for consequential outcomes. Minimum safeguards include an explicit mandate, workflow limits, identity and access control, action records, monitoring and an intervention path.",
          "Execute: The system takes a consequential action without case-by-case human approval. This requires exceptional governance, narrow scope, explicit risk appetite, strong authority limits, evidence, independent challenge, tested intervention, fallback and remediation.",
        ],
      },
      {
        heading: "Decision questions",
        numbered: [
          "What is the worst plausible consequence for a customer, firm or market?",
          "Is the action reversible? If so, how quickly and at what cost?",
          "Can a human meaningfully review the action before harm occurs?",
          "Are authority, permissions and operating limits explicit and enforceable?",
          "Can the firm reconstruct what occurred and demonstrate the control state?",
          "Can the firm restrict, pause or revoke authority with a safe fallback?",
          "Is the expected benefit sufficient to justify the residual risk?",
        ],
      },
      {
        heading: "Practical use",
        bullets: ["Proceed as assistive AI.", "Proceed with human approval and outcome monitoring.", "Proceed only within defined bounded-execution controls.", "Defer or prohibit until controls, evidence and intervention are stronger."],
      },
      ...ctaSections("Set a proportionate autonomy model for your AI estate", "BuildMoat’s AI Accountability Diagnostic maps priority workflows against autonomy and impact, then translates findings into accountable decisions and a 90-day roadmap."),
    ],
  },
  {
    id: "board-questions-ai-enabled-actions",
    path: "/resources/board-questions-ai-enabled-actions",
    title: "Ten Questions a Board Should Ask About AI-Enabled Actions",
    subtitle: "A practical discussion guide for boards, senior leaders and governance committees.",
    description: "A board briefing on authority, accountability, evidence and intervention for AI-enabled actions.",
    type: "Board questions pack",
    duration: "10-minute discussion guide",
    metaTitle: "Ten Board Questions About AI-Enabled Actions | BuildMoat",
    metaDescription: "A board briefing for financial-services leaders on authority, accountability, evidence and intervention for AI-enabled actions.",
    pdfFilename: "BuildMoat_Ten_Board_Questions_About_AI_Enabled_Actions.pdf",
    sections: [
      {
        heading: "Why boards should ask",
        paragraphs: [
          "Boards do not need to approve every AI experiment. They do need confidence that the firm understands where AI is materially affecting customers, operations, compliance or resilience, and that accountable leaders have appropriate controls, evidence and intervention arrangements.",
          "This guide supports constructive executive challenge. It is not legal advice or a substitute for a board’s own governance responsibilities.",
        ],
      },
      {
        heading: "The ten questions",
        numbered: [
          "Which AI-enabled workflows can materially affect customers, financial outcomes, regulatory obligations or important business services? Ask for a prioritised inventory, not a list of every tool licence.",
          "Which systems can recommend, initiate or execute actions rather than only assist staff? Focus on delegated operational authority, not only model sophistication.",
          "Who approved the permitted authority and boundaries for each material workflow? Ask what is allowed, prohibited and subject to human approval.",
          "Who owns the outcome when an AI-enabled workflow affects a customer or operational process? Clarify business ownership, executive oversight and independent challenge.",
          "What data, tools, systems and third parties can each workflow access? Ask whether permissions are proportionate and dependencies understood.",
          "How are material changes assessed and approved? Include model/provider changes, prompts, retrieval sources, tool integrations, permissions, customer scope and autonomy level.",
          "What evidence would allow the firm to reconstruct a material AI-enabled action? Ask whether the firm can establish authority, context, controls, human involvement, action and outcome.",
          "What management information demonstrates that customer and control outcomes remain acceptable? Expect information on exceptions, overrides, errors, complaints, incidents, changes, remediation and trends.",
          "Who can restrict, suspend or revoke AI authority, and what is the tested fallback process? Ensure intervention is a practical capability, not only an aspiration.",
          "What decisions or investments are required in the next 90 days? Ask management for a prioritised plan with owners, timing, risk decisions and evidence of progress.",
        ],
      },
      {
        heading: "Suggested board pack outputs",
        bullets: ["AI use-case inventory and prioritisation", "Autonomy and impact heatmap", "Accountable ownership map", "Material changes and approvals", "Exceptions, incidents, complaints, overrides and remediation", "Control and evidence gaps with action status", "Key risk decisions requiring executive or board input"],
      },
      ...ctaSections("Give leadership a decision-ready view of material AI workflows", "BuildMoat’s AI Accountability Diagnostic provides a prioritised inventory, autonomy assessment, accountability map, evidence and control gap review, and 90-day action plan."),
    ],
  },
  {
    id: "mills-review-ai-accountability",
    path: "/resources/mills-review-ai-accountability",
    title: "What the Mills Review Means for AI Accountability in Financial Services",
    subtitle: "A practical reading for leaders moving from AI experimentation towards accountable deployment.",
    description: "A practical BuildMoat explainer on what the FCA Mills Review signals for AI accountability in UK financial services.",
    type: "Regulatory insight",
    duration: "8-minute read",
    metaTitle: "What the Mills Review Means for AI Accountability | BuildMoat",
    metaDescription: "A practical BuildMoat explainer on what the FCA Mills Review signals for AI accountability in UK financial services.",
    pdfFilename: "BuildMoat_What_the_Mills_Review_Means_for_AI_Accountability.pdf",
    sections: [
      {
        heading: "The strategic signal",
        paragraphs: [
          "The FCA’s Mills Review considers how AI could reshape retail financial services and the implications for consumers, firms, markets and regulation. It is an important strategic signal for firms developing AI-enabled products, operations and control functions.",
          "It does not create an immediate standalone AI rulebook for UK financial services. The FCA’s approach remains principles-based, outcomes-focused and technology-neutral. Existing expectations around governance, consumer outcomes, operational resilience, data, outsourcing and individual accountability continue to apply when a firm uses AI.",
          "The Review brings sharper attention to the transition from assistance toward autonomy. For firms, the practical implication is straightforward: AI-enabled activity needs to be governable in the context in which it is deployed.",
        ],
      },
      {
        heading: "What the Review signals",
        bullets: ["Understanding where AI is influencing or making operational decisions", "Monitoring the transition toward more autonomous models", "Developing trusted foundations for agentic participation in financial services", "Clarifying how AI agents may be authorised, identified and held accountable", "Maintaining consumer protection and effective oversight as technology changes", "Preparing for a more data- and technology-enabled model of supervision over time"],
      },
      {
        heading: "What it does not mean",
        bullets: ["Every firm must immediately deploy autonomous AI", "Every AI use case needs the same level of governance", "Existing accountability frameworks no longer matter", "A software tool can certify compliance or replace management judgment", "Firms should wait for a new AI-specific rulebook before establishing practical controls"],
      },
      {
        heading: "Practical questions for firms",
        numbered: ["What is the use case and what outcome can it influence?", "Is the system assisting, recommending, initiating or executing an action?", "Who approved the permitted authority and who owns the outcome?", "Which data, tools, systems and third parties are involved?", "What evidence is retained for material actions and decisions?", "What controls apply when the system changes, fails or produces an unexpected outcome?", "Who can intervene, and what happens to customers and operations if the workflow is restricted or paused?"],
      },
      {
        heading: "What to do now",
        numbered: ["Inventory live and planned AI use cases.", "Prioritise those with customer, financial, compliance or important-operational-service impact.", "Classify autonomy and set appropriate approval requirements.", "Map accountable ownership, independent challenge and intervention authority.", "Define minimum evidence and change-control requirements.", "Use a priority workflow to test whether governance works in practice."],
      },
      {
        heading: "BuildMoat perspective",
        paragraphs: ["The opportunity is not to treat AI as a wholly separate compliance domain. It is to make existing governance principles operational for AI-enabled actions. That means translating accountability into practical authority boundaries, evidence records, review routines and intervention paths."],
      },
      ...ctaSections("Move from regulatory signal to practical action", "Use BuildMoat’s AI Accountability Diagnostic to assess priority AI workflows, define permitted autonomy and identify the accountability, evidence and control gaps that require action."),
    ],
  },
];

export function getResourceDefinition(id: string) {
  return RESOURCE_DEFINITIONS.find((resource) => resource.id === id);
}