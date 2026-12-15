---
name: Deployment dependency locks
description: Keep package lockfiles aligned across local development and publishing.
---

This workspace has both npm and pnpm lockfiles. Replit publishing ran `npm install`, so a successful pnpm install/build did not prove that publishing would resolve the same dependency versions.

**Why:** The npm lockfile pinned an older Vite and a critical vulnerable `cross-spawn` release even though the local pnpm dependency tree had a newer Vite. Publishing was blocked by the package firewall.

**How to apply:** When dependency versions or security fixes change, update both lockfiles and check the npm lockfile because the publishing installer uses it. Verify the resolved versions and run the local build before asking the user to publish again.
