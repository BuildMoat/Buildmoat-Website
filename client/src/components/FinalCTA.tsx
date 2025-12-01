import { Link } from "wouter";

export default function FinalCTA() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-foreground text-background">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
          Ready to build what<br />AI can't copy?
        </h2>
        <p className="text-lg md:text-xl mb-12 text-background/80 max-w-2xl mx-auto">
          Book an AI Defensibility Diagnostic to uncover where your business is exposed and what will protect it.
        </p>
        <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
          <button 
            className="bg-background text-foreground px-10 py-5 text-base font-semibold hover-elevate rounded-full"
            data-testid="button-final-cta"
          >
            Book Your Diagnostic
          </button>
        </a>
      </div>
    </section>
  );
}
