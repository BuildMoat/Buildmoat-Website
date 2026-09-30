---
name: Crawler-visible page HTML
description: Why indexed marketing and resource pages must include rendered content and route metadata in production HTML.
---

Keep every indexable public page readable in its initial production HTML. Do not rely only on client-side rendering or React effects for page content and metadata; search engines and AI crawlers may not execute the app bundle.

**Why:** Production inspection showed that marketing routes returned an empty React root and shared homepage metadata to plain HTML clients. Build-time route snapshots provide readable page content, route-specific metadata and structured data while preserving client hydration.

**How to apply:** Add new canonical public pages to the shared public-route manifest, ensure the page provides its own SEO title, description and canonical URL, and verify it through the production build’s route and hydration checks. Keep authenticated and transactional routes out of the sitemap and noindex them.