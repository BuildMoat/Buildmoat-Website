import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 max-w-4xl mx-auto" data-testid="text-hero-headline">
          AI is commoditising your category. Build a moat before you need one.
        </h1>
        <p className="text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto text-muted-foreground" data-testid="text-hero-description">
          We help founder-led businesses build AI-proof competitive moats by turning customers into communities competitors cannot copy.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/contact">
            <Button 
              variant="default" 
              className="text-base px-8 py-6"
              data-testid="button-hero-cta"
            >
              Book a Moat Fit Call
            </Button>
          </Link>
          <Link href="/services">
            <Button 
              variant="outline" 
              className="text-base px-8 py-6"
              data-testid="button-hero-secondary"
            >
              See Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
