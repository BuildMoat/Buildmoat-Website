const sectors = [
  {
    label: "Credit & Lending",
    desc: "Evidence AI involvement in creditworthiness, affordability and lending decisions.",
  },
  {
    label: "Fraud & Financial Crime",
    desc: "Capture oversight across AI-assisted detection, investigation and escalation.",
  },
  {
    label: "Customer Outcomes",
    desc: "Demonstrate appropriate oversight where AI influences customer decisions.",
  },
  {
    label: "Investment & Wealth",
    desc: "Evidence governance around AI-assisted research, recommendations and portfolio workflows.",
  },
  {
    label: "Operations",
    desc: "Create accountability around AI embedded in regulated business processes.",
  },
  {
    label: "AI Agents",
    desc: "Monitor systems that can reason, use tools and take actions with increasing autonomy.",
  },
];

export default function WhoWeWorkWith() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.2em] text-background/35 uppercase mb-12" data-testid="text-whoweworkwith-label">
          Built For
        </p>

        <div className="mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight mb-4 max-w-xl"
            data-testid="text-whoweworkwith-headline"
          >
            AI accountability where decisions have consequences.
          </h2>
          <p className="text-background/45 text-lg">
            BuildMoat helps firms govern AI across:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-background/[0.07]">
          {sectors.map((sector) => (
            <div key={sector.label} className="bg-foreground p-8 space-y-4">
              <p className="font-mono text-[10px] tracking-[0.15em] text-background/40 uppercase">
                {sector.label}
              </p>
              <p className="text-background/65 leading-relaxed text-base">
                {sector.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
