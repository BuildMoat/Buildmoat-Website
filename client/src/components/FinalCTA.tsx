import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function FinalCTA() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-foreground text-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Ready to Build Your Moat?
        </h2>
        <p className="text-lg md:text-xl mb-12 opacity-90 max-w-2xl mx-auto">
          Book a Moat Fit Call to discover if community can become your competitive advantage.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/contact">
            <Button 
              variant="secondary" 
              className="text-base px-10 py-7"
              data-testid="button-final-cta"
            >
              Book a Moat Fit Call
            </Button>
          </Link>
          <Link href="/services">
            <Button 
              variant="outline" 
              className="text-base px-10 py-7 bg-transparent border-background text-background hover:bg-background/10"
              data-testid="button-final-secondary"
            >
              View Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
