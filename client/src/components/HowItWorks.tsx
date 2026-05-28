const steps = [
  {
    number: "1",
    title: "Continuous Monitoring",
    description: "AI tracks FCA, PRA, and EU developments in real time and flags what is relevant to your firm.",
    detail: null,
  },
  {
    number: "2",
    title: "Human Review & Decision Ownership",
    description: "A named compliance professional reviews each item, applies judgement, and determines the required action.",
    detail: null,
  },
  {
    number: "3",
    title: "Documented Sign-Off",
    description: "Every decision is recorded with:",
    detail: [
      "Named accountable individual",
      "Rationale for the decision",
      "Evidence of review",
    ],
  },
  {
    number: "4",
    title: "Audit-Ready Output",
    description: "You receive structured outputs, oversight packs, and a full audit trail that stands up under regulatory scrutiny.",
    detail: null,
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6">
          HOW IT WORKS
        </p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-20">
          Four steps. Every decision covered.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-background/10">
          {steps.map((step) => (
            <div key={step.number} className="bg-foreground p-10 space-y-5">
              <p className="text-5xl font-bold text-background/15">{step.number}</p>
              <h3 className="text-lg font-bold text-background leading-snug">{step.title}</h3>
              <p className="text-background/70 leading-relaxed text-sm">{step.description}</p>
              {step.detail && (
                <ul className="space-y-2 pt-1">
                  {step.detail.map((item, i) => (
                    <li key={i} className="text-sm text-background/60 pl-3 border-l border-background/20">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
