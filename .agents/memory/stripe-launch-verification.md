---
name: Stripe launch verification
description: Conditions required to run a safe end-to-end paid-download checkout test.
---

Run paid-download checkout tests only with credentials from the same Stripe test account as the test product, price, and webhook endpoint. Never use the live application key as a substitute: creating a session may be harmless, but completing the £495 + VAT checkout can create a real charge.

**Why:** A launch check must prove Stripe Checkout, webhook delivery, email fulfilment, signed downloads, and tax calculation together without risking a customer payment. Tax results also depend on the account's active registrations, not just `automatic_tax`.

**How to apply:** Before testing, verify test-mode authentication, the test price, a matching webhook signing secret, a reachable webhook URL, and the expected active Tax registrations. Stop before checkout if any prerequisite is missing.