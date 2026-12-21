import type { AuthorityAssessmentResult } from "@shared/authorityValueAssessment";
import type { AuthorityValueAssessment } from "@shared/schema";
import { createAuthorityAssessmentReport } from "./authorityAssessmentReport";

const senderEmail =
  process.env.RESEND_FROM_EMAIL ||
  process.env.SENDGRID_FROM_EMAIL ||
  "hello@buildmoat.co.uk";

const redactEmails = (value: string) =>
  value.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted email]");

export async function sendAssessmentEmail(input: {
  idempotencyKey: string;
  fromName: string;
  to: string;
  subject: string;
  text: string;
  html: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured.");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": input.idempotencyKey,
      "User-Agent": "BuildMoat/1.0 (Replit)",
    },
    body: JSON.stringify({
      from: `${input.fromName} <${senderEmail}>`,
      to: input.to,
      subject: input.subject,
      text: input.text,
      html: input.html,
    }),
  });

  if (!response.ok) {
    const details = await response.json().catch(() => null) as { name?: unknown; message?: unknown } | null;
    const errorName = typeof details?.name === "string" ? details.name : "unknown_error";
    const message = typeof details?.message === "string" ? redactEmails(details.message).slice(0, 240) : "";
    throw new Error(`Resend rejected the assessment email (${errorName}, HTTP ${response.status})${message ? `: ${message}` : "."}`);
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
