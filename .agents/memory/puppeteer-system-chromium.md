---
name: Puppeteer browser in Replit
description: The installed Puppeteer package may not have its own downloaded Chrome in the workspace cache.
---

When using Puppeteer in this workspace, prefer the available system Chromium binary (or `CHROMIUM_PATH`) instead of assuming Puppeteer’s bundled browser cache exists.

**Why:** Puppeteer was present, but its expected cached Chrome version was missing; the Nix-provided `chromium` binary worked with the existing package.

**How to apply:** Resolve the executable from `CHROMIUM_PATH` or `which chromium`, and launch Puppeteer with that `executablePath` and `--no-sandbox`.