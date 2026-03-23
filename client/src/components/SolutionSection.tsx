const steps = [
  {
    number: "01",
    title: "AI continuously tracks regulatory changes",
    description: "FCA, PRA, EU updates surfaced in real time, before they become risks.",
  },
  {
    number: "02",
    title: "Human champions review and validate",
    description: "Named professionals ensure context, judgement, and SM&CR accountability.",
  },
  {
    number: "03",
    title: "Structured outputs delivered to your team",
    description: "Alerts, evidence packs, clear audit trails, ready for board reporting and reviews.",
  },
];

export default function SolutionSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-solution-label">
          THE SOLUTION
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-solution-headline">
              A managed hybrid service. Not software you run yourself.
            </h2>
          </div>
          <div className="lg:pt-4">
            <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-solution-body">
              BuildMoat operates the entire workflow.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-foreground/10">
          {steps.map((step) => (
            <div key={step.number} className="bg-background p-10 space-y-4">
              <p className="text-4xl font-bold text-foreground/15">{step.number}</p>
              <h3 className="text-lg font-bold leading-snug">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
