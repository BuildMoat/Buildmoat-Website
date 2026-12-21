---
name: Deployment dependency locks
description: Keep package lockfiles aligned across local development and publishing.
---

This workspace has both npm and pnpm lockfiles, plus separate lockfiles for nested app artifacts. Replit publishing can scan those nested dependencies too, so updating only the root manifest and lockfiles may leave a publish blocker.

**Why:** Publishing has blocked builds on vulnerable packages pinned in both root and nested artifact locks, even when the root app build succeeds.

**How to apply:** When dependency versions or security fixes change, inspect every package manifest and lockfile, including nested artifacts. Align the root npm and pnpm locks, update nested locks, verify resolved versions, then run the local build before asking the user to publish again.
