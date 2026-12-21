export const assessmentAnswerLabels: Record<string, Record<string, string>> = {
  organisationType: {
    bank: "Bank",
    "consumer-lender": "Consumer lender",
    "mortgage-lender": "Mortgage lender",
    "payments-emi": "Payments or electronic money institution",
    insurance: "Insurance provider",
    "wealth-management": "Wealth or asset manager",
    "building-society": "Building society",
    fintech: "Financial technology company",
    "technology-provider": "Technology or AI provider",
    consultancy: "Consultancy or systems integrator",
    other: "Other organisation",
  },
  regulatoryStatus: {
    "regulated-uk": "UK-regulated financial institution",
    "regulated-outside-uk": "Regulated outside the UK",
    "service-provider": "Service provider to regulated institutions",
    "not-regulated": "Not regulated",
    unsure: "Not yet established",
  },
  organisationSize: {
    "under-50": "Fewer than 50 employees",
    "50-249": "50–249 employees",
    "250-999": "250–999 employees",
    "1000-4999": "1,000–4,999 employees",
    "5000-plus": "5,000 or more employees",
    "prefer-not-to-say": "Prefer not to say",
  },
  role: {
    executive: "Executive leadership",
    risk: "Risk",
    compliance: "Compliance",
    "senior-manager": "Senior Manager or accountable business owner",
    "ai-leadership": "AI leadership",
    technology: "Technology or engineering",
    operations: "Operations",
    product: "Product management",
    transformation: "Innovation or transformation",
    audit: "Audit or assurance",
    other: "Other role",
  },
  participantSmf: {
    SMF1: "SMF1, Chief Executive",
    SMF2: "SMF2, Chief Finance Officer",
    SMF4: "SMF4, Chief Risk Officer",
    SMF16: "SMF16, Compliance Oversight",
    SMF17: "SMF17, Money Laundering Reporting Officer",
    SMF24: "SMF24, Chief Operations",
    other: "Other Senior Management Function",
    "no-smf": "Does not hold an SMF",
    unsure: "Not yet established",
    "not-applicable": "Not applicable",
    "prefer-not-to-say": "Prefer not to say",
  },
  accountableFunction: {
    SMF1: "SMF1, Chief Executive",
    SMF2: "SMF2, Chief Finance Officer",
    SMF4: "SMF4, Chief Risk Officer",
    SMF16: "SMF16, Compliance Oversight",
    SMF17: "SMF17, Money Laundering Reporting Officer",
    SMF24: "SMF24, Chief Operations",
    other: "Other Senior Management Function",
    multiple: "Multiple relevant functions",
    "not-determined": "Not yet determined",
    unsure: "Not yet established",
  },
  workflow: {
    collections: "Collections and recoveries",
    "complaints-refunds": "Complaints and customer redress",
    "lending-credit": "Lending and credit decisions",
    "credit-limit-management": "Credit limit management",
    payments: "Payments and transactions",
    onboarding: "Customer onboarding",
    "customer-servicing": "Customer servicing",
    "fraud-fincrime": "Fraud and financial crime operations",
    "insurance-claims": "Insurance claims",
    "wealth-operations": "Wealth management operations",
    "internal-operations": "Internal business operations",
    "other-unspecified": "Other workflow",
  },
  operator: {
    "our-organisation": "Our organisation",
    "third-party": "Third-party provider",
    "customer-controlled": "Customer or customer representative",
    combination: "Combination of agents",
    "not-determined": "Not yet determined",
  },
  stage: {
    live: "Already live",
    pilot: "In a pilot or proof of concept",
    "within-six-months": "Planned within six months",
    "six-to-twelve-months": "Planned in six to twelve months",
    "beyond-twelve-months": "Planned beyond twelve months",
    exploring: "Exploring potential use cases",
    "no-plans": "No current implementation plans",
  },
  outcomes: {
    "reduced-manual": "Reduce manual processing time",
    "lower-costs": "Reduce operating costs",
    "faster-outcomes": "Resolve customer cases faster",
    "more-capacity": "Increase processing capacity",
    "customer-experience": "Improve customer experience",
    "fewer-errors": "Reduce operational errors",
    "faster-deployment": "Accelerate AI deployment",
    "increased-revenue": "Increase revenue",
    "new-products": "Enable new products or services",
    "better-oversight": "Improve governance and oversight",
    "not-established": "Commercial benefit not yet established",
  },
  targetMetric: {
    "processing-time-reduction": "Reduction in manual processing time",
    "processing-capacity": "Increase in processing capacity",
    "operating-cost-reduction": "Reduction in operating costs",
    "customer-resolution-speed": "Faster customer resolution",
    "revenue-increase": "Increase in revenue",
    "other-measurable": "Other measurable outcome",
    "not-selected": "No specific metric selected",
  },
  executionModel: {
    recommendations: "Recommendation-only; a person carries out actions",
    "human-approval": "Prepares actions for human approval",
    connected: "Connected to execution systems; cannot act independently",
    automated: "Executes actions within automated workflows",
    independent: "Executes actions independently",
    unknown: "Execution model not yet established",
  },
  hasExecutionInterface: {
    yes: "Yes, an identifiable system interface is used",
    no: "No identifiable system interface",
    unknown: "Not yet established",
  },
  executionInterface: {
    api: "API",
    "business-application": "Business application",
    "workflow-platform": "Workflow platform",
    other: "Other identifiable interface",
    unknown: "Not yet established",
  },
  expandAuthority: {
    yes: "Plans to extend the agent's authority",
    no: "No current plan to extend authority",
    "not-determined": "Expansion intent not yet determined",
  },
  accountabilityStatus: {
    identified: "Accountable leader or executive identified",
    "business-owner-only": "Business owner identified; institutional accountability needs clarification",
    "technology-team": "Responsibility currently assigned to technology",
    committee: "Shared committee responsibility",
    none: "No accountable owner identified",
    unsure: "Not yet established",
    "not-applicable": "SM&CR does not apply; equivalent accountability is not established",
    "equivalent-identified": "Equivalent accountable executive identified",
  },
  authorityStatus: {
    approved: "Approved agent-specific mandate",
    "policy-only": "Business policies exist without an agent-specific mandate",
    drafted: "Draft mandate awaiting approval",
    "system-access-only": "Authority implied through system access",
    none: "No specific business authority defined",
    unsure: "Not yet established",
  },
  mandateApprover: {
    "accountable-senior-manager": "Accountable Senior Manager",
    "business-owner": "Business owner through the governance process",
    "designated-approver": "Designated mandate approver",
    "shared-approval": "Shared approval",
    "technology-team": "Technology team",
    committee: "Shared committee responsibility",
    "no-approver": "No approval route identified",
    unsure: "Not yet established",
  },
  authorityChange: {
    versioned: "Approved and version-controlled",
    "approved-not-versioned": "Changes require approval but are not formally version-controlled",
    "configuration-only": "Managed through application or workflow configuration",
    unapproved: "Changes can be made without distinct business approval",
    "no-process": "No formal change process",
    unsure: "Not yet established",
    "not-yet-applicable": "Not yet applicable",
  },
  controls: {
    deterministic: "Deterministic pre-execution checks",
    "workflow-rules": "Workflow-specific business rules",
    "human-approval": "Human approval before execution",
    identity: "Identity and access permissions",
    "model-instructions": "Model instructions",
    retrospective: "Retrospective monitoring and alerts",
    "policy-documents": "Policy documents",
    none: "No formal controls",
    unsure: "Not yet established",
  },
  enforcesAuthorityBeforeExecution: {
    yes: "Enforced before execution",
    partial: "Partially enforced before execution",
    no: "Not enforced before execution",
    unknown: "Not yet established",
  },
  enforcementCoverage: {
    all: "All relevant execution routes",
    partial: "Partial route coverage",
    no: "Relevant routes are not covered",
    unknown: "Coverage not yet established",
  },
  protectionStatus: {
    authoritative: "Checked against authoritative information before execution",
    manual: "Checked manually before execution",
    partial: "Some restrictions are checked",
    retrospective: "Checked retrospectively",
    none: "No formal checks",
    unsure: "Not yet established",
    "not-applicable": "Not applicable to this workflow",
  },
  evidence: {
    "who-approved": "Who approved the delegated authority",
    "mandate-version": "Which mandate version was in force",
    restrictions: "Applicable business restrictions",
    "information-used": "Information considered during the decision",
    "checked-before-execution": "Whether checks happened before execution",
    "decision-reason": "Why the action was permitted, blocked or escalated",
    "human-approval": "Human approval or override records",
    "override-authoriser": "Who authorised an override",
    "action-executed": "What action was ultimately executed",
    "general-logs": "General activity or transaction logs only",
    "cannot-reconstruct": "The action cannot currently be reconstructed",
    unsure: "Not yet established",
    "not-deployed": "Agent not deployed or tested",
  },
  blockers: {
    "business-case": "Demonstrate the business case",
    authority: "Establish delegated authority",
    "risk-approval": "Obtain risk or compliance approval",
    "senior-manager-approval": "Obtain Senior Manager approval",
    "technical-integration": "Complete technical integration",
    sandbox: "Run a controlled sandbox or pilot",
    "budget-approval": "Obtain budget approval",
    procurement: "Complete procurement",
    research: "Complete additional research",
    "no-decision": "No immediate decision planned",
  },
  sponsorship: {
    "senior-manager": "Accountable Senior Manager actively engaged",
    "business-owner-route": "Business owner engaged with a route to approval",
    "ai-champion": "AI or technology champion identified",
    "risk-compliance-champion": "Risk or compliance champion identified",
    none: "No internal sponsor identified",
    unsure: "Not yet established",
  },
  approvals: {
    "senior-manager": "Senior Manager approval",
    "business-owner": "Business owner approval",
    "risk-compliance": "Risk and compliance approval",
    technology: "Technology or architecture approval",
    procurement: "Procurement",
    budget: "Budget approval",
    other: "Other institutional approval",
    "not-established": "Approval requirements not yet established",
  },
  fundingStatus: {
    "budget-allocated": "Budget allocated",
    "funding-route": "Funding route identified",
    "business-case": "Business case required for funding",
    "no-route": "No funding route identified",
    unsure: "Not yet established",
  },
  decisionTimeframe: {
    "within-30-days": "Within 30 days",
    "within-90-days": "Within 90 days",
    "within-six-months": "Within six months",
    "within-twelve-months": "Within twelve months",
    "no-timeframe": "No defined timeframe",
  },
};

export function formatAssessmentAnswer(key: string, value: unknown, fallback = "Not supplied"): string {
  const labels = assessmentAnswerLabels[key];
  if (Array.isArray(value)) {
    return value.map((item) => labels?.[String(item)] ?? "Other response").join(", ") || fallback;
  }
  if (typeof value !== "string" || !value.trim()) return fallback;
  if (labels) return labels[value] ?? "Other response";
  return value.trim();
}

export function getWorkflowLabel(value: unknown, otherDetails?: unknown): string {
  const label = formatAssessmentAnswer("workflow", value, "Workflow not specified");
  if (value === "other-unspecified" && typeof otherDetails === "string" && otherDetails.trim()) {
    return `Other: ${otherDetails.trim()}`;
  }
  return label;
}

export function getAccountabilityTitle(regulatoryStatus: unknown): string {
  return regulatoryStatus === "regulated-uk" ? "SM&CR accountability" : "Institutional accountability";
}

export function formatNumber(value: number, maximumFractionDigits = 1): string {
  return new Intl.NumberFormat("en-GB", { maximumFractionDigits }).format(value);
}

export function formatGBP(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits,
  }).format(value);
}
