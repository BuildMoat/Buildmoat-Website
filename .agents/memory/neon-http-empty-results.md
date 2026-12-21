---
name: Neon HTTP empty results
description: Work around empty-result and DML RETURNING behavior observed with this project's Neon HTTP driver and managed development database.
---

When adding storage operations through the current Neon HTTP driver, do not assume an empty `SELECT` or `INSERT ... RETURNING` behaves like a regular `pg` client. An empty result can arrive without the metadata Drizzle expects, and `RETURNING` can produce an empty result even when the insert succeeded. Use a count-first guard before fetching potentially absent rows, and use DML `rowCount` to distinguish an inserted row from a uniqueness conflict.

**Why:** The first assessment submission crashed when its idempotency lookup returned no rows. The same environment reported zero `RETURNING` rows for a successful first insert, which also would have skipped its report email.

**How to apply:** Use these guards for assessment lookups and lists that may be empty. When changing the database driver or environment, verify empty selects and successful/conflicting inserts before removing the workaround.
