import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8" data-testid="text-finalcta-headline">
          Ready to Build Human Infrastructure?
        </h2>
        <p className="text-xl md:text-2xl text-background/70 leading-relaxed mb-12 max-w-2xl" data-testid="text-finalcta-description">
          Most enterprises waste months debating AI strategy while adoption stays at 15%. We can diagnose your gaps in 30 minutes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
            <Button 
              size="lg"
              className="bg-background text-foreground font-medium px-8 py-6 text-base group"
              data-testid="button-book-assessment"
            >
              Book Your Assessment
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>
        
        <div className="pt-12 border-t border-background/20">
          <p className="text-background/50 mb-4 text-sm font-medium tracking-wide" data-testid="text-finalcta-notready">
            NOT READY YET?
          </p>
          <Link href="/framework" className="inline-flex items-center text-background text-lg font-medium group" data-testid="button-download-framework-cta">
            Download The MOAT Framework
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
