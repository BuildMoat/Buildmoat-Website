import { Link } from "wouter";
import { Check } from "lucide-react";

export default function PricingSection() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-widest mb-4 font-medium text-muted-foreground">
            Pricing
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Simple pricing for<br />every project.
          </h2>
          <Link href="/contact">
            <button className="text-base font-medium hover-elevate px-6 py-3" data-testid="link-pricing-contact">
              get in touch
            </button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-background p-10 border border-foreground/10">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">MOAT Blueprint Session</h3>
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-2">Strategic diagnostic, starting:</p>
                <p className="text-5xl font-bold">£4,000</p>
              </div>
              <Link href="/contact">
                <button className="w-full bg-foreground text-background py-4 font-semibold hover-elevate" data-testid="button-book-blueprint">
                  Book a call
                </button>
              </Link>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p>Clear Project Scope</p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p>Comprehensive Framework Analysis</p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p>2-week strategic diagnostic</p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p>90-day implementation roadmap</p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p>Full community architecture</p>
              </div>
            </div>
          </div>

          <div className="bg-background p-10 border border-foreground/10">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Implementation</h3>
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-2">Full community build-out:</p>
                <p className="text-5xl font-bold">Custom</p>
              </div>
              <Link href="/contact">
                <button className="w-full bg-foreground text-background py-4 font-semibold hover-elevate" data-testid="button-book-implementation">
                  Book a call
                </button>
              </Link>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p>Everything in Blueprint</p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p>Full implementation support</p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p>Ongoing strategic guidance</p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p>Community stewardship training</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">Trusted by 200+ teams worldwide.</p>
        </div>
      </div>
    </section>
  );
}
