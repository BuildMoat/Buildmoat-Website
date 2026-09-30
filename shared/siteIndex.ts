import { RESOURCE_DEFINITIONS } from "./resourceContent";

const PRODUCT_PAGE_IDS = [
  "ai-literacy-toolkit",
  "grc-career-playbook",
  "smf16-smf17-playbook",
  "reasonable-steps-evidence-pack",
  "sar-aml-quality-pack",
  "smf-mlro-pain-point-library",
];

const STATIC_PUBLIC_PATHS = [
  "/",
  "/about",
  "/contact",
  "/resources",
  "/moat-framework",
  "/platform",
  "/solutions",
  "/ai-adoption-sprint",
  "/guides/ai-adoption-office",
  "/guides/agent-productionization",
  "/guides/new-economic-moats",
  "/guides/accountability-gap",
  "/ai-skills-mapper",
  "/assessment",
  "/smf-diagnostic",
  "/integrations",
  "/privacy",
  "/terms",
  "/resources/ai-accountability-starter-kit",
];

export const PUBLIC_SNAPSHOT_PATHS = [
  ...STATIC_PUBLIC_PATHS,
  ...RESOURCE_DEFINITIONS.map((resource) => resource.path),
  ...PRODUCT_PAGE_IDS.map((id) => `/resources/products/${id}`),
];

export const PUBLIC_SITEMAP_PATHS = PUBLIC_SNAPSHOT_PATHS;

export const APP_SHELL_PATHS = [
  "/resources/success",
  "/resources/ai-accountability-starter-kit/thank-you",
  "/login",
  "/forgot-password",
  "/reset-password",
  "/admin",
  "/admin/inbox",
  "/admin/product",
];

export const PATH_REDIRECTS: Record<string, string> = {
  "/Platform": "/platform",
  "/Solutions": "/solutions",
  "/self-assessment": "/assessment",
};