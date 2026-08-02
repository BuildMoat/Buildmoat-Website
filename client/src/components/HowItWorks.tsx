const phases = [
  {
    label: "Approve",
    description:
      "Define what an AI system is allowed to do and who is accountable.",
  },
  {
    label: "Monitor",
    description:
      "Track relevant AI decisions, actions, interventions and exceptions.",
  },
  {
    label: "Escalate",
    description:
      "Identify activity that falls outside approved boundaries and route it to the right person.",
  },
  {
    label: "Evidence",
    description:
      "Capture who acted, what happened and when, creating a contemporaneous record.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background"
    >
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.2em] text-background/35 uppercase mb-12">
          How It Works
        </p>

        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight max-w-xl">
            AI moves continuously. Your accountability should too.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-background/[0.08]">
          {phases.map((phase) => (
            <div key={phase.label} className="bg-foreground p-8 space-y-5">
              <p className="font-mono text-[10px] tracking-[0.2em] text-background/35 uppercase">
                {phase.label}
              </p>
              <p className="text-background/75 leading-relaxed text-base">
                {phase.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-10 border-t border-background/10">
          <p className="font-mono text-xs text-background/40 tracking-[0.15em]">
            No paper trail. No forensic reconstruction. No guessing.
          </p>
        </div>
      </div>
    </section>
  );
}
