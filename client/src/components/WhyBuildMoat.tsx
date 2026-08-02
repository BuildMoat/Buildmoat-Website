const rows = [
  { label: "Policy", desc: "What should people do?" },
  { label: "Approval", desc: "Who authorised it?" },
  { label: "Control", desc: "What was AI allowed to do?" },
  { label: "Activity", desc: "What did it actually do?" },
  { label: "Oversight", desc: "Who reviewed or intervened?" },
  { label: "Evidence", desc: "Can you prove it?" },
];

export default function WhyBuildMoat() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-12">
          Why BuildMoat
        </p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight mb-3">
              Your policies say what should happen.
            </h2>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight text-foreground/30">
              BuildMoat shows what actually happened.
            </h2>
          </div>

          <div>
            <div className="space-y-0">
              {rows.map((row, i) => (
                <div
                  key={i}
                  className="flex gap-8 py-5 border-b border-foreground/[0.08] last:border-0"
                >
                  <span className="font-bold text-base w-24 flex-shrink-0 text-foreground">
                    {row.label}
                  </span>
                  <span className="text-foreground/55 text-base">{row.desc}</span>
                </div>
              ))}
            </div>
            <div className="pt-8">
              <p className="text-foreground font-semibold text-lg">
                BuildMoat connects all six.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
