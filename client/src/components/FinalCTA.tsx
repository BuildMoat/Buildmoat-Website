import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8" data-testid="text-finalcta-headline">
          Know who's accountable before the regulator asks.
        </h2>
        <div className="space-y-4 text-xl text-background/70 leading-relaxed mb-12 max-w-2xl" data-testid="text-finalcta-description">
          <p>When the FCA reviews your AI-driven decisions, the question will not be what tool you used.</p>
          <p>It will be:</p>
          <p className="text-background font-bold text-2xl">Who reviewed this, and can they justify it?</p>
          <p>We make sure that answer exists, is documented, and holds up under scrutiny.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-background text-foreground font-medium px-8 py-6 text-base group"
              data-testid="button-book-assessment"
            >
              Book Accountability Review
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
