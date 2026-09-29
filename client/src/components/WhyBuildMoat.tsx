const rows = [
  { label: "Policy", desc: "What is the AI system required to do?" },
  { label: "Approval", desc: "Who authorized the agent and delegated authority?" },
  { label: "Control", desc: "Which live technical guardrails enforce those boundaries?" },
  { label: "Activity", desc: "What did the agent actually execute at runtime?" },
  { label: "Oversight", desc: "Who reviewed, approved, or intercepted out-of-scope actions?" },
  { label: "Evidence", desc: "Can you prove compliant oversight to regulators and internal audit?" },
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
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
              Your policies say what should happen. BuildMoat proves what actually happened.
            </h2>
            <p className="text-foreground/55 text-lg leading-relaxed mt-6">
              Traditional governance creates policy documents. BuildMoat
              creates an unbroken chain of real-time control and evidence
              across the entire agent lifecycle:
            </p>
          </div>

          <div>
            <div className="space-y-0">
              {rows.map((row, i) => (
                <div
                  key={row.label}
                  className="flex gap-8 py-5 border-b border-foreground/[0.08] last:border-0"
                >
                  <div className="flex gap-5 flex-shrink-0">
                    <span className="font-mono text-xs text-foreground/35 pt-1">
                      {i + 1}.
                    </span>
                    <span className="font-bold text-base w-24 text-foreground">
                      {row.label}
                    </span>
                  </div>
                  <span className="text-foreground/55 text-base">{row.desc}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 border-l-2 border-foreground/20 pl-6 py-2">
              <p className="text-foreground font-semibold text-lg leading-relaxed">
                BuildMoat connects all six nodes into a single, tamper-evident
                control plane.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
