import type { AuthorityAssessmentResult, AssessmentAnswers } from "../shared/authorityValueAssessment";
import { formatAssessmentAnswer, getWorkflowLabel } from "../shared/authorityAssessmentLabels";

export interface AuthorityAssessmentReportInput {
  answers: AssessmentAnswers;
  result: AuthorityAssessmentResult;
  organisationName: string;
  reference: string;
  submittedAt: Date | string;
  siteOrigin: string;
}

const escapeHtml = (value: unknown) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]!);
const number = (value: number | null, decimals = 1) =>
  value === null ? "Not supplied" : new Intl.NumberFormat("en-GB", { maximumFractionDigits: decimals }).format(value);
const pounds = (value: number | null) =>
  value === null ? "Not supplied" : new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(value);
const validDate = (value: Date | string) => {
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isFinite(parsed.getTime()) ? parsed : new Date();
};
const dateLabel = (date: Date | string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/London" }).format(validDate(date));

export function createAuthorityAssessmentReport(input: AuthorityAssessmentReportInput) {
  const { answers, result } = input;
  const workflow = getWorkflowLabel(answers.workflow, answers.workflowOtherDetails);
  const outcomes = Array.isArray(answers.outcomes)
    ? answers.outcomes.filter((item) => item !== "not-established").map((item) => formatAssessmentAnswer("outcomes", item))
    : [];
  const model = result.commercialModel;
  const metrics = [
    ["Selected outcome metric", model.metric],
    ["Monthly workflow volume", number(model.monthlyVolume, 0)],
    ["Current manual processing hours per month", number(model.monthlyManualHours)],
    ["Potential capacity released per month", number(model.potentialMonthlyHoursReleased)],
    ["Potential capacity released per year", number(model.potentialAnnualHoursReleased)],
    ["Participant-estimated annual benefit", pounds(model.participantEstimatedAnnualBenefitGBP)],
  ];
  const metricList = metrics.map(([label, value]) => `- ${label}: ${value}`).join("\n");
  const dimensionsText = result.dimensions.map((item) => `${item.title} — ${item.label}\n${item.explanation}`).join("\n\n");
  const actionText = result.recommendedActions.map((item, index) => `${index + 1}. ${item}`).join("\n");
  const supportText = result.buildMoatSupport.status === "product_fit_established"
    ? `${result.buildMoatSupport.summary}\n${result.buildMoatSupport.capabilities.map((item) => `- ${item.name}: ${item.role}`).join("\n")}`
    : result.buildMoatSupport.summary;
  const ctaUrl = new URL(result.nextStep.href, input.siteOrigin).toString();
  const submitted = dateLabel(input.submittedAt);
  const text = [
    "BUILD M O A T | AI AUTHORITY & VALUE ASSESSMENT",
    `Reference: ${input.reference}`,
    `Submitted: ${submitted}`,
    `Methodology version: ${result.rulesVersion}`,
    `Organisation: ${input.organisationName}`,
    `Workflow: ${workflow}`,
    `Proposed action: ${answers.action || "Not supplied"}`,
    "",
    result.executiveHeadline,
    result.executiveSummary,
    "",
    "COMMERCIAL OPPORTUNITY",
    `Intended outcomes: ${outcomes.length ? outcomes.join(", ") : "Not established"}`,
    result.commercialOpportunity,
    metricList,
    model.qualification,
    "",
    "PRIORITY FINDING",
    result.primaryFinding,
    "",
    "ASSESSMENT DIMENSIONS",
    dimensionsText,
    "",
    "RECOMMENDED ACTION PLAN",
    actionText,
    "",
    "HOW BUILDMOAT COULD SUPPORT",
    supportText,
    "",
    `NEXT STEP: ${result.nextStep.title}`,
    result.nextStep.description,
    ctaUrl,
    "",
    "LIMITATIONS",
    "This is a deterministic assessment based only on information supplied by the participant. It is not an audit, regulatory opinion, legal advice, deployment approval, performance benchmark or verified forecast. Validate all answers and scenarios against the institution's own policies, data and control environment. Capacity released is not equivalent to cash savings. Any participant-provided financial estimate is not independently verified.",
    "For UK regulated firms, the assessment does not determine SM&CR responsibilities. Other jurisdictions should apply their relevant accountability arrangements.",
  ].join("\n");

  const rows = result.dimensions.map((item) => `
    <tr><th scope="row">${escapeHtml(item.title)}<br><span class="status">${escapeHtml(item.label)}</span></th>
    <td>${escapeHtml(item.explanation)}</td></tr>`).join("");
  const metricCards = metrics.map(([label, value]) =>
    `<div class="metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
  const actions = result.recommendedActions.map((item, index) =>
    `<li><span>${index + 1}</span>${escapeHtml(item)}</li>`).join("");
  const capabilities = result.buildMoatSupport.capabilities.map((item) =>
    `<li><strong>${escapeHtml(item.name)}:</strong> ${escapeHtml(item.role)}</li>`).join("");

  const html = `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AI Authority &amp; Value Assessment | ${escapeHtml(input.organisationName)}</title>
<style>
:root{font-family:Arial,Helvetica,sans-serif;color:#172b42;background:#f4f6f8}*{box-sizing:border-box}body{margin:0;padding:36px 18px}
main{max-width:1000px;margin:auto}.top,.panel{background:#fff;border:1px solid #e2e7ec;border-radius:14px;padding:26px;margin:0 0 16px}
.brand{font-size:13px;font-weight:700;letter-spacing:.12em;color:#a27d38}.meta{color:#586778;font-size:13px;line-height:1.8}
h1{font-size:30px;margin:8px 0}h2{font-size:19px;margin:0 0 12px}h3{font-size:15px;margin:0 0 8px}
.outcome{background:#edf3f8;border-left:4px solid #a27d38;padding:18px;border-radius:8px}.summary{line-height:1.65;color:#34475a}
.metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.metric{border:1px solid #e4e8ed;border-radius:9px;padding:14px;min-height:82px}
.metric span{display:block;font-size:12px;color:#5f6f80}.metric strong{display:block;font-size:19px;margin-top:8px}
.finding{font-size:16px;line-height:1.6}.table-wrap{overflow:auto}table{border-collapse:collapse;width:100%;text-align:left}
th,td{padding:13px;border-bottom:1px solid #e8edf1;vertical-align:top;line-height:1.5}th{width:220px}.status{font-size:12px;font-weight:400;color:#627286}
ol{list-style:none;padding:0;margin:0}li{line-height:1.55;margin:10px 0}ol li span{display:inline-grid;place-items:center;width:25px;height:25px;margin-right:10px;border-radius:50%;background:#edf3f8;font-weight:700}
.cta{display:inline-block;background:#172b42;color:#fff!important;padding:13px 18px;border-radius:7px;text-decoration:none;font-weight:700}
.muted{font-size:12px;line-height:1.65;color:#657486}.outcomes{color:#8d6d31}
@media(max-width:640px){body{padding:16px 10px}.top,.panel{padding:18px}.metrics{grid-template-columns:repeat(2,minmax(0,1fr))}h1{font-size:25px}th{width:140px}}
@media print{body{background:#fff;padding:0}.top,.panel{break-inside:avoid;box-shadow:none}.cta{border:1px solid #172b42;background:#fff;color:#172b42!important}}
</style></head><body><main>
<header class="top"><div class="brand">BUILDMOAT</div><h1>AI Authority &amp; Value Assessment</h1>
<div class="meta">Reference: ${escapeHtml(input.reference)} · Submitted: ${escapeHtml(submitted)} · Methodology: ${escapeHtml(result.rulesVersion)}<br>
Organisation: ${escapeHtml(input.organisationName)} · Workflow: ${escapeHtml(workflow)}<br>Proposed action: ${escapeHtml(answers.action || "Not supplied")}</div></header>
<section class="panel outcome"><h2>${escapeHtml(result.executiveHeadline)}</h2><p class="summary">${escapeHtml(result.executiveSummary)}</p></section>
<section class="panel"><h2>Commercial opportunity</h2><p class="outcomes">${escapeHtml(outcomes.length ? outcomes.join(" · ") : "No commercial outcome established")}</p>
<p>${escapeHtml(result.commercialOpportunity)}</p><div class="metrics">${metricCards}</div><p class="muted">${escapeHtml(model.qualification)}</p></section>
<section class="panel"><h2>Priority finding</h2><p class="finding">${escapeHtml(result.primaryFinding)}</p></section>
<section class="panel"><h2>Seven assessment dimensions</h2><div class="table-wrap"><table><tbody>${rows}</tbody></table></div></section>
<section class="panel"><h2>Recommended action plan</h2><ol>${actions}</ol></section>
<section class="panel"><h2>How BuildMoat could support</h2><p>${escapeHtml(result.buildMoatSupport.summary)}</p>${capabilities ? `<ul>${capabilities}</ul>` : ""}</section>
<section class="panel"><h2>${escapeHtml(result.nextStep.title)}</h2><p>${escapeHtml(result.nextStep.description)}</p><a class="cta" href="${escapeHtml(ctaUrl)}">${escapeHtml(result.nextStep.ctaLabel)}</a></section>
<section class="panel"><h2>Limitations and interpretation</h2><p class="muted">This deterministic assessment uses only information supplied by the participant. It is not an audit, regulatory opinion, legal advice, deployment approval, performance benchmark or verified forecast. Validate all answers and scenarios against the institution's own policies, data and control environment. Capacity released is not equivalent to cash savings. Participant-provided financial estimates are not independently verified. For UK regulated firms, this assessment does not determine SM&amp;CR responsibilities; other jurisdictions should apply their relevant accountability arrangements.</p></section>
</main></body></html>`;
  return { html, text };
}
