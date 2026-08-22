---
name: Stripe launch verification
description: Conditions required to run a safe end-to-end paid-download checkout test.
---

Run paid-download checkout tests only with credentials from the same Stripe test account as the test product, price, and webhook endpoint. Never use the live application key as a substitute: creating a session may be harmless, but completing the £495 checkout can create a real charge.

**Why:** A launch check must prove Stripe Checkout, webhook delivery, email fulfilment, and signed downloads together without risking a customer payment. Tax is only part of the check when the business has an applicable registration; when the owner confirms no tax is required, checkout must not enable automatic tax or advertise VAT.

**How to apply:** Before testing, verify test-mode authentication, the test price, a matching webhook signing secret, and a reachable webhook URL. If tax applies, also verify the expected active Tax registrations; otherwise keep tax disabled and show the tax-inclusive total.