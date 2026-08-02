const items = [
  { label: "WHO", desc: "The accountable individual or function." },
  { label: "WHAT", desc: "The AI system, decision or action involved." },
  { label: "WHY", desc: "The approved purpose, controls and operating boundaries." },
  { label: "WHEN", desc: "A contemporaneous record of what happened and when." },
  { label: "OVERSIGHT", desc: "The human review, intervention or approval that took place." },
  { label: "OUTCOME", desc: "What happened and whether further action was required." },
];

export default function EvidenceCapture() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-12">
          What BuildMoat Captures
        </p>

        <h2 className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight mb-16 max-w-2xl">
          The evidence behind every important AI decision.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/[0.08]">
          {items.map((item) => (
            <div key={item.label} className="bg-background p-8 space-y-3">
              <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase">
                {item.label}
              </p>
              <p className="text-foreground/65 leading-relaxed text-base">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
