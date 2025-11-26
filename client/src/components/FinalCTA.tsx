import { Link } from "wouter";

export default function FinalCTA() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-foreground text-background">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
          Ready to build a community moat<br />around your product?
        </h2>
        <p className="text-lg md:text-xl mb-12 text-background/80 max-w-2xl mx-auto">
          Book a Moat Fit Call to discover how community-led competitive advantage can protect your product in the AI era.
        </p>
        <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
          <button 
            className="bg-background text-foreground px-10 py-5 text-base font-semibold hover-elevate rounded-full"
            data-testid="button-final-cta"
          >
            Book Moat Audit Session
          </button>
        </a>
      </div>
    </section>
  );
}
