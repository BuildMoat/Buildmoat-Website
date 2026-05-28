export default function ProblemSection() {
  const gaps = [
    "where AI is operating",
    "who owns oversight",
    "what changed",
    "whether a human reviewed it",
    "how to evidence governance retrospectively",
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6" data-testid="text-problem-label">
          THE PROBLEM
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8" data-testid="text-problem-headline">
              Firms adopted AI faster than they established accountability for it.
            </h2>
            <p className="text-lg text-background/70 leading-relaxed mb-6">Now regulators are asking the question most firms cannot answer:</p>
            <div className="space-y-2 pl-4 border-l border-background/20 text-background font-medium text-lg">
              <p>Who reviewed this decision.</p>
              <p>Who approved it.</p>
              <p>And where is the evidence.</p>
            </div>
          </div>
          <div className="lg:pt-4 space-y-8">
            <div>
              <p className="text-xl font-bold text-background mb-3">AI is no longer an innovation issue.</p>
              <p className="text-xl font-bold text-background mb-6">It is a senior management liability issue.</p>
              <p className="text-lg text-background/70 leading-relaxed mb-6">Every AI workflow operating inside your firm creates accountability exposure for someone.</p>
              <p className="text-base text-background/60 mb-4">Most firms cannot map:</p>
              <ul className="space-y-3">
                {gaps.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 pl-4 border-l border-background/20">
                    <span className="text-background/75 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-background font-semibold mt-6">That gap becomes visible the moment scrutiny arrives.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
