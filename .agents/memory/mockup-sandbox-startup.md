---
name: Mockup sandbox startup
description: Startup requirement for a newly created mockup sandbox artifact.
---

A newly created mockup sandbox may have its package manifest but no local dependencies. Run `npm install` from `artifacts/mockup-sandbox/` before restarting its component preview workflow; otherwise the workflow can fail with `vite: command not found`.

**Why:** The sandbox has an isolated package installation rather than relying on the main app's `node_modules`.

**How to apply:** After creating the mockup sandbox artifact, verify its local Vite binary exists before placing live preview frames on the canvas.
