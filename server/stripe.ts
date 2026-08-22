import Stripe from "stripe";

function useTestStripeAccount() {
  // Development must never fall back to the live account. This keeps local
  // checkout tests safe even when both live and test secrets are configured.
  return process.env.NODE_ENV !== "production";
}

export function getStripeSecretKey() {
  const testMode = useTestStripeAccount();
  return testMode
    ? process.env.STRIPE_TEST_SECRET_KEY
    : process.env.STRIPE_SECRET_KEY;
}

export function getStripeWebhookSecret() {
  const testMode = useTestStripeAccount();
  return testMode
    ? process.env.STRIPE_TEST_WEBHOOK_SECRET
    : process.env.STRIPE_WEBHOOK_SECRET;
}

export function getStripeClient(): Stripe {
  const testMode = useTestStripeAccount();
  const secretKey = getStripeSecretKey();
  if (!secretKey) {
    throw new Error(
      `${testMode ? "STRIPE_TEST_SECRET_KEY" : "STRIPE_SECRET_KEY"} is not configured. ` +
      "Get your key from https://dashboard.stripe.com/apikeys and add it as a secret."
    );
  }

  if (testMode && !/^(sk|rk)_test_/.test(secretKey)) {
    throw new Error(
      "STRIPE_TEST_SECRET_KEY must be a Stripe test-mode key. " +
      "Development checkout is blocked to prevent a live charge."
    );
  }

  return new Stripe(secretKey);
}
