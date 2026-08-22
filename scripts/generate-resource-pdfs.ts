import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import puppeteer from "puppeteer";
import { RESOURCE_DEFINITIONS, type ResourceSection } from "../shared/resourceContent";

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  }[character] || character));

function renderSection(section: ResourceSection) {
  const paragraphs = (section.paragraphs || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
  const bullets = section.bullets?.length
    ? `<ul>${section.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
    : "";
  const numbered = section.numbered?.length
    ? `<ol>${section.numbered.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`
    : "";
  const table = section.table
    ? `<div class="table-wrap"><table><thead><tr>${section.table.headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead><tbody>${section.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
    : "";
  return `<section><h2>${escapeHtml(section.heading)}</h2>${paragraphs}${bullets}${numbered}${table}</section>`;
}

function renderDocument(resource: (typeof RESOURCE_DEFINITIONS)[number]) {
  const sections = resource.sections.map(renderSection).join("");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <style>
    @page { size: A4; margin: 18mm 16mm 18mm; }
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #081B2F; font-size: 10.5pt; line-height: 1.55; }
    header { border-bottom: 1px solid #C4CCD8; padding-bottom: 16px; margin-bottom: 30px; }
    .brand { font-size: 11pt; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
    .type { color: #6B7280; font-size: 8.5pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; margin: 20px 0 9px; }
    h1 { font-size: 28pt; line-height: 1.1; letter-spacing: -.04em; margin: 0 0 12px; max-width: 90%; }
    .subtitle { color: #6B7280; font-size: 14pt; line-height: 1.4; margin: 0; max-width: 88%; }
    .meta { color: #6B7280; font-size: 9pt; margin-top: 15px; }
    section { margin: 0 0 25px; page-break-inside: avoid; }
    h2 { font-size: 16pt; line-height: 1.2; margin: 0 0 11px; letter-spacing: -.02em; }
    p { margin: 0 0 11px; }
    li { margin: 0 0 7px; }
    ul, ol { padding-left: 22px; margin: 0 0 10px; }
    .table-wrap { overflow: hidden; border: 1px solid #C4CCD8; margin-top: 12px; }
    table { border-collapse: collapse; width: 100%; font-size: 8.2pt; }
    th { background: #F3F4F7; font-weight: 700; text-align: left; }
    td, th { vertical-align: top; padding: 8px; border-right: 1px solid #C4CCD8; border-bottom: 1px solid #C4CCD8; }
    tr:last-child td { border-bottom: 0; }
    td:last-child, th:last-child { border-right: 0; }
    footer { margin-top: 30px; border-top: 1px solid #C4CCD8; padding-top: 14px; color: #6B7280; font-size: 8.5pt; }
  </style>
</head>
<body>
  <header>
    <div class="brand">BuildMoat</div>
    <div class="type">${escapeHtml(resource.type)}</div>
    <h1>${escapeHtml(resource.title)}</h1>
    <p class="subtitle">${escapeHtml(resource.subtitle)}</p>
    <p class="meta">${escapeHtml(resource.duration)} · BuildMoat executive resource</p>
  </header>
  <main>${sections}</main>
  <footer>
    This resource provides practical governance guidance for discussion and planning. It is not legal advice, an audit, regulatory certification, a compliance score or a substitute for your firm’s own legal, regulatory, risk and governance decisions.
  </footer>
</body>
</html>`;
}

async function main() {
  const outputDirectory = path.resolve(process.cwd(), "attached_assets");
  const chromiumPath = process.env.CHROMIUM_PATH || execFileSync("which", ["chromium"], { encoding: "utf8" }).trim();
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: chromiumPath,
    args: ["--no-sandbox"],
  });
  try {
    for (const resource of RESOURCE_DEFINITIONS) {
      const page = await browser.newPage();
      await page.setContent(renderDocument(resource), { waitUntil: "networkidle0" });
      await page.pdf({
        path: path.join(outputDirectory, resource.pdfFilename),
        format: "A4",
        printBackground: true,
        margin: { top: "18mm", right: "16mm", bottom: "18mm", left: "16mm" },
      });
      await page.close();
      console.log(`Generated ${resource.pdfFilename}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});