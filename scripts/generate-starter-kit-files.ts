import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createWriteStream } from "node:fs";
import { ZipArchive } from "archiver";
import ExcelJS from "exceljs";
import { Document, HeadingLevel, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from "docx";
import puppeteer from "puppeteer";

const root = path.resolve(process.cwd(), "private/paid/ai-accountability-starter-kit");
const brand = "#081B2F";
const muted = "#667085";
const pale = "#F3F4F7";

function baseHtml(title: string, subtitle: string, body: string) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @page { size: A4; margin: 18mm 16mm; } body { font-family: Arial, sans-serif; color: ${brand}; font-size: 10.5pt; line-height: 1.55; }
    header { border-bottom: 1px solid #C4CCD8; margin-bottom: 28px; padding-bottom: 16px; } .brand { font-weight: 700; letter-spacing: .08em; font-size: 10pt; text-transform: uppercase; }
    h1 { font-size: 28pt; line-height: 1.08; margin: 18px 0 10px; letter-spacing: -.04em; } h2 { font-size: 16pt; margin: 25px 0 10px; letter-spacing: -.02em; }
    .subtitle { color: ${muted}; font-size: 14pt; margin: 0; } p { margin: 0 0 11px; } li { margin-bottom: 6px; } ul, ol { padding-left: 21px; }
    table { width: 100%; border-collapse: collapse; font-size: 8.5pt; margin: 12px 0; } th { background: ${pale}; } td, th { border: 1px solid #C4CCD8; padding: 7px; vertical-align: top; text-align: left; }
    footer { border-top: 1px solid #C4CCD8; margin-top: 30px; padding-top: 12px; color: ${muted}; font-size: 8pt; }
  </style></head><body><header><div class="brand">BuildMoat · AI Accountability Starter Kit</div><h1>${title}</h1><p class="subtitle">${subtitle}</p></header>${body}<footer>Operational governance resource only. It does not provide legal advice, regulatory certification, audit assurance or a substitute for the firm’s own governance, risk-management, data-protection and compliance responsibilities.</footer></body></html>`;
}

function list(items: string[]) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

async function writePdf(filename: string, title: string, subtitle: string, body: string) {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: execFileSync("which", ["chromium"], { encoding: "utf8" }).trim(),
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.setContent(baseHtml(title, subtitle, body), { waitUntil: "networkidle0" });
    await page.pdf({ path: path.join(root, filename), format: "A4", printBackground: true });
  } finally {
    await browser.close();
  }
}

function heading(text: string, level: (typeof HeadingLevel)[keyof typeof HeadingLevel] = HeadingLevel.HEADING_1) {
  return new Paragraph({ text, heading: level, spacing: { before: 240, after: 100 } });
}

function bullet(text: string) {
  return new Paragraph({ text, bullet: { level: 0 }, spacing: { after: 80 } });
}

function table(headers: string[], rows: string[][]) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: headers.map((cell) => new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: cell, bold: true })] })] })) }),
      ...rows.map((row) => new TableRow({ children: row.map((cell) => new TableCell({ children: [new Paragraph(cell)] })) })),
    ],
  });
}

async function writeDocx(filename: string, title: string, sections: Array<{ heading: string; intro?: string; bullets?: string[]; rows?: string[][]; headers?: string[] }>) {
  const children: Array<Paragraph | Table> = [
    new Paragraph({ text: "BuildMoat · AI Accountability Starter Kit", style: "Title" }),
    heading(title, HeadingLevel.TITLE),
    new Paragraph("Practical template for proportionate use within your firm's own governance processes."),
  ];
  for (const section of sections) {
    children.push(heading(section.heading));
    if (section.intro) children.push(new Paragraph(section.intro));
    section.bullets?.forEach((item) => children.push(bullet(item)));
    if (section.headers && section.rows) children.push(table(section.headers, section.rows));
  }
  children.push(new Paragraph({ text: "Complete this template with relevant Business, Technology/AI, Risk, Compliance and operational stakeholders. Adapt it proportionately to the workflow and retain it under your firm’s own records-management process.", spacing: { before: 240 } }));
  const document = new Document({ sections: [{ properties: {}, children }] });
  await fs.writeFile(path.join(root, filename), await Packer.toBuffer(document));
}

function styleSheet(sheet: ExcelJS.Worksheet, headers: string[]) {
  sheet.addRow(headers);
  const row = sheet.getRow(1);
  row.font = { bold: true, color: { argb: "FFFFFFFF" } };
  row.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF081B2F" } };
  row.alignment = { vertical: "middle", wrapText: true };
  row.height = 28;
  headers.forEach((header, index) => { sheet.getColumn(index + 1).width = Math.max(18, Math.min(42, header.length + 12)); });
  sheet.views = [{ state: "frozen", ySplit: 1 }];
}

async function writeWorkbook(filename: string, sheets: Array<{ name: string; headers: string[]; rows: string[][] }>) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "BuildMoat";
  workbook.subject = "AI Accountability Starter Kit";
  for (const definition of sheets) {
    const sheet = workbook.addWorksheet(definition.name);
    styleSheet(sheet, definition.headers);
    definition.rows.forEach((row) => sheet.addRow(row));
    sheet.eachRow((row, rowNumber) => {
      if (rowNumber > 1) row.alignment = { vertical: "top", wrapText: true };
      row.eachCell((cell) => { cell.border = { bottom: { style: "thin", color: { argb: "FFD0D5DD" } } }; });
    });
  }
  await workbook.xlsx.writeFile(path.join(root, filename));
}

async function writeDeck(filename: string, title: string, slides: Array<{ title: string; bullets: string[] }>) {
  const { default: PptxGenJS } = await import("pptxgenjs");
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "BuildMoat";
  pptx.subject = "AI Accountability Starter Kit";
  for (const [index, slideContent] of slides.entries()) {
    const slide = pptx.addSlide();
    slide.background = { color: index === 0 ? "081B2F" : "FFFFFF" };
    const textColor = index === 0 ? "FFFFFF" : "081B2F";
    slide.addText("BuildMoat · AI Accountability Starter Kit", { x: 0.65, y: 0.4, w: 6, h: 0.25, fontFace: "Arial", fontSize: 9, bold: true, color: index === 0 ? "C4CCD8" : "667085", charSpacing: 1.5 });
    slide.addText(slideContent.title, { x: 0.65, y: 1.15, w: 11.2, h: 0.7, fontFace: "Arial", fontSize: index === 0 ? 32 : 26, bold: true, color: textColor, breakLine: false, margin: 0 });
    slide.addText(slideContent.bullets.map((text) => ({ text, options: { bullet: { indent: 16 }, hanging: 3 } })), { x: 0.9, y: 2.2, w: 10.7, h: 4.5, fontFace: "Arial", fontSize: 16, color: index === 0 ? "D7DEE8" : "4B5563", breakLine: true, paraSpaceAfterPt: 13, valign: "top", margin: 0 });
    slide.addText(`${index + 1} / ${slides.length}`, { x: 11.7, y: 6.85, w: 0.8, h: 0.2, fontFace: "Arial", fontSize: 8, color: index === 0 ? "C4CCD8" : "98A2B3", align: "right", margin: 0 });
  }
  await pptx.writeFile({ fileName: path.join(root, filename) });
}

async function zipBundle() {
  await new Promise<void>((resolve, reject) => {
    const output = createWriteStream(path.join(root, "BuildMoat_AI_Accountability_Starter_Kit.zip"));
    const archive = new ZipArchive({ zlib: { level: 9 } });
    output.on("close", resolve);
    archive.on("error", reject);
    archive.pipe(output);
    archive.glob("*", { cwd: root, ignore: ["BuildMoat_AI_Accountability_Starter_Kit.zip"] });
    archive.finalize();
  });
}

async function main() {
  await fs.mkdir(root, { recursive: true });

  await writePdf("01-Read-Me-Start-Here.pdf", "Read Me / Start Here", "How to use the AI Accountability Starter Kit", `
    <h2>What this Kit is</h2><p>A practical governance pack for establishing an accountability baseline for one priority AI-enabled workflow. It helps a cross-functional team define authority, ownership, evidence, change controls and intervention arrangements.</p>
    <h2>Suggested order of use</h2>${list(["Select one priority workflow and confirm its business outcome.", "Use the Autonomy Risk Matrix to classify the workflow and its authority boundaries.", "Complete the Accountability Record and Governance RACI.", "Agree change controls, evidence standards and intervention arrangements.", "Use the 90-Day Plan and Executive MI Template to move into implementation."])}
    <h2>One-day workshop agenda</h2>${list(["09:00 Select the workflow and business outcome.", "09:30 Classify autonomy and authority.", "10:45 Map accountability and system context.", "13:00 Define controls and evidence.", "14:45 Design intervention and fallback.", "16:00 Agree executive actions and reporting."])}
    <h2>Who to involve</h2>${list(["Business owner and operational owner", "Technology/AI and Product representatives", "Compliance and Risk", "Data, privacy and security stakeholders where relevant", "Executive sponsor or accountable executive"])}
    <h2>Completion tips</h2>${list(["Use a real workflow, not an abstract future scenario.", "Write clear permissions and prohibitions in plain language.", "Record assumptions, unresolved decisions and the required owner.", "Adapt every template proportionately under your firm’s own governance process."])}
  `);

  await writeDocx("02-AI-Use-Case-Accountability-Record.docx", "AI Use-Case Accountability Record", [
    { heading: "1. Use-case profile", bullets: ["Use-case name, business purpose and intended outcome", "Business owner, executive sponsor and operational owner", "Customer, process and jurisdiction scope"] },
    { heading: "2. Autonomy and mandate", bullets: ["Classification: assist, recommend, initiate or execute", "Permitted actions, prohibited actions and approval thresholds", "Human-in-the-loop requirements and exception boundaries"] },
    { heading: "3. Accountability and governance", headers: ["Role", "Named owner", "Responsibility", "Escalation route"], rows: [["Business owner", "", "Outcome and operational performance", ""], ["Executive sponsor", "", "Material decisions and risk acceptance", ""], ["Technology/AI", "", "Technical design and change delivery", ""], ["Risk / Compliance", "", "Independent challenge and oversight", ""]] },
    { heading: "4. System and data context", bullets: ["Model/provider, workflow version and approved prompts/instructions", "Data sources, retrieval sources, tools/APIs and permissions", "Third parties and material dependencies"] },
    { heading: "5. Controls, evidence and intervention", bullets: ["Pre-deployment testing and monitoring controls", "Evidence required for material actions, exceptions and changes", "Pause, restrict, revoke and fallback authority", "Review status, open actions and next review date"] },
  ]);

  await writeWorkbook("02-AI-Use-Case-Accountability-Record.xlsx", [
    { name: "Instructions", headers: ["Step", "Guidance"], rows: [["1", "Choose one material workflow and agree its business outcome."], ["2", "Complete each tab with the relevant accountable stakeholders."], ["3", "Record unknowns as actions with a named owner and due date."]] },
    { name: "Use Case Profile", headers: ["Field", "Response"], rows: [["Use-case name", ""], ["Business purpose", ""], ["Autonomy classification", ""], ["Business owner", ""], ["Executive sponsor", ""], ["Customer/process impact", ""]] },
    { name: "Accountability RACI", headers: ["Activity", "Business Owner", "Executive Sponsor", "Technology/AI", "Risk", "Compliance", "Governance Forum"], rows: [["Use-case approval", "", "", "", "", "", ""], ["Autonomy classification", "", "", "", "", "", ""], ["Material change approval", "", "", "", "", "", ""]] },
    { name: "System Context", headers: ["Component", "Description", "Owner", "Approval / review"], rows: [["Model/provider", "", "", ""], ["Data/retrieval source", "", "", ""], ["Tool/API permission", "", "", ""], ["Third party", "", "", ""]] },
    { name: "Controls and Evidence", headers: ["Control or evidence item", "Purpose", "Owner", "Review cadence", "Status"], rows: [["Pre-deployment test", "", "", "", ""], ["Action / exception log", "", "", "", ""], ["Outcome monitoring", "", "", "", ""]] },
    { name: "Intervention and Recovery", headers: ["Trigger", "Authority", "Immediate action", "Fallback", "Evidence retained"], rows: [["Unexpected action", "", "", "", ""], ["Policy-boundary breach", "", "", "", ""], ["Data-access issue", "", "", "", ""]] },
    { name: "Actions", headers: ["Action", "Owner", "Due date", "Status", "Notes"], rows: [["", "", "", "Not started", ""]] },
  ]);

  await writePdf("02-AI-Use-Case-Accountability-Record-Worked-Example.pdf", "Worked Example", "AI complaints-triage and response-drafting workflow", `
    <h2>Purpose and mandate</h2><p>Classify complaints, identify urgency and potential vulnerability, retrieve approved internal policy material, prepare a draft response and route the case to a human handler.</p>
    <h2>Autonomy classification</h2><p><strong>Recommend.</strong> The workflow may classify, prioritise, retrieve approved policy material and draft a response. It may not close complaints, approve compensation, send final responses or alter customer records without human approval.</p>
    <h2>Evidence standard</h2>${list(["Case ID and user identity", "Workflow version, prompt/reference and retrieved sources", "Recommendation, vulnerability flag and draft", "Reviewer, final disposition, overrides, exceptions and resolution outcome"])}
    <h2>Intervention path</h2><p>The Complaints Operations Manager may pause the workflow. Technology may revoke retrieval/API access. Manual routing is the fallback. Material errors trigger Compliance review and a sample check of affected cases.</p>
    <h2>Open actions</h2>${list(["Confirm approved policy-source inventory.", "Agree threshold for material error escalation.", "Test manual-routing fallback and retain results."])}
  `);

  await writePdf("03-AI-Autonomy-Risk-Matrix.pdf", "AI Autonomy Risk Matrix", "Decision framework for authority and safeguards", `
    <h2>How to use the matrix</h2><p>Classify the AI-enabled workflow by its authority level and consequence of failure. The higher the autonomy and impact, the clearer the approval boundaries, evidence and intervention arrangements should be.</p>
    <table><thead><tr><th>Impact / authority</th><th>Assist</th><th>Recommend</th><th>Initiate</th><th>Execute</th></tr></thead><tbody>
    <tr><td>Low operational impact</td><td>Approved use guidance</td><td>Human review and output check</td><td>Bounded authority and logs</td><td>Restricted scope and monitoring</td></tr>
    <tr><td>Customer impact</td><td>Quality checks</td><td>Named reviewer and rationale</td><td>Approval thresholds</td><td>Strong intervention and fallback</td></tr>
    <tr><td>Financial or regulatory impact</td><td>Risk assessment</td><td>Documented challenge</td><td>Executive approval</td><td>Exceptional use only with controls</td></tr>
    <tr><td>Material customer, market or resilience impact</td><td>Independent review</td><td>Formal governance forum</td><td>Senior risk acceptance</td><td>Do not proceed without deeper review</td></tr>
    </tbody></table>
    <h2>Facilitation questions</h2>${list(["What can the workflow do without a person approving the result?", "What is the most material plausible consequence of failure?", "Who can restrict, pause or revoke access?", "What evidence would be needed after an incident or complaint?"])}
  `);

  await writeDeck("03-AI-Autonomy-Risk-Matrix-Workshop-Deck.pptx", "AI Autonomy Risk Matrix", [
    { title: "AI Autonomy Risk Matrix", bullets: ["Classify one priority workflow.", "Agree authority boundaries before wider deployment.", "Use the outcome to set controls and governance."] },
    { title: "Workshop outcome", bullets: ["One agreed autonomy classification.", "Permitted and prohibited actions.", "Named approval and intervention authority."] },
    { title: "Four authority levels", bullets: ["Assist: supports a human task.", "Recommend: suggests an action or outcome.", "Initiate: starts a bounded workflow step.", "Execute: completes a bounded action."] },
    { title: "Four consequence levels", bullets: ["Low operational impact.", "Customer impact.", "Financial or regulatory impact.", "Material customer, market or resilience impact."] },
    { title: "Safeguards: Assist and Recommend", bullets: ["Approved-use guidance and data controls.", "Human review, rationale and output checking.", "Record material exceptions and overrides."] },
    { title: "Safeguards: Initiate and Execute", bullets: ["Explicit mandate, thresholds and permissions.", "Action logs, monitoring and intervention routes.", "Tested fallback and pause/revoke authority."] },
    { title: "Decision questions", bullets: ["Could the workflow affect a customer or regulated outcome?", "What must remain subject to human approval?", "What changes would increase materiality?"] },
    { title: "Record the decision", bullets: ["Use the Accountability Record.", "Record rationale, controls, evidence and open actions.", "Set a review cadence."] },
  ]);

  await writeWorkbook("04-AI-Governance-RACI.xlsx", [{
    name: "AI Governance RACI",
    headers: ["Activity", "Business Owner", "Executive Sponsor", "Product/Operations", "AI/Technology", "Data/Privacy/Security", "Risk", "Compliance", "Legal", "Internal Audit", "Governance Forum", "Notes"],
    rows: ["Use-case approval", "Autonomy classification", "Model/provider selection", "Prompt/workflow approval", "Data and retrieval approval", "Tool/API permission approval", "Pre-deployment testing", "Operational monitoring", "Outcome monitoring", "Material change approval", "Risk acceptance", "Incident investigation", "Customer remediation", "Workflow restriction/suspension", "Periodic review", "Board/committee reporting"].map((activity) => [activity, "", "", "", "", "", "", "", "", "", "", "Use R/A/C/I"]),
  }]);

  await writeDocx("05-Material-AI-Change-Control-Template.docx", "Material AI Change-Control Template", [
    { heading: "Change request profile", bullets: ["Change request ID, date, owner and urgency", "Affected use cases, customer/process impact and implementation date", "Description, reason and expected benefit"] },
    { heading: "Change type and materiality", bullets: ["Model/provider, prompt/instruction or workflow logic", "Data/retrieval sources, tools/APIs or permissions", "Customer segment, product/jurisdiction or autonomy level", "Monitoring/control or third-party change", "Materiality: low, medium or high"] },
    { heading: "Assessment and approvals", headers: ["Requirement", "Response", "Owner", "Evidence / reference"], rows: [["Required tests", "", "", ""], ["Required approvers", "", "", ""], ["Committee escalation", "", "", ""], ["Rollback plan", "", "", ""], ["Post-implementation review", "", "", ""]] },
  ]);

  await writeWorkbook("05-Material-AI-Change-Control-Tracker.xlsx", [{
    name: "Change Tracker",
    headers: ["Change request ID", "Date", "Owner", "Urgency", "Change type", "Affected use case", "Materiality", "Required test/evidence", "Approvers", "Escalation", "Implementation date", "Rollback plan", "Review status"],
    rows: [["", "", "", "Normal", "", "", "Medium", "", "", "", "", "", "Not started"]],
  }]);

  await writeDocx("06-AI-Incident-and-Intervention-Runbook.docx", "AI Incident and Intervention Runbook", [
    { heading: "Purpose and scope", intro: "Use this runbook when an AI-enabled workflow experiences an incident, exception, near miss or material event.", bullets: ["Incident: unexpected or harmful workflow behaviour.", "Exception: a boundary, control or approval requirement was not met.", "Near miss: an event that could have caused material impact.", "Material event: a case requiring senior governance consideration."] },
    { heading: "Common triggers", bullets: ["Unexpected action or policy-boundary breach", "Data-access issue, security concern or third-party outage/change", "Harmful or unsuitable output", "Customer complaint trend or unexplained override pattern"] },
    { heading: "Immediate containment", bullets: ["Require human review.", "Restrict data or tools.", "Lower autonomy, revoke credentials or suspend the workflow.", "Activate the safe fallback and preserve evidence."] },
    { heading: "Investigation and recovery", bullets: ["Retain workflow version, prompts, inputs, outputs, approvals and affected-case details.", "Assess customer impact and remediation needs.", "Confirm recovery, testing and reactivation criteria.", "Record lessons learned and action owners."] },
  ]);

  await writeDeck("07-Executive-and-Board-MI-Template.pptx", "Executive and Board MI Template", [
    { title: "Executive summary and decisions required", bullets: ["Key developments since last report.", "Decisions, approvals and risk acceptances required."] },
    { title: "AI use-case inventory and autonomy heatmap", bullets: ["Priority use cases by business area.", "Autonomy classification and materiality."] },
    { title: "Material changes and approvals", bullets: ["Changes approved, pending and declined.", "Materiality and governance route."] },
    { title: "Key risk and control indicators", bullets: ["Monitoring, evidence and control performance.", "Threshold breaches and trends."] },
    { title: "Exceptions, overrides and boundary events", bullets: ["Exceptions by type and root cause.", "Overrides and action taken."] },
    { title: "Customer outcomes and remediation", bullets: ["Customer outcomes, complaints and remediation where relevant.", "Emerging themes requiring challenge."] },
    { title: "Incidents and lessons learned", bullets: ["Material incidents and near misses.", "Containment, recovery and learning."] },
    { title: "Open actions and overdue items", bullets: ["Action owner, target date and status.", "Escalate overdue material actions."] },
    { title: "Risk appetite and autonomy decisions", bullets: ["Authority changes proposed.", "Decisions required from the forum."] },
    { title: "Appendix: detailed use-case view", bullets: ["Accountability, evidence and intervention overview.", "Links to supporting records."] },
  ]);

  await writeWorkbook("07-Executive-and-Board-MI-Data-Template.xlsx", [{
    name: "MI Data",
    headers: ["Reporting period", "Use case", "Autonomy level", "Material change", "Key risk/control indicator", "Exception/override", "Customer outcome", "Incident/near miss", "Action owner", "Due date", "Decision required"],
    rows: [["", "", "", "", "", "", "", "", "", "", ""]],
  }]);

  await writeWorkbook("08-90-Day-Implementation-Plan.xlsx", [{
    name: "90-Day Plan",
    headers: ["Phase", "Workstream", "Activity", "Owner", "Dependencies", "Output", "Target date", "Status", "Risk / issue", "Notes"],
    rows: [
      ["Days 1–30", "Inventory", "Create a prioritised AI use-case inventory.", "", "", "Inventory", "", "Not started", "", ""],
      ["Days 1–30", "Accountability", "Assign business owner and executive sponsor.", "", "", "Named ownership", "", "Not started", "", ""],
      ["Days 1–30", "Autonomy", "Classify priority workflow authority.", "", "", "Autonomy decision", "", "Not started", "", ""],
      ["Days 31–60", "Controls", "Define evidence standards and change process.", "", "", "Control baseline", "", "Not started", "", ""],
      ["Days 31–60", "Intervention", "Design and test pause, restrict and fallback arrangements.", "", "", "Runbook", "", "Not started", "", ""],
      ["Days 61–90", "MI", "Implement executive reporting and governance cadence.", "", "", "MI pack", "", "Not started", "", ""],
      ["Days 61–90", "Challenge", "Schedule independent challenge and remediation closure.", "", "", "Review plan", "", "Not started", "", ""],
    ],
  }]);

  await writePdf("09-Implementation-Guide.pdf", "Implementation Guide", "A practical route from one priority workflow to a 90-day accountability baseline", `
    <h2>1. Executive overview</h2>
    <p>Use the Kit to move from broad AI policy discussion to practical, documented decisions for one priority workflow. The outcome is a proportionate accountability baseline: clear authority, named ownership, reliable evidence, controlled change and credible intervention.</p>
    <p>This is not legal advice, a formal regulatory interpretation or a certification. It is a decision-support pack designed to help a senior owner establish what is known, what must be decided and what must be evidenced.</p>
    <h3>What good looks like at day 90</h3>${list(["A named business owner and executive sponsor can explain the workflow’s purpose, authority and boundaries.", "Material decisions, exceptions and changes have a defined route and evidence trail.", "The firm can pause, restrict, override or revert the workflow when controls or outcomes require it.", "Executive reporting makes the remaining risks, actions and decisions visible."])}

    <div style="break-before:page;page-break-before:always">
      <h2>2. Choose the priority workflow</h2>
      <p>Start with one live or planned workflow. The right first use case is important enough to create learning, but narrow enough to complete in one working day.</p>
      <h3>Selection criteria</h3>${list(["Meaningful customer, operational, financial or regulatory consequence.", "A real decision, recommendation, communication or action is supported by AI.", "Known systems, data sources, tools and third-party dependencies.", "A sponsor can convene the people who own the process, controls and technology.", "The work can result in practical decisions rather than a generic inventory."])}
      <h3>Scope statement</h3><p>Write a short scope statement before the workshop: what the workflow does, who uses it, which customers or colleagues are affected, what decision it supports, and what is expressly out of scope. Keep this statement at the top of the Accountability Record.</p>
    </div>

    <div style="break-before:page;page-break-before:always">
      <h2>3. Prepare the workshop</h2>
      <p>The facilitator should gather enough information to allow decisions, rather than using the workshop to discover basic facts. Circulate the scope statement and template pack in advance.</p>
      <h3>Invite the right people</h3>${list(["Business owner and executive sponsor.", "Process owner and operational control owner.", "Technology, data and information-security representatives.", "Risk, compliance, legal or privacy colleagues where relevant.", "Customer-outcome, conduct or model-risk representatives for higher-impact workflows."])}
      <h3>Bring evidence, not assumptions</h3>${list(["Workflow maps, policy references and current approval records.", "Relevant data sources, vendors, models and tools.", "Known incidents, exceptions, complaints, overrides and control failures.", "Existing monitoring, testing, change and release materials."])}
      <p>Nominate a decision recorder. Their job is to capture the conclusion, owner, evidence source, unresolved question and target date for every material point.</p>
    </div>

    <div style="break-before:page;page-break-before:always">
      <h2>4. Run the one-day workshop</h2>
      <h3>Suggested agenda</h3>${list(["09:00–09:30 — confirm scope, intended outcomes and materiality.", "09:30–10:30 — map the workflow, systems, data, tools and dependencies.", "10:45–12:00 — classify autonomy, authority boundaries and safeguards.", "13:00–14:30 — complete ownership, RACI, evidence and control decisions.", "14:45–15:45 — define material change, incident and intervention arrangements.", "16:00–16:45 — agree MI, actions, executive decisions and 90-day plan."])}
      <h3>Facilitator discipline</h3><p>Separate facts from decisions. Where the group cannot answer a question with confidence, record it as an owned action rather than allowing an assumption to become an implicit control. Escalate questions that affect authority, customer outcomes or regulatory obligations.</p>
    </div>

    <div style="break-before:page;page-break-before:always">
      <h2>5. Set authority and accountability</h2>
      <p>Use the Autonomy Risk Matrix first. Discuss what the workflow may do, what it may recommend, what it must not do and when human review is mandatory. “Human in the loop” is not enough unless the person has real authority, usable information and time to intervene.</p>
      <h3>Then complete the Accountability Record</h3>${list(["Name the accountable executive and business owner.", "Describe the decision, action or recommendation and its intended outcome.", "Record dependencies, data, tools, permissions and third parties.", "Define evidence, monitoring, approval and challenge expectations.", "Capture authority limits, override rights and escalation routes."])}
      <p>Complete the Governance RACI only after the group agrees the operating model. Assign one accountable role for each material decision and avoid broad shared ownership where no one can make the final call.</p>
    </div>

    <div style="break-before:page;page-break-before:always">
      <h2>6. Define evidence and control standards</h2>
      <p>Evidence should allow a competent reviewer to understand the workflow’s intended purpose, authority, operation, challenge and decisions. The evidence standard should be proportionate to the autonomy and consequence of failure.</p>
      <h3>Minimum evidence baseline</h3>${list(["Current Accountability Record and RACI.", "Approval, challenge and risk-acceptance records.", "Version, configuration and data-change history.", "Testing, monitoring and outcome evidence.", "Exception, override, incident and remediation records.", "Minutes or MI showing management review and decisions."])}
      <p>For higher-impact workflows, define independent review or validation early. It is easier to build a credible evidence trail at design and change points than to reconstruct it after an incident.</p>
    </div>

    <div style="break-before:page;page-break-before:always">
      <h2>7. Control material change and intervene safely</h2>
      <p>Use the Material AI Change-Control Template to define what counts as a material change. This may include a new model, prompt, vendor, data source, system permission, user group, decision threshold or customer-impacting outcome.</p>
      <h3>Every material change should answer</h3>${list(["What is changing, why and for whom?", "Which authority level, risk assessment and approval route applies?", "What testing and evidence are required before release?", "Which records, controls and MI must be updated?", "How will the firm pause, reverse or restrict the change if outcomes deteriorate?"])}
      <p>The Incident and Intervention Runbook should be tested in a realistic scenario. Confirm who can pause the workflow, how that decision is communicated, which customers or colleagues may be affected, and what fallback process will operate.</p>
    </div>

    <div style="break-before:page;page-break-before:always">
      <h2>8. Embed executive MI and the 90-day plan</h2>
      <p>The Executive and Board MI Template turns workshop outputs into a management cadence. Report only what helps a senior forum understand material risk, customer outcomes, control performance and decisions required.</p>
      <h3>Use the 90-day plan in three phases</h3>${list(["Days 1–30: validate inventory, ownership, authority and priority gaps.", "Days 31–60: establish controls, evidence standards, change process and intervention testing.", "Days 61–90: operate reporting, close material actions and arrange independent challenge where needed."])}
      <p>Do not treat the day-90 plan as complete merely because all templates are filled in. Completion means the agreed controls are operating, owners understand their responsibilities and the executive forum has considered unresolved risk.</p>
    </div>

    <div style="break-before:page;page-break-before:always">
      <h2>9. Warning signs and next steps</h2>
      <h3>Escalate for deeper review when you find</h3>${list(["Unclear customer or regulatory outcome ownership.", "Ability to initiate, execute or materially influence action without clear thresholds.", "Uncertain data, tool, model or third-party permissions.", "No tested intervention, fallback or incident route.", "Material errors, complaint themes or unexplained overrides.", "A disagreement between accountable owners that cannot be resolved in the workshop."])}
      <p>After the first workflow, use the outputs to set a proportionate internal standard and prioritise the next workflows. Where broader independent challenge, tailored regulation mapping or programme design is required, consider a scoped AI Accountability Diagnostic.</p>
    </div>
  `);

  await zipBundle();
  console.log(`Generated AI Accountability Starter Kit at ${root}`);
}

main().catch((error) => { console.error(error); process.exit(1); });