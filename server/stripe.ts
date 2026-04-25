import Stripe from "stripe";

export function getStripeClient(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error(
      "STRIPE_SECRET_KEY is not configured. " +
      "Get your key from https://dashboard.stripe.com/apikeys and add it as a secret."
    );
  }
  return new Stripe(secretKey);
}
