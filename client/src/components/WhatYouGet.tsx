const frameworks = [
  {
    name: "SM&CR",
    description: "Named Senior Managers remain accountable for decisions made under their remit, including AI-enabled operations.",
  },
  {
    name: "Consumer Duty",
    description: "Firms must evidence oversight of customer outcomes influenced by automated systems.",
  },
  {
    name: "EU AI Act",
    description: "High-risk AI systems require documented human oversight and governance controls.",
  },
  {
    name: "DORA",
    description: "Firms must maintain accountability for technology risk, operational resilience, and third-party AI dependencies.",
  },
];

export default function WhatYouGet() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-20">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whatyouget-label">
              THE DIFFERENCE
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-whatyouget-headline">
              Most RegTech platforms monitor regulation. BuildMoat evidences accountability.
            </h2>
          </div>
          <div className="lg:pt-12 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p className="text-foreground font-bold text-xl">That difference matters.</p>
            <p>Regulators do not ask whether your platform generated alerts.</p>
            <p>They ask whether a named individual exercised oversight and can prove it.</p>
            <p className="text-foreground font-semibold">BuildMoat creates the evidence layer behind that answer.</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-8">
            THE REGULATORY REALITY
          </p>
          <p className="text-xl font-semibold text-foreground mb-2">Every major regulatory framework now converges on the same principle:</p>
          <p className="text-2xl font-bold text-foreground mb-12">Human accountability for automated decision-making.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/10">
            {frameworks.map((fw) => (
              <div key={fw.name} className="bg-background p-8 space-y-3" data-testid={`framework-${fw.name}`}>
                <h3 className="text-base font-bold">{fw.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{fw.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-muted-foreground text-sm">The terminology changes. The obligation does not.</p>
        </div>
      </div>
    </section>
  );
}
