import type { AuthorityAssessmentResult } from "@shared/authorityValueAssessment";

export interface AuthorityAssessmentContact {
  firstName: string;
  lastName: string;
  email: string;
  organisationName: string;
}

export interface AuthorityAssessmentRecordForReport {
  answers: Record<string, unknown>;
  contact: AuthorityAssessmentContact;
  result: AuthorityAssessmentResult;
}

const escapeHtml = (value: unknown) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const arrayText = (value: unknown) =>
  Array.isArray(value) ? value.map((item) => String(item)).join(", ") : String(value ?? "");
const outcomeLabels: Record<string, string> = {
  "reduced-manual": "Reduce manual handling",
  "lower-costs": "Lower operating costs",
  "faster-outcomes": "Improve speed of outcomes",
  "more-capacity": "Increase operational capacity",
  "customer-experience": "Improve customer experience",
  "fewer-errors": "Reduce errors",
  "faster-deployment": "Accelerate AI deployment",
  "increased-revenue": "Increase revenue",
  "new-products": "Enable new products or services",
  "better-oversight": "Improve oversight",
  "not-established": "Commercial benefit not yet established",
};
const readableOutcomes = (value: unknown) =>
  Array.isArray(value) ? value.map((item) => outcomeLabels[String(item)] ?? String(item)).join(", ") : "";
const workflowLabel = (value: unknown) => {
  const labels: Record<string, string> = {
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
    "other-unspecified": "Other",
  };
  return labels[String(value ?? "")] ?? "Not specified";
};

