const questions = [
  "Who approved it?",
  "What did the AI do?",
  "What controls applied?",
  "Who intervened?",
  "What happened next?",
];

export default function ProblemSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.2em] text-background/35 uppercase mb-12" data-testid="text-problem-label">
          The Problem
        </p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight mb-8"
              data-testid="text-problem-headline"
            >
              AI is already making decisions.
            </h2>
            <p className="text-background/60 text-lg leading-relaxed mb-5">
              Credit. Fraud. Customer outcomes. Operations. Investment.
              Increasingly, AI agents are taking action too.
            </p>
            <p className="text-background/60 text-lg leading-relaxed mb-3">
              The problem isn't knowing that AI needs governance.
            </p>
            <p className="text-background font-semibold text-xl leading-snug">
              It's proving what happened.
            </p>
          </div>

          <div className="lg:pt-2">
            <p className="text-background/45 text-sm mb-6 font-mono tracking-wide">
              When an AI-driven decision is challenged, can you quickly show:
            </p>
            <div className="space-y-0">
              {questions.map((q, i) => (
                <div
                  key={i}
                  className="border-b border-background/10 py-5 last:border-0"
                >
                  <p className="text-background font-semibold text-lg leading-snug">{q}</p>
                </div>
              ))}
            </div>
            <div className="pt-8">
              <p className="text-background/55 text-base leading-relaxed">
                BuildMoat captures the evidence as work happens, so your teams
                don't have to reconstruct accountability later.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
