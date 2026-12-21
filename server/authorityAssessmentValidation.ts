import { z } from "zod";

const short = z.string().trim().min(1).max(100);
const optionalShort = z.string().trim().max(100).optional().default("");
const numericText = (maximumValue = Number.MAX_SAFE_INTEGER, integer = false, maxLength = 16) =>
  z.string().trim().max(maxLength).optional().default("").refine((value) => {
    if (!value) return true;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 && number <= maximumValue && (!integer || Number.isInteger(number));
  }, "Enter a valid number within the stated limit");
const choice = (allowed: string[]) =>
  z.string().refine((value) => allowed.includes(value), "Select one of the available options");
const multiChoice = (allowed: string[]) =>
  z.array(choice(allowed)).max(20);

const authorityAssessmentAnswersSchema = z.object({
    organisationType: choice(["bank", "consumer-lender", "mortgage-lender", "payments-emi", "insurance", "wealth-management", "building-society", "fintech", "technology-provider", "consultancy", "other"]),
    regulatoryStatus: choice(["regulated-uk", "regulated-outside-uk", "service-provider", "not-regulated", "unsure"]),
    organisationSize: choice(["under-50", "50-249", "250-999", "1000-4999", "5000-plus", "prefer-not-to-say"]),
    role: choice(["executive", "risk", "compliance", "senior-manager", "ai-leadership", "technology", "operations", "product", "transformation", "audit", "other"]),
    participantSmf: z.string().max(60).optional().default("").refine((value) => !value || ["SMF1", "SMF2", "SMF4", "SMF16", "SMF17", "SMF24", "other", "no-smf", "unsure", "not-applicable", "prefer-not-to-say"].includes(value)),
    workflow: choice(["collections", "complaints-refunds", "lending-credit", "credit-limit-management", "payments", "onboarding", "customer-servicing", "fraud-fincrime", "insurance-claims", "wealth-operations", "internal-operations", "other-unspecified"]),
    workflowOtherDetails: z.string().trim().max(200).optional().default(""),
    operator: choice(["our-organisation", "third-party", "customer-controlled", "combination", "not-determined"]),
    action: z.string().trim().min(5).max(800),
    stage: choice(["live", "pilot", "within-six-months", "six-to-twelve-months", "beyond-twelve-months", "exploring", "no-plans"]),
    outcomes: multiChoice(["reduced-manual", "lower-costs", "faster-outcomes", "more-capacity", "customer-experience", "fewer-errors", "faster-deployment", "increased-revenue", "new-products", "better-oversight", "not-established"]),
    targetMetric: z.enum(["processing-time-reduction", "processing-capacity", "operating-cost-reduction", "customer-resolution-speed", "revenue-increase", "other-measurable", "not-selected"]).optional().default("not-selected"),
    monthlyVolume: numericText(10_000_000, true),
    manualMinutes: numericText(1_440),
    targetImprovement: numericText(100),
    estimatedBenefit: numericText(1_000_000_000),
    executionModel: choice(["recommendations", "human-approval", "connected", "automated", "independent", "unknown"]),
    hasExecutionInterface: choice(["yes", "no", "unknown"]),
    executionInterface: z.string().max(50).optional().default("").refine((value) => !value || ["api", "business-application", "workflow-platform", "other", "unknown"].includes(value)),
    expandAuthority: choice(["yes", "no", "not-determined"]),
    accountabilityStatus: choice(["identified", "business-owner-only", "technology-team", "committee", "none", "unsure", "not-applicable"]),
    accountableFunction: z.string().max(60).optional().default("").refine((value) => !value || ["SMF1", "SMF2", "SMF4", "SMF16", "SMF17", "SMF24", "other", "multiple", "not-determined", "unsure"].includes(value)),
    authorityStatus: choice(["approved", "policy-only", "drafted", "system-access-only", "none", "unsure"]),
    mandateApprover: choice(["accountable-senior-manager", "business-owner", "designated-approver", "shared-approval", "technology-team", "committee", "no-approver", "unsure"]),
    authorityChange: choice(["versioned", "approved-not-versioned", "configuration-only", "unapproved", "no-process", "unsure", "not-yet-applicable"]),
    controls: multiChoice(["deterministic", "workflow-rules", "human-approval", "identity", "model-instructions", "retrospective", "policy-documents", "none", "unsure"]),
    enforcesAuthorityBeforeExecution: choice(["yes", "partial", "no", "unknown"]),
    enforcementCoverage: z.string().max(50).optional().default("").refine((value) => !value || ["all", "partial", "no", "unknown"].includes(value)),
    protectionStatus: choice(["authoritative", "manual", "partial", "retrospective", "none", "unsure", "not-applicable"]),
    evidence: multiChoice(["who-approved", "mandate-version", "restrictions", "information-used", "checked-before-execution", "decision-reason", "human-approval", "override-authoriser", "action-executed", "general-logs", "cannot-reconstruct", "unsure", "not-deployed"]),
    blockers: multiChoice(["business-case", "authority", "risk-approval", "senior-manager-approval", "technical-integration", "sandbox", "budget-approval", "procurement", "research", "no-decision"]),
    sponsorship: choice(["senior-manager", "business-owner-route", "ai-champion", "risk-compliance-champion", "none", "unsure"]),
    approvals: multiChoice(["senior-manager", "business-owner", "risk-compliance", "technology", "procurement", "budget", "other", "not-established"]),
    fundingStatus: choice(["budget-allocated", "funding-route", "business-case", "no-route", "unsure"]),
    decisionTimeframe: choice(["within-30-days", "within-90-days", "within-six-months", "within-twelve-months", "no-timeframe"]),
}).strict().superRefine((answers, context) => {
  const requireValue = (condition: boolean, key: keyof typeof answers, message: string) => {
    if (condition && !String(answers[key] ?? "").trim()) {
      context.addIssue({ code: z.ZodIssueCode.custom, path: [key], message });
    }
  };
  requireValue(answers.regulatoryStatus === "regulated-uk", "participantSmf", "SMF status is required for UK regulated organisations");
  requireValue(answers.regulatoryStatus === "regulated-uk" && answers.accountabilityStatus === "identified", "accountableFunction", "Select the relevant accountable function");
  requireValue(answers.workflow === "other-unspecified", "workflowOtherDetails", "Describe the selected workflow");
  requireValue(answers.hasExecutionInterface === "yes", "executionInterface", "Select the execution interface");
  requireValue(["yes", "partial"].includes(answers.enforcesAuthorityBeforeExecution), "enforcementCoverage", "Select the enforcement coverage");
  requireValue(answers.outcomes.length === 0, "outcomes", "Select at least one commercial outcome");
  requireValue(answers.controls.length === 0, "controls", "Select at least one control response");
  requireValue(answers.evidence.length === 0, "evidence", "Select at least one evidence response");
  requireValue(answers.blockers.length === 0, "blockers", "Select at least one item");
  requireValue(answers.approvals.length === 0, "approvals", "Select at least one approval response");
  const exclusiveEvidence = ["cannot-reconstruct", "unsure", "not-deployed"];
  if (answers.evidence.some((item) => exclusiveEvidence.includes(item)) && answers.evidence.length > 1) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["evidence"], message: "Select either a specific evidence option or one exclusive response" });
  }
  if (answers.outcomes.includes("not-established") && answers.outcomes.length > 1) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["outcomes"], message: "Select 'Business value has not yet been established' on its own" });
  }
  if (answers.controls.some((item) => ["none", "unsure"].includes(item)) && answers.controls.length > 1) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["controls"], message: "Select either a control response or one exclusive option" });
  }
});

export const authorityAssessmentRequestSchema = z.object({
  submissionKey: z.string().uuid(),
  privacyNoticeVersion: z.string().max(40),
  answers: authorityAssessmentAnswersSchema,
  contact: z.object({
    firstName: short,
    lastName: short,
    organisationName: short,
    jobTitle: short,
    email: z.string().trim().email().max(254),
    country: short,
    telephone: optionalShort,
    website: z.string().trim().max(300).optional().default("").refine((value) => {
      if (!value) return true;
      try {
        const url = new URL(value);
        return ["http:", "https:"].includes(url.protocol);
      } catch {
        return false;
      }
    }, "Enter a complete website address"),
    additionalComments: z.string().trim().max(1000).optional().default(""),
    marketingConsent: z.boolean(),
  }).strict(),
}).strict();

export type AuthorityAssessmentRequest = z.infer<typeof authorityAssessmentRequestSchema>;
