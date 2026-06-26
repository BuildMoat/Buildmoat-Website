const phases = [
  {
    timing: "Before deployment",
    title: "Pre-deployment sign-off",
    description:
      "The named accountable individual approves the behavioural envelope. Scope, parameters, and accountability locked and timestamped before the AI operates.",
  },
  {
    timing: "During operation",
    title: "Pre-commit execution record",
    description:
      "Every agent action checked against that envelope before it proceeds. What ran, what was reviewed, what was approved — captured continuously as the system runs.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-px bg-background/10 mb-0">
          {phases.map((phase) => (
            <div key={phase.timing} className="bg-foreground p-10 space-y-5">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-background/40">
                {phase.timing}
              </p>
              <h3 className="text-xl font-bold text-background leading-snug">{phase.title}</h3>
              <p className="text-background/70 leading-relaxed">{phase.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-12 border-t border-background/10 max-w-3xl">
          <p className="text-background/60 text-lg leading-relaxed mb-3">
            Regulators do not ask whether your platform generated alerts.
          </p>
          <p className="text-background font-semibold text-lg leading-relaxed">
            They ask whether a named individual exercised oversight and can prove it. That evidence either exists in real time or it does not exist at all.
          </p>
        </div>
      </div>
    </section>
  );
}
