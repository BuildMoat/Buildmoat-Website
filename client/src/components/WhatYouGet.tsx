const frameworks = [
  {
    name: "SM&CR",
    description:
      "Named Senior Managers remain personally accountable for AI-assisted decisions. BuildMoat creates the evidence to demonstrate reasonable steps.",
  },
  {
    name: "Consumer Duty",
    description:
      "Firms must evidence oversight of customer outcomes influenced by automated systems. BuildMoat captures who reviewed what, and when.",
  },
  {
    name: "EU AI Act",
    description:
      "High-risk AI systems require documented human oversight and operating parameters. The two-layer architecture directly addresses Articles 9, 14, and 17.",
  },
  {
    name: "DORA",
    description:
      "Firms must maintain governance and oversight of AI systems under ICT risk obligations. BuildMoat provides the contemporaneous record.",
  },
];

export default function WhatYouGet() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-end mb-16">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whatyouget-label">
              REGULATORY SCOPE
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-whatyouget-headline">
              The obligation changes by jurisdiction. The accountability gap does not.
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="text-lg text-muted-foreground leading-relaxed">
              BuildMoat's evidence architecture is regime-agnostic. The frameworks below are the current scope, not the ceiling.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/10">
          {frameworks.map((fw) => (
            <div key={fw.name} className="bg-background p-8 space-y-3" data-testid={`framework-${fw.name}`}>
              <h3 className="text-base font-bold">{fw.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{fw.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
