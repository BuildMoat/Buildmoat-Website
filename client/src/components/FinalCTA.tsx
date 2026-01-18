import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function FinalCTA() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-foreground text-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6" data-testid="text-finalcta-headline">
          Ready to Build Human Infrastructure?
        </h2>
        <p className="text-lg md:text-xl mb-10 text-background/80 max-w-2xl mx-auto" data-testid="text-finalcta-description">
          Most enterprises waste months debating AI strategy while adoption stays at 15%.
          <br />
          We can diagnose your gaps in 30 minutes.
        </p>
        
        <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
          <Button 
            size="lg"
            className="bg-background text-foreground font-semibold rounded-full px-8 py-6 text-lg mb-8"
            data-testid="button-book-assessment"
          >
            Book Your Assessment →
          </Button>
        </a>
        
        <div className="pt-6">
          <p className="text-background/60 mb-4" data-testid="text-finalcta-notready">
            Not ready yet?
          </p>
          <Link href="/framework">
            <Button 
              variant="outline" 
              size="lg"
              className="border-background/40 text-background bg-transparent font-semibold rounded-full"
              data-testid="button-download-framework-cta"
            >
              Download The MOAT Framework →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
