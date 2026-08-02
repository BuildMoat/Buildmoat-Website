const frameworks = [
  {
    name: "SM&CR",
    description:
      'Proving "Reasonable Steps" for named Senior Managers when AI makes automated or assisted decisions.',
  },
  {
    name: "Consumer Duty",
    description:
      "Demonstrating ongoing human oversight in credit scoring, pricing, and vulnerability assessments.",
  },
  {
    name: "EU AI Act & Model Risk",
    description:
      "Logging human-in-the-loop interventions, boundary breaches, and real-time model adjustments.",
  },
  {
    name: "DORA",
    description:
      "Verifying operational resilience and ICT control boundaries when third-party AI agents execute tasks.",
  },
];

export default function WhatYouGet() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p
          className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-12"
          data-testid="text-whatyouget-label"
        >
          Regulatory Scope
        </p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-end mb-16">
          <div>
            <h2
              className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight"
              data-testid="text-whatyouget-headline"
            >
              One accountability layer.<br />Multiple obligations.
            </h2>
          </div>
          <div>
            <p className="text-foreground/50 text-lg leading-relaxed">
              BuildMoat helps operationalise requirements across the regulatory
              frameworks that already govern your business.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/[0.08]">
          {frameworks.map((fw) => (
            <div
              key={fw.name}
              className="bg-background p-8 space-y-4"
              data-testid={`framework-${fw.name}`}
            >
              <p className="font-bold text-base">{fw.name}</p>
              <p className="text-foreground/55 text-sm leading-relaxed">
                {fw.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-foreground/[0.08]">
          <p className="font-mono text-xs text-foreground/35 tracking-[0.15em]">
            The rules differ. The accountability problem is the same.
          </p>
        </div>
      </div>
    </section>
  );
}
