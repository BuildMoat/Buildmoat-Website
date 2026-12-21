import type { AuthorityAssessmentResult } from "@shared/authorityValueAssessment";
import type { AuthorityValueAssessment } from "@shared/schema";
import { ReplitConnectors } from "@replit/connectors-sdk";
import { createAuthorityAssessmentReport } from "./authorityAssessmentReport";

const connectors = new ReplitConnectors();
const senderEmail =
  process.env.RESEND_FROM_EMAIL ||
  process.env.SENDGRID_FROM_EMAIL ||
  "hello@buildmoat.co.uk";

async function sendAssessmentEmail(input: {
  idempotencyKey: string;
  fromName: string;
  to: string;
  subject: string;
  text: string;
  html: string;
}): Promise<void> {
  const response = await connectors.proxy("resend", "/emails", {
    method: "POST",
    headers: { "Idempotency-Key": input.idempotencyKey },
    body: {
      from: `${input.fromName} <${senderEmail}>`,
      to: input.to,
      subject: input.subject,
      text: input.text,
      html: input.html,
    },
  });

  if (!response.ok) {
    throw new Error(`Resend rejected the assessment email (HTTP ${response.status}).`);
  }
}

const escapeHtml = (value: unknown) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export async function sendAuthorityAssessmentReport(record: AuthorityValueAssessment): Promise<void> {
  const email = createAuthorityAssessmentReport({
    answers: { ...record.answers, additionalComments: record.additionalComments ?? "" },
    contact: {
      firstName: record.firstName,
      lastName: record.lastName,
      email: record.email,
      organisationName: record.organisationName,
    },
    result: record.result as unknown as AuthorityAssessmentResult,
  });

  await sendAssessmentEmail({
    idempotencyKey: `authority-assessment-report-${record.id}`,
    to: record.email,
    fromName: "BuildMoat",
    subject: email.subject,
    text: email.text,
    html: email.html,
  });
}

export async function sendAuthorityAssessmentFounderNotice(record: AuthorityValueAssessment): Promise<void> {
  const answers = record.answers;
  const result = record.result as unknown as AuthorityAssessmentResult;
  const outcomeLabels = Array.isArray(answers.outcomes) ? answers.outcomes.join(", ") : "Not established";
  const safeOrganisationName = record.organisationName.replace(/[\r\n]+/g, " ").slice(0, 140);
  const body = `
    <h2>New AI Authority &amp; Value Assessment</h2>
    <p><strong>Organisation:</strong> ${escapeHtml(record.organisationName)}</p>
    <p><strong>Contact:</strong> ${escapeHtml(record.firstName)} ${escapeHtml(record.lastName)} · ${escapeHtml(record.email)} · ${escapeHtml(record.jobTitle)}</p>
    <p><strong>Sector:</strong> ${escapeHtml(record.organisationType)} · <strong>Regulatory status:</strong> ${escapeHtml(record.regulatoryStatus)}</p>
    <p><strong>Workflow:</strong> ${escapeHtml(record.workflow)}</p>
    <p><strong>Proposed action:</strong> ${escapeHtml(answers.action)}</p>
    <p><strong>Mandate approver:</strong> ${escapeHtml(answers.mandateApprover)}</p>
    <p><strong>Potential business outcomes:</strong> ${escapeHtml(outcomeLabels)}</p>
    <p><strong>Commercial classification:</strong> ${escapeHtml(result.leadClassificationLabel)} (${result.qualificationScore}/10)</p>
    <p><strong>Pilot readiness:</strong> ${escapeHtml(result.pilotReadinessLabel)}</p>
    <p><strong>Primary finding:</strong> ${escapeHtml(result.primaryFinding)}</p>
    <p><strong>Recommended follow-up:</strong> ${escapeHtml(result.recommendedNextAction)}</p>
    <p><strong>Urgent review:</strong> ${record.urgentReview ? "Yes" : "No"}</p>
    <p><strong>Initiative sponsorship:</strong> ${escapeHtml(answers.sponsorship)}</p>
    <p><strong>Decision timeframe:</strong> ${escapeHtml(answers.decisionTimeframe)}</p>`;

  await sendAssessmentEmail({
    idempotencyKey: `authority-assessment-founder-${record.id}`,
    to: "hello@buildmoat.co.uk",
    fromName: "BuildMoat Assessment",
    subject: `[${result.leadClassificationLabel}] AI Authority & Value Assessment: ${safeOrganisationName}`,
    text: [
      `Organisation: ${record.organisationName}`,
      `Contact: ${record.firstName} ${record.lastName} (${record.email})`,
      `Workflow: ${record.workflow}`,
      `Proposed action: ${String(answers.action ?? "")}`,
      `Mandate approver: ${String(answers.mandateApprover ?? "")}`,
      `Classification: ${result.leadClassificationLabel}, ${result.qualificationScore}/10`,
      `Pilot readiness: ${result.pilotReadinessLabel}`,
      `Primary finding: ${result.primaryFinding}`,
      `Urgent review: ${record.urgentReview ? "Yes" : "No"}`,
    ].join("\n"),
    html: `<!doctype html><html><body style="font-family:Arial,sans-serif;line-height:1.6;color:#202622;">${body}</body></html>`,
  });
}

export function publicAuthorityAssessmentResult(value: unknown) {
  const result = value as AuthorityAssessmentResult;
  return {
    rulesVersion: result.rulesVersion,
    dimensions: result.dimensions,
    primaryFinding: result.primaryFinding,
    recommendedNextAction: result.recommendedNextAction,
    commercialOpportunity: result.commercialOpportunity,
  };
}
