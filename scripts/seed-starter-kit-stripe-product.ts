import { getStripeClient } from "../server/stripe";

const PRODUCT_KEY = "ai-accountability-starter-kit";

async function main() {
  const stripe = getStripeClient();
  const existing = await stripe.products.search({
    query: `metadata["buildmoat_product_key"]:"${PRODUCT_KEY}"`,
  });

  const product = existing.data[0] || await stripe.products.create({
    name: "AI Accountability Starter Kit",
    description: "A practical governance pack for material AI-enabled workflows.",
    metadata: {
      buildmoat_product_key: PRODUCT_KEY,
      delivery: "protected-digital-bundle",
    },
  });

  const prices = await stripe.prices.list({ product: product.id, active: true, limit: 100 });
  const price = prices.data.find((candidate) =>
    candidate.currency === "gbp" &&
    candidate.unit_amount === 49500 &&
    candidate.type === "one_time",
  ) || await stripe.prices.create({
    product: product.id,
    unit_amount: 49500,
    currency: "gbp",
    tax_behavior: "exclusive",
    metadata: { buildmoat_product_key: PRODUCT_KEY },
  });

  console.log(JSON.stringify({ productId: product.id, priceId: price.id }));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});