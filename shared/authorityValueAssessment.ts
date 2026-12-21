import {
  formatAssessmentAnswer,
  getAccountabilityTitle,
  getWorkflowLabel,
} from "./authorityAssessmentLabels";

export const AUTHORITY_ASSESSMENT_RULES_VERSION = "2026-12-21.4";
export const AUTHORITY_ASSESSMENT_PRIVACY_VERSION = "2026-12-21";

export const SMF_REFERENCE = [
  { code: "SMF1", name: "Chief Executive" },
  { code: "SMF2", name: "Chief Finance Officer" },
  { code: "SMF4", name: "Chief Risk Officer" },
  { code: "SMF16", name: "Compliance Oversight" },
  { code: "SMF17", name: "Money Laundering Reporting Officer" },
  { code: "SMF24", name: "Chief Operations" },
  { code: "other", name: "Other Senior Management Function" },
] as const;

export const PRODUCT_FIT_REGISTRY = {
  validatedWorkflows: ["credit-limit-management"],
  supportedInterfaces: ["api", "business-application", "workflow-platform"],
  version: "1",
} as const;

export type AssessmentAnswers = Record<string, unknown>;
export type DimensionStatus = "green" | "amber" | "red" | "grey" | "not_applicable";

export interface AssessmentDimension {
  key: string;
  title: string;
  status: DimensionStatus;
  label: string;
  explanation: string;
}

export interface AssessmentCommercialModel {
  metric: string;
  monthlyVolume: number | null;
  manualMinutesPerCase: number | null;
  monthlyManualHours: number | null;
  targetImprovementPercent: number | null;
  potentialMonthlyHoursReleased: number | null;
  potentialAnnualHoursReleased: number | null;
  participantEstimatedAnnualBenefitGBP: number | null;
  qualification: string;
  informationNeeded: string[];
}