export function createAuthorityAssessmentReport(record: AuthorityAssessmentRecordForReport) {
  const { answers, contact, result } = record;
  const dimensionRows = result.dimensions.map((dimension) => `
    <tr>
      <td style="padding:12px 10px;border-bottom:1px solid #e4e8e1;font-weight:600;color:#202622;">${escapeHtml(dimension.title)}</td>
      <td style="padding:12px 10px;border-bottom:1px solid #e4e8e1;color:#4c564d;">${escapeHtml(dimension.label)}</td>
      <td style="padding:12px 10px;border-bottom:1px solid #e4e8e1;color:#4c564d;">${escapeHtml(dimension.explanation)}</td>
    </tr>`).join("");
  const workflow = escapeHtml(workflowLabel(answers.workflow));
  const action = escapeHtml(answers.action);
  const outcomes = escapeHtml(readableOutcomes(answers.outcomes));
  const participantEstimates = [
    answers.monthlyVolume ? `Monthly workflow volume: ${String(answers.monthlyVolume)}` : "",
    answers.manualMinutes ? `Current manual time per case: ${String(answers.manualMinutes)} minutes` : "",
    answers.targetImprovement ? `Participant-stated target improvement: ${String(answers.targetImprovement)}%` : "",
    answers.estimatedBenefit ? `Participant-provided estimated business benefit: ${String(answers.estimatedBenefit)}` : "",
  ].filter(Boolean);
  const givenName = escapeHtml(contact.firstName);
  const organisation = escapeHtml(contact.organisationName);
  const subject = "Your BuildMoat AI Authority & Value Assessment";
  const limitation = "This assessment provides indicative findings based on the information supplied by the participant. It is not a regulatory compliance determination, independent assurance opinion or authorisation to deploy an AI system. Detailed findings should be validated against the organisation's actual controls, policies and operating environment.";

  const text = [
    `Hello ${contact.firstName},`,
    "",
    "Your BuildMoat AI Authority & Value Assessment is ready.",
    `Organisation: ${contact.organisationName}`,
    `Workflow: ${workflowLabel(answers.workflow)}`,
    `Proposed action: ${String(answers.action ?? "Not specified")}`,
    `Commercial opportunity: ${result.commercialOpportunity}`,
    `Outcomes selected: ${readableOutcomes(answers.outcomes) || "Not supplied"}`,
    ...participantEstimates,
    "",
    ...result.dimensions.map((dimension) => `${dimension.title}: ${dimension.label}. ${dimension.explanation}`),
    "",
    `Primary finding: ${result.primaryFinding}`,
    `Recommended next step: ${result.recommendedNextAction}`,
    "",
    "Institutional accountability and delegated authority:",
    `Accountable ownership: ${String(answers.accountabilityStatus ?? "Not supplied")}`,
    `Delegated authority: ${String(answers.authorityStatus ?? "Not supplied")}`,
    `Mandate approver: ${String(answers.mandateApprover ?? "Not supplied")}`,
    `Authority change process: ${String(answers.authorityChange ?? "Not supplied")}`,
    `Pre-execution enforcement: ${String(answers.enforcesAuthorityBeforeExecution ?? "Not supplied")}`,
    `Evidence reported: ${arrayText(answers.evidence) || "Not supplied"}`,
    "",
    limitation,
    "",
    "BuildMoat | Delegate authority. Unlock value. Retain accountability.",
  ].join("\n");

  const html = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#f3f4ef;font-family:Arial,sans-serif;color:#202622;">
  <div style="max-width:760px;margin:32px auto;padding:0 16px;">
    <div style="background:#202622;color:#f3f4ef;padding:32px;">
      <p style="margin:0 0 10px;color:#c4e66c;font-size:11px;letter-spacing:.16em;text-transform:uppercase;">BuildMoat AI Authority &amp; Value Assessment</p>
      <h1 style="margin:0;font-size:30px;line-height:1.15;">Your findings are ready, ${givenName}.</h1>
      <p style="margin:14px 0 0;color:#ffffffb8;">${organisation} · ${workflow}</p>
    </div>
    <div style="background:#fff;padding:28px 32px;">
      <h2 style="margin:0 0 8px;font-size:20px;">Commercial opportunity</h2>
      <p style="margin:0 0 26px;line-height:1.65;color:#4c564d;">${escapeHtml(result.commercialOpportunity)}</p>
      <h2 style="margin:0 0 10px;font-size:20px;">Your assessment findings</h2>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead><tr style="text-align:left;background:#f3f4ef;"><th style="padding:10px;">Dimension</th><th style="padding:10px;">Finding</th><th style="padding:10px;">What this means</th></tr></thead>
          <tbody>${dimensionRows}</tbody>
        </table>
      </div>
      <h2 style="margin:28px 0 8px;font-size:20px;">Primary finding</h2>
      <p style="margin:0;line-height:1.65;color:#4c564d;">${escapeHtml(result.primaryFinding)}</p>
      <h2 style="margin:24px 0 8px;font-size:20px;">Recommended next step</h2>
      <p style="margin:0 0 24px;line-height:1.65;color:#4c564d;">${escapeHtml(result.recommendedNextAction)}</p>
      <div style="background:#f3f4ef;border-left:3px solid #7b9259;padding:16px;">
        <h2 style="margin:0 0 8px;font-size:16px;">Institutional Accountability and Delegated Authority</h2>
        <p style="margin:0 0 6px;font-size:13px;line-height:1.6;"><strong>Accountable ownership:</strong> ${escapeHtml(answers.accountabilityStatus || "Not supplied")}</p>
        <p style="margin:0 0 6px;font-size:13px;line-height:1.6;"><strong>Delegated authority:</strong> ${escapeHtml(answers.authorityStatus || "Not supplied")}</p>
        <p style="margin:0 0 6px;font-size:13px;line-height:1.6;"><strong>Mandate approver:</strong> ${escapeHtml(answers.mandateApprover || "Not supplied")}</p>
        <p style="margin:0 0 6px;font-size:13px;line-height:1.6;"><strong>Authority change process:</strong> ${escapeHtml(answers.authorityChange || "Not supplied")}</p>
        <p style="margin:0 0 6px;font-size:13px;line-height:1.6;"><strong>Pre-execution enforcement:</strong> ${escapeHtml(answers.enforcesAuthorityBeforeExecution || "Not supplied")}</p>
        <p style="margin:0;font-size:13px;line-height:1.6;"><strong>Evidence reported:</strong> ${escapeHtml(arrayText(answers.evidence) || "Not supplied")}</p>
      </div>
      ${answers.additionalComments ? `<p style="margin-top:22px;font-size:13px;line-height:1.6;color:#4c564d;"><strong>Additional comments supplied:</strong> ${escapeHtml(answers.additionalComments)}</p>` : ""}
      ${outcomes ? `<p style="margin:20px 0 0;font-size:13px;line-height:1.6;color:#4c564d;"><strong>Outcomes selected:</strong> ${outcomes}</p>` : ""}
      ${participantEstimates.length ? `<div style="margin-top:18px;padding:14px;background:#f3f4ef;font-size:13px;line-height:1.6;color:#4c564d;"><strong>Participant-provided estimates, not independently verified</strong><ul>${participantEstimates.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>` : ""}
      <p style="margin:28px 0 0;border-top:1px solid #e4e8e1;padding-top:18px;font-size:11px;line-height:1.6;color:#687169;">${escapeHtml(limitation)}</p>
    </div>
    <p style="padding:18px 10px;text-align:center;font-size:12px;color:#687169;">BuildMoat · Delegate authority. Unlock value. Retain accountability.</p>
  </div>
</body></html>`;

  return { subject, text, html };
}
