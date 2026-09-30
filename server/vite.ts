import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer, createLogger } from "vite";
import { type Server } from "http";
import viteConfig from "../vite.config";
import { nanoid } from "nanoid";
import { APP_SHELL_PATHS, PATH_REDIRECTS, PUBLIC_SNAPSHOT_PATHS } from "../shared/siteIndex";

// ─── Route-specific meta tags injected server-side for reliable crawler indexing ───
const BASE_URL = "https://buildmoat.co.uk";

interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogUrl: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  "/resources/ai-accountability-starter-kit": {
    title: "AI Accountability Starter Kit for Financial Services | BuildMoat",
    description:
      "A practical governance toolkit for financial-services teams defining AI authority, accountability, evidence, change controls and intervention for material workflows.",
    canonical: `${BASE_URL}/resources/ai-accountability-starter-kit`,
    ogTitle: "AI Accountability Starter Kit | BuildMoat",
    ogDescription:
      "Define authority, ownership, evidence and intervention for a priority AI-enabled workflow.",
    ogImage: `${BASE_URL}/og-image.png`,
    ogUrl: `${BASE_URL}/resources/ai-accountability-starter-kit`,
  },
  "/smf-diagnostic": {
    title: "SMF16 & SMF17 AI Accountability Diagnostic — SM&CR Evidence Assessment | BuildMoat",
    description:
      "Free 6-pillar AI governance diagnostic for SMF16, SMF17, MLROs and CROs. Assess your firm's SM&CR AI evidence architecture in under 5 minutes. Instant anonymised score — no identity required until you choose to receive the full report.",
    canonical: `${BASE_URL}/smf-diagnostic`,
    ogTitle: "SMF16 & SMF17 AI Accountability Diagnostic | BuildMoat",
    ogDescription:
      "Is your firm's AI evidence record defensible under SM&CR? Take the free 6-pillar diagnostic built for SMF16, SMF17, MLROs and CROs. Instant score in under 5 minutes.",
    ogImage: `${BASE_URL}/smf-diagnostic-og.png`,
    ogUrl: `${BASE_URL}/smf-diagnostic`,
  },
};

function injectNoIndex(html: string): string {
  const tag = '<meta name="robots" content="noindex, nofollow">';
  if (/<meta name="robots"[^>]*>/i.test(html)) {
    return html.replace(/<meta name="robots"[^>]*>/i, tag);
  }
  return html.replace("</head>", `  ${tag}\n  </head>`);
}

function escapeAttribute(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/**
 * Injects route-specific <title> and <meta> tags into the HTML string so that
 * crawlers (Googlebot, LinkedIn, Slack) see correct values without executing JS.
 */
function injectRouteMeta(html: string, url: string): string {
  // Strip query string / hash to match route map keys
  const pathname = url.split("?")[0].split("#")[0].replace(/\/$/, "") || "/";
  const meta = ROUTE_META[pathname];
  if (!meta) {
    return APP_SHELL_PATHS.includes(pathname) ? injectNoIndex(html) : html;
  }

  // Replace <title>
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttribute(meta.title)}</title>`);

  // Replace <meta name="title"> if present
  html = html.replace(
    /<meta name="title"[^>]*>/,
    `<meta name="title" content="${escapeAttribute(meta.title)}">`,
  );

  // Replace <meta name="description">
  html = html.replace(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${escapeAttribute(meta.description)}">`,
  );

  // Replace canonical <link>
  html = html.replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${escapeAttribute(meta.canonical)}">`,
  );

  // Replace OG tags
  const ogReplacements: Record<string, string> = {
    "og:title": meta.ogTitle,
    "og:description": meta.ogDescription,
    "og:url": meta.ogUrl,
    "og:image": meta.ogImage,
  };
  for (const [prop, content] of Object.entries(ogReplacements)) {
    html = html.replace(
      new RegExp(`<meta (?:property|name)="${prop}"[^>]*>`, "g"),
      `<meta property="${prop}" content="${escapeAttribute(content)}">`,
    );
  }

  // Replace Twitter card tags
  const twitterReplacements: Record<string, string> = {
    "twitter:title": meta.ogTitle,
    "twitter:description": meta.ogDescription,
    "twitter:url": meta.ogUrl,
  };
  for (const [prop, content] of Object.entries(twitterReplacements)) {
    html = html.replace(
      new RegExp(`<meta (?:property|name)="${prop}"[^>]*>`, "g"),
      `<meta name="${prop}" content="${escapeAttribute(content)}">`,
    );
  }

  return html;
}

const viteLogger = createLogger();

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      },
    },
    server: serverOptions,
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html",
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`,
      );
      let page = await vite.transformIndexHtml(url, template);
      page = injectRouteMeta(page, url);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(import.meta.dirname, "public");

  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  app.use((req, res, next) => {
    const redirect = PATH_REDIRECTS[req.path];
    if (redirect && (req.method === "GET" || req.method === "HEAD")) {
      const queryIndex = req.originalUrl.indexOf("?");
      const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : "";
      res.redirect(301, `${redirect}${query}`);
      return;
    }
    next();
  });

  app.use(express.static(distPath, { index: false, redirect: false }));

  // Serve generated page snapshots directly; keep only transactional and
  // authenticated routes on the client-rendered app shell.
  const indexPath = path.resolve(distPath, "index.html");
  app.use("*", (req, res) => {
    let pathname: string;
    try {
      pathname = decodeURIComponent(new URL(req.originalUrl, "http://localhost").pathname)
        .replace(/\/+$/, "") || "/";
    } catch {
      res.status(400).end();
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.status(404).end();
      return;
    }
    if (pathname === "/api" || pathname.startsWith("/api/")) {
      res.status(404).json({ message: "Not found" });
      return;
    }

    try {
      const pagePath = path.resolve(distPath, `.${pathname}`, "index.html");
      const relativePath = path.relative(distPath, pagePath);
      const isWithinPublicDirectory =
        relativePath !== "" &&
        !relativePath.startsWith("..") &&
        !path.isAbsolute(relativePath);

      if (
        isWithinPublicDirectory &&
        PUBLIC_SNAPSHOT_PATHS.includes(pathname) &&
        fs.existsSync(pagePath)
      ) {
        res.type("html").sendFile(pagePath);
        return;
      }

      if (APP_SHELL_PATHS.includes(pathname)) {
        const html = injectNoIndex(fs.readFileSync(indexPath, "utf-8"));
        res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
        return;
      }

      res
        .status(404)
        .type("html")
        .send(
          '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Page not found | BuildMoat</title></head><body><main><h1>Page not found</h1><p>The page you requested does not exist.</p><a href="/">Return to BuildMoat</a></main></body></html>',
        );
    } catch (error) {
      res.status(500).type("text").send("Unable to load this page.");
    }
  });
}
