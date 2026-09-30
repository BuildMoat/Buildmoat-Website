import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import puppeteer from "puppeteer";
import { preview } from "vite";
import { PUBLIC_SNAPSHOT_PATHS, PUBLIC_SITEMAP_PATHS } from "../shared/siteIndex";

const outputDirectory = path.resolve("dist/public");
const previewPort = 4178;
const previewUrl = `http://127.0.0.1:${previewPort}`;

const socialImageHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <style>
      * { box-sizing: border-box; }
      html, body { margin: 0; width: 1200px; height: 630px; }
      body {
        display: flex;
        align-items: center;
        background: #101d2d;
        color: #f7f5ef;
        font-family: Arial, Helvetica, sans-serif;
      }
      main { width: 100%; padding: 72px 84px; position: relative; overflow: hidden; }
      .glow {
        position: absolute; width: 460px; height: 460px; right: -80px; top: 80px;
        border: 1px solid rgba(137, 190, 202, .24); border-radius: 50%;
        box-shadow: 0 0 0 54px rgba(137, 190, 202, .035), 0 0 0 108px rgba(137, 190, 202, .025);
      }
      .brand { display: flex; align-items: center; gap: 14px; margin-bottom: 62px; }
      .mark { width: 34px; height: 34px; border: 2px solid #a9d5db; transform: rotate(45deg); }
      .name { font-size: 24px; font-weight: 700; letter-spacing: .02em; }
      .eyebrow { color: #a9d5db; font-size: 16px; letter-spacing: .19em; text-transform: uppercase; margin-bottom: 22px; }
      h1 { font-size: 64px; line-height: 1.04; letter-spacing: -.045em; max-width: 790px; margin: 0 0 24px; }
      p { color: #c8d0d4; font-size: 24px; line-height: 1.4; max-width: 735px; margin: 0; }
      .rule { height: 3px; width: 72px; background: #a9d5db; margin-top: 34px; }
    </style>
  </head>
  <body>
    <main>
      <div class="glow"></div>
      <div class="brand"><span class="mark"></span><span class="name">BuildMoat</span></div>
      <div class="eyebrow">Runtime control for autonomous AI</div>
      <h1>Deploy AI agents with control.</h1>
      <p>Live guardrails, intervention and evidence for regulated financial services.</p>
      <div class="rule"></div>
    </main>
  </body>
</html>`;

function xmlEscape(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function sitemapXml() {
  const entries = PUBLIC_SITEMAP_PATHS.map(
    (route) => `  <url><loc>https://buildmoat.co.uk${xmlEscape(route)}</loc></url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
}

async function waitForPreview() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(previewUrl);
      if (response.ok) return;
    } catch {
      // The preview server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Vite preview did not become available at ${previewUrl}`);
}

async function main() {
  process.env.NODE_ENV = "production";
  await fs.mkdir(outputDirectory, { recursive: true });

  const previewServer = await preview({
    preview: { host: "127.0.0.1", port: previewPort, strictPort: true },
  });
  const chromiumPath = process.env.CHROMIUM_PATH || execFileSync("which", ["chromium"], { encoding: "utf8" }).trim();
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: chromiumPath,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    await waitForPreview();

    for (const route of PUBLIC_SNAPSHOT_PATHS) {
      const page = await browser.newPage();
      try {
        await page.goto(`${previewUrl}${route}`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForSelector("#root h1", { timeout: 20000 });
        await page.waitForFunction(
          () => Boolean(document.head.querySelector('script[data-route-seo-schema="true"]')),
          { timeout: 10000 },
        );
        await page.waitForFunction(
          (expectedPath) => {
            const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
            return canonical && new URL(canonical.href).pathname === expectedPath;
          },
          { timeout: 10000 },
          route,
        );

        const rendered = await page.evaluate(() => ({
          title: document.title,
          h1: document.querySelector("#root h1")?.textContent?.trim() || "",
          description: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content || "",
        }));
        if (!rendered.h1 || !rendered.description) {
          throw new Error(`Missing heading or description for ${route}`);
        }

        const routeDirectory = path.join(outputDirectory, ...route.split("/").filter(Boolean));
        await fs.mkdir(routeDirectory, { recursive: true });
        await fs.writeFile(path.join(routeDirectory, "index.html"), await page.content(), "utf8");
        console.log(`Prerendered ${route}: ${rendered.title}`);
      } finally {
        await page.close();
      }
    }

    const imagePage = await browser.newPage();
    await imagePage.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await imagePage.setContent(socialImageHtml, { waitUntil: "load" });
    await imagePage.screenshot({ path: path.join(outputDirectory, "og-image.png"), type: "png" });
    await imagePage.close();

    await fs.writeFile(path.join(outputDirectory, "sitemap.xml"), sitemapXml(), "utf8");

    // Reopen the snapshots through the production-like preview and fail the build
    // if React cannot hydrate their captured markup cleanly.
    for (const route of PUBLIC_SNAPSHOT_PATHS) {
      const page = await browser.newPage();
      const hydrationErrors: string[] = [];
      page.on("console", (message) => {
        const text = message.text();
        if (/hydration|did not match|server rendered html/i.test(text)) hydrationErrors.push(text);
      });
      try {
        await page.goto(`${previewUrl}${route}`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForSelector("#root h1", { timeout: 20000 });
        if (hydrationErrors.length) {
          throw new Error(`Hydration error on ${route}: ${hydrationErrors[0]}`);
        }
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
    await previewServer.close();
  }
}

main().catch((error) => {
  console.error("[prerender] Failed to create crawlable page snapshots:", error);
  process.exitCode = 1;
});