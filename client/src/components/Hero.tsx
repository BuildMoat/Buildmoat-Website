import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="pt-40 pb-32 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-semibold leading-tight mb-8" data-testid="text-hero-headline">
          AI is commoditising your category.
        </h1>
        <h2 className="text-4xl md:text-6xl font-semibold leading-tight mb-12" data-testid="text-hero-subheadline">
          Build a moat before you need one.
        </h2>
        <p className="text-xl md:text-2xl leading-relaxed mb-16 max-w-3xl" data-testid="text-hero-description">
          We help founder-led businesses build AI-proof competitive moats by turning customers into communities competitors cannot copy.
        </p>
        <Link href="/contact">
          <Button 
            variant="default" 
            className="text-lg px-10 py-7"
            data-testid="button-hero-cta"
          >
            Book a Moat Fit Call
          </Button>
        </Link>
      </div>
    </section>
  );
}
