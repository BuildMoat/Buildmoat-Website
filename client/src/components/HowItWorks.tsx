const steps = [
  {
    number: "1",
    title: "Map accountability",
    description: "Identify every AI workflow operating across the firm and assign clear ownership under existing regulatory structures.",
  },
  {
    number: "2",
    title: "Create governance evidence",
    description: "Material outputs are reviewed by a named compliance lead. Governance decisions are approved by the responsible Senior Manager.",
  },
  {
    number: "3",
    title: "Maintain continuous oversight",
    description: "BuildMoat continuously reconciles AI activity against your governance framework so accountability gaps are identified before they become regulatory problems.",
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
          Three steps. Every decision covered.
        </h2>

        <div className="grid md:grid-cols-3 gap-px bg-background/10">
          {steps.map((step) => (
            <div key={step.number} className="bg-foreground p-10 space-y-5">
              <p className="text-5xl font-bold text-background/15">{step.number}</p>
              <h3 className="text-lg font-bold text-background leading-snug">{step.title}</h3>
              <p className="text-background/70 leading-relaxed text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
