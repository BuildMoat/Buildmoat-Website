import { evaluateAuthorityAssessment, type AuthorityAssessmentResult } from "@shared/authorityValueAssessment";
import type { AuthorityValueAssessment } from "@shared/schema";
import { createAuthorityAssessmentReport } from "./authorityAssessmentReport";
import { formatAssessmentAnswer, getWorkflowLabel } from "@shared/authorityAssessmentLabels";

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
  const candidateDate = record.createdAt ? new Date(record.createdAt) : new Date();
  const submittedAt = Number.isFinite(candidateDate.getTime()) ? candidateDate : new Date();
  const referenceDate = submittedAt;
  const reference = `BM-${referenceDate.toISOString().slice(0, 10).replace(/-/g, "")}-${record.id.slice(0, 6).toUpperCase()}`;
  const assessmentResult = (record.result as unknown as AuthorityAssessmentResult)?.commercialModel
    ? record.result as unknown as AuthorityAssessmentResult
    : evaluateAuthorityAssessment(record.answers, record.organisationName);
  const email = createAuthorityAssessmentReport({
    answers: { ...record.answers, additionalComments: record.additionalComments ?? "" },
    result: assessmentResult,
    organisationName: record.organisationName,
    reference,
    submittedAt,
    siteOrigin: "https://buildmoat.co.uk",
  });

  await sendAssessmentEmail({
    idempotencyKey: `authority-assessment-report-${record.id}`,
    to: record.email,
    fromName: "BuildMoat",
    subject: `Your AI Authority & Value Assessment | ${reference}`,
    text: email.text,
    html: email.html,
  });
}

export async function sendAuthorityAssessmentFounderNotice(record: AuthorityValueAssessment): Promise<void> {
  const answers = record.answers;
  const storedResult = record.result as unknown as AuthorityAssessmentResult;
  const result = storedResult?.commercialModel ? storedResult : evaluateAuthorityAssessment(record.answers, record.organisationName);
  const outcomeLabels = Array.isArray(answers.outcomes)
    ? answers.outcomes.map((item) => formatAssessmentAnswer("outcomes", item)).join(", ")
    : "Not established";
  const safeOrganisationName = record.organisationName.replace(/[\r\n]+/g, " ").slice(0, 140);
  const body = `
    <h2>New AI Authority &amp; Value Assessment</h2>
    <p><strong>Organisation:</strong> ${escapeHtml(record.organisationName)}</p>
    <p><strong>Contact:</strong> ${escapeHtml(record.firstName)} ${escapeHtml(record.lastName)} · ${escapeHtml(record.email)} · ${escapeHtml(record.jobTitle)}</p>
    <p><strong>Sector:</strong> ${escapeHtml(formatAssessmentAnswer("organisationType", record.organisationType))} · <strong>Regulatory status:</strong> ${escapeHtml(formatAssessmentAnswer("regulatoryStatus", record.regulatoryStatus))}</p>
    <p><strong>Workflow:</strong> ${escapeHtml(getWorkflowLabel(record.workflow, String(answers.workflowOtherDetails ?? "")))}</p>
    <p><strong>Proposed action:</strong> ${escapeHtml(answers.action)}</p>
    <p><strong>Mandate approver:</strong> ${escapeHtml(formatAssessmentAnswer("mandateApprover", answers.mandateApprover))}</p>
    <p><strong>Potential business outcomes:</strong> ${escapeHtml(outcomeLabels)}</p>
    <p><strong>Commercial classification:</strong> ${escapeHtml(result.leadClassificationLabel)} (${result.qualificationScore}/10)</p>
    <p><strong>Pilot readiness:</strong> ${escapeHtml(result.pilotReadinessLabel)}</p>
    <p><strong>Primary finding:</strong> ${escapeHtml(result.primaryFinding)}</p>
    <p><strong>Recommended follow-up:</strong> ${escapeHtml(result.recommendedNextAction)}</p>
    <p><strong>Urgent review:</strong> ${record.urgentReview ? "Yes" : "No"}</p>
    <p><strong>Initiative sponsorship:</strong> ${escapeHtml(formatAssessmentAnswer("sponsorship", answers.sponsorship))}</p>
    <p><strong>Decision timeframe:</strong> ${escapeHtml(formatAssessmentAnswer("decisionTimeframe", answers.decisionTimeframe))}</p>
    <p><strong>Implementation stage:</strong> ${escapeHtml(formatAssessmentAnswer("stage", answers.stage))}</p>
    <p><strong>Execution model:</strong> ${escapeHtml(formatAssessmentAnswer("executionModel", answers.executionModel))}</p>`;

  await sendAssessmentEmail({
    idempotencyKey: `authority-assessment-founder-${record.id}`,
    to: "hello@buildmoat.co.uk",
    fromName: "BuildMoat Assessment",
    subject: `[${result.leadClassificationLabel}] AI Authority & Value Assessment: ${safeOrganisationName}`,
    text: [
      `Organisation: ${record.organisationName}`,
      `Contact: ${record.firstName} ${record.lastName} (${record.email})`,
      `Workflow: ${getWorkflowLabel(record.workflow, String(answers.workflowOtherDetails ?? ""))}`,
      `Proposed action: ${String(answers.action ?? "")}`,
      `Mandate approver: ${formatAssessmentAnswer("mandateApprover", answers.mandateApprover)}`,
      `Classification: ${result.leadClassificationLabel}, ${result.qualificationScore}/10`,
      `Pilot readiness: ${result.pilotReadinessLabel}`,
      `Primary finding: ${result.primaryFinding}`,
      `Initiative sponsorship: ${formatAssessmentAnswer("sponsorship", answers.sponsorship)}`,
      `Decision timeframe: ${formatAssessmentAnswer("decisionTimeframe", answers.decisionTimeframe)}`,
      `Implementation stage: ${formatAssessmentAnswer("stage", answers.stage)}`,
      `Urgent review: ${record.urgentReview ? "Yes" : "No"}`,
    ].join("\n"),
    html: `<!doctype html><html><body style="font-family:Arial,sans-serif;line-height:1.6;color:#202622;">${body}</body></html>`,
  });
}

export function publicAuthorityAssessmentResult(value: unknown, answers?: Record<string, unknown>, organisationName?: string) {
  const storedResult = value as AuthorityAssessmentResult;
  const result = storedResult?.commercialModel
    ? storedResult
    : answers
      ? evaluateAuthorityAssessment(answers, organisationName)
      : storedResult;
  return {
    rulesVersion: result.rulesVersion,
    dimensions: result.dimensions,
    executiveHeadline: result.executiveHeadline,
    executiveSummary: result.executiveSummary,
    commercialModel: result.commercialModel,
    primaryFinding: result.primaryFinding,
    recommendedNextAction: result.recommendedNextAction,
    recommendedActions: result.recommendedActions,
    buildMoatSupport: result.buildMoatSupport,
    nextStep: result.nextStep,
    commercialOpportunity: result.commercialOpportunity,
  };
}
