---
name: Paid download access
description: Security boundary for delivering purchased BuildMoat digital resources.
---

Paid digital-resource files must remain outside the public static tree and be served only by the protected download endpoint. Browser and email links use a signed access token that expires after seven days; they must never expose a reusable raw Stripe Checkout Session ID as the download credential.

**Why:** A Checkout Session ID placed in a persistent success or email URL becomes a transferable bearer credential and can expose the full paid bundle indefinitely.

**How to apply:** When adding a paid resource, add its files to the private paid-resource directory and register it in the protected resource configuration. Keep entitlement checks tied to a successfully paid Stripe session and preserve durable order/fulfilment records for webhook retries.