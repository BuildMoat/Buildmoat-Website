import { Check } from "lucide-react";

const deliverables = [
  "Assessed in context",
  "Mapped to your obligations",
  "Signed off by a qualified individual",
  "Documented in a defensible audit trail",
];

export default function SolutionSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-solution-label">
          THE SOLUTION
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-solution-headline">
              We operate your AI compliance workflow, with accountability assigned at every step.
            </h2>
          </div>
          <div className="lg:pt-4 space-y-8">
            <p className="text-xl text-muted-foreground leading-relaxed">
              BuildMoat is not a tool you install. It is a managed compliance operation.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We combine continuous AI monitoring with named human reviewers to ensure every decision is:
            </p>
            <div className="space-y-4">
              {deliverables.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-foreground mt-0.5 flex-shrink-0" />
                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-lg font-bold text-foreground">
              No gaps. No informal decisions. No missing ownership.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
