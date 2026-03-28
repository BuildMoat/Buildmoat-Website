import { CheckCircle2 } from "lucide-react";

export default function WhoWeWorkWith() {
  const fitCriteria = [
    "AI is in use but ownership of decisions is unclear",
    "Your compliance team is carrying informal decision risk",
    "You need an audit trail that holds under FCA review",
    "Your AI initiatives are slowing because nobody wants to own the risk",
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whoweworkwith-label">
              WHO IT'S FOR
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-whoweworkwith-headline">
              For firms already using AI, but without defined accountability.
            </h2>
          </div>

          <div className="lg:pt-8">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whoweworkwith-fit">
              YOU ARE A FIT IF:
            </p>
            <div className="space-y-5">
              {fitCriteria.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 pb-5 border-b border-foreground/8 last:border-0 last:pb-0"
                  data-testid={`whoweworkwith-criteria-${index}`}
                >
                  <CheckCircle2 className="w-5 h-5 text-foreground mt-0.5 flex-shrink-0" />
                  <p className="text-lg leading-snug">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
