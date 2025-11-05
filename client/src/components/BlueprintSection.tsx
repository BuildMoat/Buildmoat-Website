import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function BlueprintSection() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8" data-testid="text-blueprint-headline">
          The MOAT Blueprint Session
        </h2>
        
        <p className="text-xl md:text-2xl font-semibold mb-12">
          £4,000 · 2 Weeks · Leadership-Aligned
        </p>
        
        <div className="mb-12">
          <p className="text-lg md:text-xl mb-8">A focused strategic engagement to determine:</p>
          <div className="space-y-4 text-lg md:text-xl text-muted-foreground">
            <p>Whether community can be your moat</p>
            <p>What shape that community should take</p>
            <p>Where identity and loyalty are already forming</p>
            <p>How to activate it in the next 90 days</p>
          </div>
        </div>

        <div className="mb-12 pt-8 border-t border-foreground/10">
          <p className="text-lg md:text-xl font-semibold mb-6">Outcome:</p>
          <p className="text-lg md:text-xl">
            A clear, confident, board-ready plan for building your competitive moat.
          </p>
        </div>

        <Link href="/contact">
          <button className="group flex items-center gap-3 bg-foreground text-background px-8 py-5 text-lg font-semibold hover-elevate" data-testid="button-book-moat-call">
            <span>Book a Moat Fit Call</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </Link>
      </div>
    </section>
  );
}