export interface AssessmentNextStep {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface AuthorityAssessmentResult {
  rulesVersion: string;
  dimensions: AssessmentDimension[];
  executiveHeadline: string;
  executiveSummary: string;
  commercialModel: AssessmentCommercialModel;
  primaryFinding: string;
  recommendedNextAction: string;
  recommendedActions: string[];
  buildMoatSupport: {
    status: "product_fit_established" | "technical_discovery_required";
    summary: string;
    capabilities: { name: string; role: string }[];
  };
  nextStep: AssessmentNextStep;
  leadClassification: "sandbox_candidate" | "development_opportunity" | "early_stage" | "partnership_review" | "manual_product_fit_review" | "out_of_scope";
  leadClassificationLabel: string;
  classificationRationale: string;
  qualificationScore: number;
  qualificationFactors: {
    timing: number;
    businessValue: number;
    technicalOpportunity: number;
    sponsorship: number;
    fundingAndDecision: number;
  };
  gates: {
    targetOrganisation: boolean;
    definedUseCase: boolean;
    executionOpportunity: boolean;
    authorityRelevance: boolean;
    productFit: boolean;
  };
  pilotReadiness: "ready_for_sandbox_scoping" | "authority_design_required" | "technical_validation_required" | "not_ready";
  pilotReadinessLabel: string;
  urgentReview: boolean;
  commercialOpportunity: string;
}

const value = (answers: AssessmentAnswers, key: string) =>
  typeof answers[key] === "string" ? (answers[key] as string) : "";

const includes = (answers: AssessmentAnswers, key: string, item: string) =>
  Array.isArray(answers[key]) && (answers[key] as unknown[]).includes(item);

const positiveNumber = (answers: AssessmentAnswers, key: string): number | null => {
  const raw = answers[key];
  if (typeof raw !== "string" || !raw.trim()) return null;
  const number = Number(raw);
  return Number.isFinite(number) && number > 0 ? number : null;
};

const hasMetric = (answers: AssessmentAnswers) =>
  positiveNumber(answers, "estimatedBenefit") !== null ||
  (value(answers, "targetMetric") !== "not-selected" &&
    value(answers, "targetMetric") !== "" &&
    positiveNumber(answers, "targetImprovement") !== null);

const formatWorkflow = (answers: AssessmentAnswers) =>
  getWorkflowLabel(answers.workflow, answers.workflowOtherDetails);

const workflowRestrictions: Record<string, string> = {
  collections: "customer vulnerability, affordability and contact restrictions",
  payments: "transaction limits, beneficiaries, customer authorisation and payment restrictions",
  "complaints-refunds": "redress eligibility, refund limits and mandatory escalation conditions",
  "lending-credit": "customer eligibility, affordability and approved lending limits",
  "credit-limit-management": "customer eligibility, vulnerability and exposure thresholds",
  onboarding: "identity, eligibility, sanctions and escalation requirements",
  "customer-servicing": "customer vulnerability, disclosure authority and contact preferences",
  "fraud-fincrime": "investigative action limits, escalation and customer-contact restrictions",
  "insurance-claims": "policy coverage, exclusions, evidence requirements and claim thresholds",
  "wealth-operations": "client instructions, suitability boundaries and transaction limits",
  "internal-operations": "applicable business policy, data access and exception conditions",
  "other-unspecified": "the authoritative rules and exception conditions for the stated workflow",
};

const isExecutable = (answers: AssessmentAnswers) =>
  ["human-approval", "connected", "automated", "independent"].includes(value(answers, "executionModel"));

const isCurrentlyLive = (answers: AssessmentAnswers) => value(answers, "stage") === "live";

const rating = (
  key: string,
  title: string,
  status: DimensionStatus,
  label: string,
  explanation: string,
): AssessmentDimension => ({ key, title, status, label, explanation });

export function evaluateAuthorityAssessment(
  answers: AssessmentAnswers,
  organisationName = "Your organisation",
): AuthorityAssessmentResult {
  const workflow = value(answers, "workflow");
  const workflowOtherDetails = value(answers, "workflowOtherDetails");
  const workflowName = formatWorkflow(answers);
  const action = value(answers, "action").trim();
  const executionModel = value(answers, "executionModel");
  const intentToExpand = value(answers, "expandAuthority");
  const accountability = value(answers, "accountabilityStatus");
  const authority = value(answers, "authorityStatus");
  const mandateApprover = value(answers, "mandateApprover");
  const authorityChange = value(answers, "authorityChange");
  const enforcement = value(answers, "enforcesAuthorityBeforeExecution");
  const enforcementCoverage = value(answers, "enforcementCoverage");
  const protection = value(answers, "protectionStatus");
  const evidence = Array.isArray(answers.evidence) ? (answers.evidence as string[]) : [];
  const applicableEvidence = evidence.filter((item) => !["general-logs", "cannot-reconstruct", "unsure", "not-deployed"].includes(item));
  const evidenceComplete = [
    "who-approved",
    "mandate-version",
    "restrictions",
    "information-used",
    "checked-before-execution",
    "decision-reason",
    "action-executed",
  ].every((item) => evidence.includes(item));

  const commercialBenefits = Array.isArray(answers.outcomes)
    ? (answers.outcomes as string[]).filter((item) => item !== "not-established")
    : [];
  const targetMetric = value(answers, "targetMetric") || "not-selected";
  const monthlyVolume = positiveNumber(answers, "monthlyVolume");
  const manualMinutes = positiveNumber(answers, "manualMinutes");
  const targetImprovement = positiveNumber(answers, "targetImprovement");
  const participantEstimatedAnnualBenefitGBP = positiveNumber(answers, "estimatedBenefit");
  const monthlyManualHours = monthlyVolume !== null && manualMinutes !== null
    ? (monthlyVolume * manualMinutes) / 60
    : null;
  const canCalculateTimeReleased =
    targetMetric === "processing-time-reduction" &&
    monthlyManualHours !== null &&
    targetImprovement !== null;
  const potentialMonthlyHoursReleased = canCalculateTimeReleased
    ? monthlyManualHours * (targetImprovement / 100)
    : null;
  const informationNeeded: string[] = [];
  if (targetMetric === "processing-time-reduction") {
    if (monthlyVolume === null) informationNeeded.push("monthly case volume");
    if (manualMinutes === null) informationNeeded.push("manual minutes per case");
    if (targetImprovement === null) informationNeeded.push("a positive time-reduction target");
  } else if (targetMetric === "not-selected" && targetImprovement !== null) {
    informationNeeded.push("the metric measured by the percentage target");
  }
  const commercialModel: AssessmentCommercialModel = {
    metric: formatAssessmentAnswer("targetMetric", targetMetric, "No specific metric selected"),
    monthlyVolume,
    manualMinutesPerCase: manualMinutes,
    monthlyManualHours,
    targetImprovementPercent: targetImprovement,
    potentialMonthlyHoursReleased,
    potentialAnnualHoursReleased: potentialMonthlyHoursReleased === null ? null : potentialMonthlyHoursReleased * 12,
    participantEstimatedAnnualBenefitGBP,
    qualification: canCalculateTimeReleased
      ? "Indicative scenario based only on participant-provided, unverified information. Capacity released is not the same as cash savings."
      : targetMetric === "not-selected" && targetImprovement !== null
        ? "A percentage target was supplied without a defined metric. No time-reduction or capacity calculation has been made."
        : targetMetric === "processing-time-reduction"
          ? `Potential capacity released cannot yet be calculated. Provide ${informationNeeded.join(", ")}.`
          : targetMetric === "not-selected"
            ? "No specific improvement metric was selected, so no operational improvement calculation has been made."
            : "The selected target is not a processing-time reduction. No time-reduction calculation has been made.",
    informationNeeded,
  };
  const commercialOpportunity = commercialBenefits.length
    ? hasMetric(answers)
      ? `Potential outcomes include ${commercialBenefits.map((item) => formatAssessmentAnswer("outcomes", item)).join(", ").toLowerCase()}. The participant has supplied a target or financial estimate; it has not been independently verified.`
      : `Potential outcomes include ${commercialBenefits.map((item) => formatAssessmentAnswer("outcomes", item)).join(", ").toLowerCase()}, but no target metric or financial estimate was supplied.`
    : "No commercial benefit was selected. Clarify the intended outcome and workflow baseline before quantifying an opportunity.";

  let accountabilityDimension: AssessmentDimension;
  if (accountability === "identified" || accountability === "equivalent-identified") {
    accountabilityDimension = rating("accountability", "Senior Manager accountability", "green", "Established", "The participant reports that the relevant accountable Senior Manager or equivalent executive has been identified. This does not verify the arrangement.");
  } else if (["business-owner-only", "technology-team", "committee"].includes(accountability)) {
    accountabilityDimension = rating("accountability", "Senior Manager accountability", "amber", "Partial", "Ownership has been identified or shared, but the accountable institutional arrangement needs clarification.");
  } else if (accountability === "none") {
    accountabilityDimension = rating("accountability", "Senior Manager accountability", "red", "Significant gap", "No accountable owner has been identified for this business activity.");
  } else if (accountability === "not-applicable") {
    accountabilityDimension = rating("accountability", "Senior Manager accountability", "not_applicable", "Not applicable", "SM&CR does not apply to this organisation. Equivalent executive accountability should still be considered where relevant.");
  } else {
    accountabilityDimension = rating("accountability", "Senior Manager accountability", "grey", "Unknown", "The accountability arrangement could not be established from the information supplied.");
  }

  let authorityDimension: AssessmentDimension;
  if (authority === "approved" && authorityChange === "versioned" && ["accountable-senior-manager", "business-owner", "designated-approver", "shared-approval"].includes(mandateApprover)) {
    authorityDimension = rating("authority", "Delegated business authority", "green", "Established", "The participant reports approved agent-specific limits and a version-controlled change process.");
  } else if (["system-access-only", "none"].includes(authority)) {
    authorityDimension = rating("authority", "Delegated business authority", "red", "Significant gap", "System access or implied permissions do not by themselves define the business authority delegated to an agent.");
  } else if (["approved", "policy-only", "drafted"].includes(authority) || ["approved-not-versioned", "configuration-only"].includes(authorityChange) || ["technology-team", "committee", "no-approver"].includes(mandateApprover)) {
    authorityDimension = rating("authority", "Delegated business authority", "amber", "Partial", "Some authority arrangements exist, but formal approval, agent-specific definition or change control may be incomplete.");
  } else {
    authorityDimension = rating("authority", "Delegated business authority", "grey", "Unknown", "The agent's authority or its approval process is not yet clear.");
  }

  const hasDeterministicControl = includes(answers, "controls", "deterministic");
  let runtimeDimension: AssessmentDimension;
  if (hasDeterministicControl && enforcement === "yes" && enforcementCoverage === "all") {
    runtimeDimension = rating("runtime", "Runtime enforcement", "green", "Established", "The participant reports deterministic pre-execution authority checks across all relevant execution routes.");
  } else if (executionModel === "recommendations" || executionModel === "human-approval") {
    runtimeDimension = rating("runtime", "Runtime enforcement", includes(answers, "controls", "human-approval") || executionModel === "human-approval" ? "amber" : "grey", includes(answers, "controls", "human-approval") || executionModel === "human-approval" ? "Human approval in place" : "Not yet executing", "Human review or recommendation-only operation can constrain current actions. Expanding autonomy may require additional pre-execution controls.");
  } else if (enforcement === "no" && isExecutable(answers)) {
    runtimeDimension = rating("runtime", "Runtime enforcement", "red", "Significant gap", "The agent can execute or is intended to execute actions, but approved business authority is not reported as enforced before execution.");
  } else if (enforcement === "partial" || enforcementCoverage === "partial" || hasDeterministicControl) {
    runtimeDimension = rating("runtime", "Runtime enforcement", "amber", "Partial", "Some pre-execution controls are reported, but their coverage or relationship to approved business authority is incomplete.");
  } else {
    runtimeDimension = rating("runtime", "Runtime enforcement", "grey", "Unknown", "The mechanism or coverage for enforcing business authority before execution is unclear.");
  }

  let protectionDimension: AssessmentDimension;
  if (protection === "authoritative") {
    protectionDimension = rating("protection", "Business and customer protection", "green", "Established", "The participant reports relevant restrictions are checked against authoritative information before execution.");
  } else if (protection === "not-applicable") {
    protectionDimension = rating("protection", "Business and customer protection", "not_applicable", "Not applicable", "The participant reports these restrictions do not apply to the selected workflow.");
  } else if (protection === "manual" || protection === "partial") {
    protectionDimension = rating("protection", "Business and customer protection", "amber", "Partial", "Some restrictions are checked, but the participant reports manual or partial checks.");
  } else if (protection === "retrospective" || protection === "none") {
    protectionDimension = rating("protection", "Business and customer protection", isExecutable(answers) ? "red" : "amber", isExecutable(answers) ? "Significant gap" : "Not yet established", "Material business or customer restrictions are not reported as consistently checked before executable actions.");
  } else {
    protectionDimension = rating("protection", "Business and customer protection", "grey", "Unknown", "The relevant restrictions or their checking process need clarification.");
  }

  let evidenceDimension: AssessmentDimension;
  if (evidenceComplete) {
    evidenceDimension = rating("evidence", "Evidence and accountability readiness", "green", "Established", "The participant reports being able to reconstruct authority, relevant context, the control decision and the action taken.");
  } else if (evidence.includes("not-deployed") || evidence.includes("unsure")) {
    evidenceDimension = rating("evidence", "Evidence and accountability readiness", "grey", "Unknown or untested", "Evidence availability has not yet been established or the agent has not been deployed or tested.");
  } else if (evidence.includes("cannot-reconstruct") && isExecutable(answers)) {
    evidenceDimension = rating("evidence", "Evidence and accountability readiness", "red", "Significant gap", "The participant reports that an existing executable action cannot currently be reconstructed.");
  } else {
    evidenceDimension = rating("evidence", "Evidence and accountability readiness", applicableEvidence.length > 0 || evidence.includes("general-logs") ? "amber" : "grey", applicableEvidence.length > 0 || evidence.includes("general-logs") ? "Partial" : "Unknown", "Some activity or decision information may exist, but it may not show the mandate and why the action was permitted, blocked or escalated.");
  }

  const hasOpportunity = commercialBenefits.length > 0 && Boolean(action);
  const dimensionsBeforeAutonomy = [accountabilityDimension, authorityDimension, runtimeDimension, protectionDimension, evidenceDimension];
  let autonomyDimension: AssessmentDimension;
  if (hasOpportunity && intentToExpand === "yes" && dimensionsBeforeAutonomy.every((dimension) => dimension.status === "green" || dimension.status === "not_applicable")) {
    autonomyDimension = rating("autonomy", "Autonomy expansion readiness", "green", "Reported readiness", "The reported opportunity has an identified owner, approved authority, relevant controls and evidence. This is not permission to deploy.");
  } else if (hasOpportunity && ["red", "amber"].some((status) => dimensionsBeforeAutonomy.some((dimension) => dimension.status === status))) {
    autonomyDimension = rating("autonomy", "Autonomy expansion readiness", "amber", "Dependencies remain", "An opportunity exists, but one or more authority, enforcement, protection or evidence dependencies remain unresolved.");
  } else if (!hasOpportunity || intentToExpand !== "yes") {
    autonomyDimension = rating("autonomy", "Autonomy expansion readiness", "grey", "Not yet established", "No specific expansion objective and commercial opportunity were both established in the responses.");
  } else {
    autonomyDimension = rating("autonomy", "Autonomy expansion readiness", "grey", "Needs clarification", "There is not enough information to assess readiness for greater autonomy.");
  }

  const dimensions = [
    rating("commercial", "Commercial opportunity", "grey", commercialBenefits.length ? (hasMetric(answers) ? "Identified and measurable" : "Identified") : "Not established", commercialOpportunity),
    accountabilityDimension,
    authorityDimension,
    runtimeDimension,
    protectionDimension,
    evidenceDimension,
    autonomyDimension,
  ];
  if (commercialBenefits.length) {
    dimensions[0].status = hasMetric(answers) ? "green" : "amber";
  }

  const accountabilityTitle = getAccountabilityTitle(value(answers, "regulatoryStatus"));
  accountabilityDimension.title = accountabilityTitle;
  if (accountability === "identified" || accountability === "equivalent-identified") {
    const accountableRole = value(answers, "regulatoryStatus") === "regulated-uk"
      ? formatAssessmentAnswer("accountableFunction", answers.accountableFunction, "the relevant Senior Manager")
      : "the relevant accountable executive";
    accountabilityDimension.explanation = `For ${workflowName}, the participant reports ${accountableRole} as the accountable owner. This is self-reported and does not verify the organisation's allocation of responsibility.`;
  } else if (accountability === "business-owner-only") {
    accountabilityDimension.explanation = `For ${workflowName}, a business owner is reported, but the organisation's accountable executive or Senior Manager arrangement is not clear from the responses.`;
  } else if (accountability === "technology-team") {
    accountabilityDimension.explanation = `For ${workflowName}, responsibility is reported as sitting with the AI or technology team. Confirm the accountable business executive for the activity and its outcomes.`;
  } else if (accountability === "committee") {
    accountabilityDimension.explanation = `For ${workflowName}, responsibility is reported as shared across a committee. Clarify which executive remains accountable for decisions and outcomes.`;
  } else if (accountability === "none") {
    accountabilityDimension.explanation = `The participant reports no accountable owner for the ${workflowName} activity. Identify the relevant Senior Manager under SM&CR, or the equivalent accountable executive where SM&CR does not apply.`;
  } else if (accountability === "not-applicable") {
    accountabilityDimension.explanation = `The participant reports that SM&CR does not apply to this organisation and has not established equivalent executive accountability for ${workflowName}.`;
  } else {
    accountabilityDimension.explanation = `The accountable Senior Manager or equivalent executive for ${workflowName} could not be established from the information supplied.`;
  }

  const authorityLabel = formatAssessmentAnswer("authorityStatus", authority);
  const approverLabel = formatAssessmentAnswer("mandateApprover", mandateApprover);
  const changeLabel = formatAssessmentAnswer("authorityChange", authorityChange);
  if (authorityDimension.status === "green") {
    authorityDimension.explanation = `For ${workflowName}, the participant reports an ${authorityLabel.toLowerCase()}, approved by ${approverLabel.toLowerCase()}, with changes ${changeLabel.toLowerCase()}. This has not been independently verified.`;
  } else if (authorityDimension.status === "red") {
    authorityDimension.explanation = `For ${workflowName}, the participant reports ${authorityLabel.toLowerCase()}. System access does not by itself define permitted business actions, operating limits or who is accountable for them.`;
  } else if (authorityDimension.status === "amber") {
    authorityDimension.explanation = `For ${workflowName}, the participant reports ${authorityLabel.toLowerCase()}; approval is attributed to ${approverLabel.toLowerCase()}, and changes are ${changeLabel.toLowerCase()}. Formal agent-specific limits or change control may need clarification.`;
  } else {
    authorityDimension.explanation = `The agent-specific authority, approver and change process for ${workflowName} were not established from the responses.`;
  }

  const executionLabel = formatAssessmentAnswer("executionModel", executionModel);
  const enforcementLabel = formatAssessmentAnswer("enforcesAuthorityBeforeExecution", enforcement);
  const coverageLabel = formatAssessmentAnswer("enforcementCoverage", enforcementCoverage);
  if (executionModel === "recommendations") {
    runtimeDimension.explanation = `The agent is reported as recommendation-only for ${workflowName}; a person carries out the action. This describes the current model, not a control gap. If the organisation intends to extend autonomy, validate which authority checks must happen before execution.`;
  } else if (executionModel === "human-approval") {
    runtimeDimension.explanation = `The agent prepares ${workflowName} actions for human approval. This is a current control. Additional pre-execution enforcement is relevant only if the organisation intends to allow actions without that approval.`;
  } else {
    runtimeDimension.explanation = `For ${workflowName}, the participant reports an agent that ${executionLabel.toLowerCase()}; approved authority is ${enforcementLabel.toLowerCase()} and coverage is ${coverageLabel.toLowerCase()}. This describes reported arrangements and is not a control test.`;
  }

  const restrictions = workflowRestrictions[workflow] ?? workflowRestrictions["other-unspecified"];
  if (protection === "authoritative") {
    protectionDimension.explanation = `For ${workflowName}, the participant reports that ${restrictions} are checked against authoritative information before execution. The check has not been independently tested.`;
  } else if (protection === "manual" || protection === "partial") {
    protectionDimension.explanation = `For ${workflowName}, the participant reports that ${restrictions} are checked manually or only in part. Confirm which cases and execution routes are covered.`;
  } else if (protection === "retrospective" || protection === "none") {
    protectionDimension.explanation = `The participant reports that ${restrictions} are not consistently checked before an executable ${workflowName} action.`;
  } else if (protection === "not-applicable") {
    protectionDimension.explanation = `The participant reports that the selected ${workflowName} action is not subject to the restrictions covered by this question. Confirm this against the organisation's actual policies.`;
  } else {
    protectionDimension.explanation = `The responses do not establish how ${restrictions} are checked for ${workflowName}.`;
  }

  const evidenceLabel = formatAssessmentAnswer("evidence", evidence);
  if (evidenceComplete) {
    evidenceDimension.explanation = `For ${workflowName}, the participant reports evidence covering ${evidenceLabel.toLowerCase()}. This describes reported capability and does not verify that records are complete or tamper-evident.`;
  } else if (evidence.includes("not-deployed")) {
    evidenceDimension.explanation = `The ${workflowName} agent has not yet been deployed or tested, so evidence of its authority checks and outcomes is not yet available.`;
  } else if (evidence.includes("cannot-reconstruct")) {
    evidenceDimension.explanation = `The participant reports that an existing ${workflowName} action cannot currently be reconstructed. Identify the mandate, checks and outcome records required for review.`;
  } else {
    evidenceDimension.explanation = evidence.length
      ? `For ${workflowName}, the participant reports ${evidenceLabel.toLowerCase()}. Confirm whether the records also show which authority applied and why the action was permitted, blocked or escalated.`
      : `The evidence needed to reconstruct a ${workflowName} action was not established from the responses.`;
  }

  if (intentToExpand === "no") {
    autonomyDimension.explanation = `The organisation reports no current plan to extend authority for ${workflowName}. The findings describe the current arrangement and do not treat future autonomy as an objective.`;
  } else if (intentToExpand !== "yes") {
    autonomyDimension.explanation = `The organisation's intention to extend authority for ${workflowName} has not yet been determined. Clarify the objective before assessing expansion readiness.`;
  } else {
    const unresolved = dimensionsBeforeAutonomy
      .filter((dimension) => ["red", "amber", "grey"].includes(dimension.status))
      .map((dimension) => dimension.title.toLowerCase());
    autonomyDimension.explanation = unresolved.length
      ? `The organisation intends to extend authority for ${workflowName}. Reported dependencies remain in ${unresolved.slice(0, 3).join(", ")}; validate these arrangements before deciding whether to expand autonomy.`
      : `The participant reports established accountability, authority, controls and evidence for ${workflowName}. Validate these arrangements against the live workflow before deciding whether to expand autonomy.`;
  }

  const executableOpportunity = Boolean(action) && (isExecutable(answers) || intentToExpand === "yes");
  const gates = {
    targetOrganisation:
      ["regulated-uk", "regulated-outside-uk", "service-provider"].includes(value(answers, "regulatoryStatus")),
    definedUseCase: Boolean(workflow && (workflow !== "other-unspecified" || workflowOtherDetails) && action),
    executionOpportunity: executableOpportunity,
    authorityRelevance: authorityDimension.status !== "green" || intentToExpand === "yes",
    productFit:
      (PRODUCT_FIT_REGISTRY.validatedWorkflows as readonly string[]).includes(workflow) &&
      (PRODUCT_FIT_REGISTRY.supportedInterfaces as readonly string[]).includes(value(answers, "executionInterface")),
  };

  const timingScore = ["live", "pilot", "within-six-months"].includes(value(answers, "stage"))
    ? 2
    : value(answers, "stage") === "six-to-twelve-months"
      ? 1
      : 0;
  const businessValueScore = commercialBenefits.length === 0 ? 0 : hasMetric(answers) ? 2 : 1;
  const technicalScore = Boolean(action) && value(answers, "executionInterface") && value(answers, "executionInterface") !== "unknown"
    ? 2
    : action && value(answers, "executionModel") !== "unknown"
      ? 1
      : 0;
  const sponsorship = value(answers, "sponsorship");
  const sponsorshipScore = ["senior-manager", "business-owner-route"].includes(sponsorship)
    ? 2
    : ["ai-champion", "risk-compliance-champion"].includes(sponsorship)
      ? 1
      : 0;
  const timeframe = value(answers, "decisionTimeframe");
  const funding = value(answers, "fundingStatus");
  const hasFundingRoute = ["budget-allocated", "funding-route"].includes(funding);
  const nearTermDecision = ["within-30-days", "within-90-days", "within-six-months"].includes(timeframe);
  const fundingAndDecisionScore = hasFundingRoute && nearTermDecision ? 2 : hasFundingRoute || nearTermDecision ? 1 : 0;
  const qualificationFactors = {
    timing: timingScore,
    businessValue: businessValueScore,
    technicalOpportunity: technicalScore,
    sponsorship: sponsorshipScore,
    fundingAndDecision: fundingAndDecisionScore,
  };
  const qualificationScore = Object.values(qualificationFactors).reduce((sum, score) => sum + score, 0);

  const organisationType = value(answers, "organisationType");
  const partnership = ["technology-provider", "consultancy"].includes(organisationType);
  const outOfScope = !gates.targetOrganisation || !gates.definedUseCase || (!gates.executionOpportunity && !commercialBenefits.length);
  let leadClassification: AuthorityAssessmentResult["leadClassification"];
  let leadClassificationLabel: string;
  let classificationRationale: string;
  if (partnership) {
    leadClassification = "partnership_review";
    leadClassificationLabel = "Strategic partnership review";
    classificationRationale = "The organisation appears to be seeking a technology or delivery partnership, so it should be routed separately from the end-customer pipeline.";
  } else if (!gates.productFit && gates.targetOrganisation && gates.definedUseCase) {
    leadClassification = "manual_product_fit_review";
    leadClassificationLabel = "Manual product-fit review";
    classificationRationale = "The workflow or execution interface is not yet confirmed in BuildMoat's configurable product-fit register.";
  } else if (outOfScope) {
    leadClassification = "out_of_scope";
    leadClassificationLabel = "Out of scope or not yet defined";
    classificationRationale = "The responses do not yet establish a relevant target organisation, specific workflow or commercial execution opportunity.";
  } else if (Object.values(gates).every(Boolean) && qualificationScore >= 8 && technicalScore === 2 && sponsorshipScore === 2) {
    leadClassification = "sandbox_candidate";
    leadClassificationLabel = "A · Sandbox candidate";
    classificationRationale = "The target organisation, defined workflow, execution route, authority relevance and current product fit are reported, with a near-term, sponsored opportunity.";
  } else if (gates.targetOrganisation && gates.definedUseCase && gates.executionOpportunity && gates.authorityRelevance && qualificationScore >= 4) {
    leadClassification = "development_opportunity";
    leadClassificationLabel = "B · Development opportunity";
    classificationRationale = "A relevant workflow exists, but one or more sponsorship, technical, funding, authority or product-fit dependencies need further work.";
  } else {
    leadClassification = "early_stage";
    leadClassificationLabel = "C · Early-stage prospect";
    classificationRationale = "The opportunity is still being explored or lacks a defined near-term implementation route.";
  }

  const hasValueOpportunity = commercialBenefits.length > 0 && Boolean(action);
  let pilotReadiness: AuthorityAssessmentResult["pilotReadiness"];
  let pilotReadinessLabel: string;
  if (hasValueOpportunity && sponsorshipScore > 0 && technicalScore > 0 && gates.productFit) {
    pilotReadiness = "ready_for_sandbox_scoping";
    pilotReadinessLabel = "Ready for sandbox scoping";
  } else if (hasValueOpportunity && ["red", "amber", "grey"].includes(accountabilityDimension.status) && ["red", "amber", "grey"].includes(authorityDimension.status)) {
    pilotReadiness = "authority_design_required";
    pilotReadinessLabel = "Authority design required";
  } else if (hasValueOpportunity && technicalScore === 0) {
    pilotReadiness = "technical_validation_required";
    pilotReadinessLabel = "Technical validation required";
  } else {
    pilotReadiness = "not_ready";
    pilotReadinessLabel = "Not ready";
  }

  const urgentReview =
    isCurrentlyLive(answers) &&
    Boolean(action) &&
    (runtimeDimension.status === "red" || protectionDimension.status === "red");

  const liveExecutable = isCurrentlyLive(answers) && ["connected", "automated", "independent"].includes(executionModel);
  const enforcementGaps = [
    runtimeDimension.status === "red" ? "pre-execution enforcement of approved authority" : "",
    protectionDimension.status === "red" ? `pre-execution checks for ${restrictions}` : "",
  ].filter(Boolean);

  let primaryFinding: string;
  if (liveExecutable && enforcementGaps.length) {
    primaryFinding = `For the live ${workflowName} workflow, the participant reports unresolved ${enforcementGaps.join(" and ")}. Validate these controls before further autonomous execution.`;
  } else if (
    intentToExpand === "yes" &&
    ["recommendations", "human-approval"].includes(executionModel) &&
    (accountabilityDimension.status !== "green" || authorityDimension.status !== "green")
  ) {
    primaryFinding = `The current ${executionLabel.toLowerCase()} model constrains ${workflowName} actions. Before extending authority beyond recommendations or human approval, clarify ${accountabilityDimension.status === "green" ? "" : "the accountable executive and "}${authorityDimension.status === "green" ? "" : "the agent-specific mandate, permitted actions and approval route"}.`;
  } else if (
    intentToExpand === "yes" &&
    ["red", "amber"].some((status) =>
      [accountabilityDimension, authorityDimension, runtimeDimension, protectionDimension, evidenceDimension]
        .some((dimension) => dimension.status === status),
    )
  ) {
    const unresolved = [accountabilityDimension, authorityDimension, runtimeDimension, protectionDimension, evidenceDimension]
      .filter((dimension) => ["red", "amber"].includes(dimension.status))
      .map((dimension) => dimension.title.toLowerCase());
    primaryFinding = `For the proposed expansion of ${workflowName}, the most significant reported dependencies are ${unresolved.slice(0, 2).join(" and ")}. Resolve and validate these before deciding whether to extend the agent's authority.`;
  } else if (
    !["recommendations", "human-approval"].includes(executionModel) &&
    ["red", "amber"].some((status) => [accountabilityDimension, authorityDimension].some((dimension) => dimension.status === status))
  ) {
    primaryFinding = `For ${workflowName}, ${authorityDimension.explanation} Confirm the accountable owner and approved business limits before changing what the agent can execute.`;
  } else if (evidenceDimension.status === "red" || (evidenceDimension.status === "amber" && intentToExpand === "yes")) {
    primaryFinding = `The responses indicate that evidence for ${workflowName} may not show the mandate, checks and outcome behind an agent action. Define which records are needed to explain permitted, blocked and escalated actions.`;
  } else if (executionModel === "recommendations" && intentToExpand !== "yes") {
    primaryFinding = `The current ${workflowName} model is recommendation-only, with a person carrying out actions. No intention to extend autonomy was reported, so this assessment does not identify an execution-control gap.`;
  } else if (hasValueOpportunity) {
    primaryFinding = `The responses indicate a potential commercial opportunity for ${workflowName}. Validate the reported arrangements against the actual workflow before deciding whether to expand the agent's authority.`;
  } else {
    primaryFinding = `A specific commercial opportunity for ${workflowName} has not yet been established. Clarify the intended business outcome and baseline before assessing greater autonomy.`;
  }

  const nextStep: AssessmentNextStep = leadClassification === "partnership_review"
    ? {
        title: "Discuss a potential partnership",
        description: "Clarify the proposed partnership or integration route and the responsibilities each organisation would hold.",
        ctaLabel: "Discuss a potential partnership",
        href: "/contact?intent=partnership",
      }
    : pilotReadiness === "ready_for_sandbox_scoping"
      ? {
          title: "Scope a controlled sandbox",
          description: `Define a controlled ${workflowName} scenario, authorised actions and test boundaries before any wider deployment decision.`,
          ctaLabel: "Book a Sandbox Scoping Session",
          href: "/contact?intent=sandbox-scoping",
        }
      : pilotReadiness === "authority_design_required"
        ? {
            title: "Clarify authority and accountability",
            description: `Establish the accountable owner and the agent's approved business authority for ${workflowName}.`,
            ctaLabel: "Book an AI Authority Readiness Review",
            href: "/contact?intent=authority-readiness-review",
          }
        : pilotReadiness === "technical_validation_required" || leadClassification === "manual_product_fit_review"
          ? {
              title: "Validate technical feasibility",
              description: `Map the execution interface and relevant ${workflowName} action routes before assessing enforcement feasibility.`,
              ctaLabel: "Request Technical Discovery",
              href: "/contact?intent=technical-discovery",
            }
          : {
              title: "Build the evidence base",
              description: "Use BuildMoat's practical resources to clarify the workflow, business outcome and accountability questions before progressing.",
              ctaLabel: "Explore Assessment Guidance",
              href: "/resources",
            };
  const recommendedNextAction = nextStep.description;

  const recommendedActions: string[] = [];
  if (["red", "amber", "grey", "not_applicable"].includes(accountabilityDimension.status)) {
    recommendedActions.push(`Identify the accountable ${value(answers, "regulatoryStatus") === "regulated-uk" ? "Senior Manager" : "executive owner"} for ${workflowName}.`);
  }
  if (authorityDimension.status !== "green") {
    recommendedActions.push("Define the agent's permitted business actions, operating limits and approval route.");
  }
  if (protectionDimension.status === "red" || protectionDimension.status === "amber" || (protectionDimension.status === "grey" && intentToExpand === "yes")) {
    recommendedActions.push(`Set out the applicable ${restrictions} and how exceptions are escalated.`);
  }
  if (
    runtimeDimension.status === "red" ||
    runtimeDimension.status === "amber" ||
    (intentToExpand === "yes" && ["recommendations", "human-approval"].includes(executionModel))
  ) {
    recommendedActions.push("Test that approved authority is checked before each relevant execution route.");
  }
  if (evidenceDimension.status === "red" || evidenceDimension.status === "amber" || (evidenceDimension.status === "grey" && intentToExpand === "yes")) {
    recommendedActions.push("Define evidence for the mandate, checks, decision, human intervention and final action.");
  }
  if (informationNeeded.length || !commercialBenefits.length || (commercialBenefits.length && !hasMetric(answers))) {
    recommendedActions.push(
      informationNeeded.length
        ? `Validate the workflow baseline; provide ${informationNeeded.join(", ")} to quantify the selected target.`
        : "Validate the intended commercial outcome against a current workflow baseline.",
    );
  }
  if (!recommendedActions.length) {
    recommendedActions.push(`Validate the reported ${workflowName} arrangements against the live workflow before changing authority.`);
  }
  const prioritisedActions = recommendedActions.slice(0, 5);

  const supportCapabilities = gates.productFit
    ? [
        { name: "Behavioural Envelope", role: "Define, approve and version permitted business actions and limits." },
        { name: "Runtime Gateway", role: "Check proposed actions against approved authority before execution." },
        { name: "Evidence Ledger", role: "Record authority references, control decisions and outcomes for review." },
      ]
    : [];
  const buildMoatSupport = gates.productFit
    ? {
        status: "product_fit_established" as const,
        summary: "The stated workflow and execution interface are represented in BuildMoat's current product-fit register. BuildMoat can support authority definition, runtime checks and evidence; it does not replace institutional policy ownership or accountable decision-making.",
        capabilities: supportCapabilities,
      }
    : {
        status: "technical_discovery_required" as const,
        summary: "Product fit is not confirmed for the stated workflow or execution interface. Further technical discovery is required before recommending a BuildMoat capability.",
        capabilities: [] as { name: string; role: string }[],
      };

  const unresolvedDimensions = [accountabilityDimension, authorityDimension, runtimeDimension, protectionDimension, evidenceDimension]
    .filter((dimension) => ["red", "amber"].includes(dimension.status));
  const executiveHeadline = !commercialBenefits.length
    ? "Commercial opportunity requires clarification."
    : liveExecutable && enforcementGaps.length
      ? "Commercial opportunity identified. Execution controls need validation."
      : unresolvedDimensions.length
        ? "Commercial opportunity identified. Autonomy remains constrained."
        : "Reported control foundations are established. Further validation is recommended.";
  const outcomeLabels = commercialBenefits.map((item) => formatAssessmentAnswer("outcomes", item).toLowerCase());
  const outcomeText = outcomeLabels.length ? outcomeLabels.join(", ") : "no commercial outcome yet";
  const constraintText = unresolvedDimensions.length
    ? `The most significant reported dependencies are ${unresolvedDimensions.slice(0, 2).map((dimension) => dimension.title.toLowerCase()).join(" and ")}.`
    : "No significant authority or control dependency was identified in the supplied responses.";
  const executiveSummary = `${organisationName} is assessing whether an agent can ${action || "perform the proposed business action"} in ${workflowName}, with intended outcomes of ${outcomeText}. The current model is ${executionLabel.toLowerCase()}. ${constraintText} The reported next step is ${nextStep.title.toLowerCase()}; validate the information against the organisation's actual workflow before making a deployment decision.`;

  return {
    rulesVersion: AUTHORITY_ASSESSMENT_RULES_VERSION,
    dimensions,
    executiveHeadline,
    executiveSummary,
    commercialModel,
    primaryFinding,
    recommendedNextAction,
    recommendedActions: prioritisedActions,
    buildMoatSupport,
    nextStep,
    leadClassification,
    leadClassificationLabel,
    classificationRationale,
    qualificationScore,
    qualificationFactors,
    gates,
    pilotReadiness,
    pilotReadinessLabel,
    urgentReview,
    commercialOpportunity,
  };
}
