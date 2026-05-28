const features = [
  {
    title: "Named accountability for every AI decision",
    description: "Every output has a documented owner aligned to SM&CR expectations.",
  },
  {
    title: "Defensible audit trails",
    description: "Clear evidence of what was reviewed, decided, and why.",
  },
  {
    title: "Faster audit readiness",
    description: "Move from reactive preparation to continuous audit readiness.",
  },
  {
    title: "Operational capacity without hiring",
    description: "We run the workflow so your team can focus on judgement and strategy.",
  },
  {
    title: "Human sign-off, not blind automation",
    description: "Nothing is actioned without qualified oversight.",
  },
];

export default function WhatYouGet() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whatyouget-label">
          WHAT YOU GET
        </p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-20" data-testid="text-whatyouget-headline">
          Built for audit. Designed for accountability.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10">
          {features.map((feature, index) => (
            <div key={index} className="bg-background p-8 space-y-3" data-testid={`whatyouget-feature-${index}`}>
              <h3 className="text-base font-bold leading-snug">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
