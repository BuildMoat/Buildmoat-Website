export const AUTHORITY_ASSESSMENT_RULES_VERSION = "2026-12-21.3";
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

export interface AuthorityAssessmentResult {
  rulesVersion: string;
  dimensions: AssessmentDimension[];
  primaryFinding: string;
  recommendedNextAction: string;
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

const hasMetric = (answers: AssessmentAnswers) =>
  ["monthlyVolume", "manualMinutes", "targetImprovement", "estimatedBenefit"].some((key) => {
    const raw = answers[key];
    if (typeof raw !== "string" || !raw.trim()) return false;
    const number = Number(raw);
    return Number.isFinite(number) && number > 0;
  });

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

export function evaluateAuthorityAssessment(answers: AssessmentAnswers): AuthorityAssessmentResult {
  const workflow = value(answers, "workflow");
  const workflowOtherDetails = value(answers, "workflowOtherDetails");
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
  const commercialOpportunity = commercialBenefits.length
    ? hasMetric(answers)
      ? "A business benefit and participant-provided estimate or target have been identified."
      : "A potential business benefit has been identified, but it has not been quantified."
    : "The commercial benefit has not yet been established.";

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

  let primaryFinding: string;
  if (runtimeDimension.status === "red") {
    primaryFinding = "The reported execution model may not check the agent's approved business authority before actions are carried out. Confirm how limits are enforced across the relevant execution routes.";
  } else if (protectionDimension.status === "red") {
    primaryFinding = "Material customer or business restrictions may not be checked before an executable action. Confirm which authoritative information and rules must be applied.";
  } else if (accountabilityDimension.status === "red" || authorityDimension.status === "red" || authorityDimension.status === "amber") {
    primaryFinding = "The workflow opportunity is clearer than the current accountabilities or agent-specific authority. Establish the accountable owner, permitted actions and approved operating limits before extending autonomy.";
  } else if (evidenceDimension.status === "red" || evidenceDimension.status === "amber") {
    primaryFinding = "The organisation may not be able to reconstruct the authority and control decisions behind an agent action. Identify which mandate, context, checks and outcomes need to be recorded.";
  } else if (hasValueOpportunity) {
    primaryFinding = "The responses indicate a business opportunity and established control foundations. Validate the reported arrangements against the actual workflow before deciding whether to expand the agent's authority.";
  } else {
    primaryFinding = "A specific commercial opportunity has not yet been established. Clarify the business action and desired outcome before assessing greater autonomy.";
  }

  let recommendedNextAction: string;
  if (leadClassification === "partnership_review") {
    recommendedNextAction = "Discuss the proposed partnership or integration route with BuildMoat.";
  } else if (leadClassification === "manual_product_fit_review") {
    recommendedNextAction = "Validate the workflow and execution interface with BuildMoat before making a product recommendation.";
  } else if (pilotReadiness === "ready_for_sandbox_scoping") {
    recommendedNextAction = "Scope a controlled sandbox scenario around the selected workflow, authorised actions and test boundaries.";
  } else if (pilotReadiness === "authority_design_required") {
    recommendedNextAction = "Clarify accountable ownership and the agent's approved business authority before progressing to controlled enforcement testing.";
  } else if (pilotReadiness === "technical_validation_required") {
    recommendedNextAction = "Map the execution interface and relevant action routes before assessing enforcement feasibility.";
  } else if (leadClassification === "early_stage" || leadClassification === "out_of_scope") {
    recommendedNextAction = "Refine the business use case and implementation objective. Reassess when the workflow and intended action are clearer.";
  } else {
    recommendedNextAction = "Review the reported control dependencies and identify the institutional approvals needed for the next step.";
  }

  return {
    rulesVersion: AUTHORITY_ASSESSMENT_RULES_VERSION,
    dimensions,
    primaryFinding,
    recommendedNextAction,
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
