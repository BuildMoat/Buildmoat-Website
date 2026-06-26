const gaps = [
  "Which AI systems are operating and who is accountable for them",
  "Whether outputs were reviewed before action was taken",
  "Whether the system behaved within its approved parameters",
  "Who signed off, and when",
];

export default function ProblemSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6" data-testid="text-problem-label">
          THE PROBLEM
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8" data-testid="text-problem-headline">
              You can automate decisions. You cannot automate accountability.
            </h2>
            <p className="text-lg text-background/70 leading-relaxed">
              Every regulated firm deploying AI faces the same exposure. The AI operates. Decisions are made. But the evidence that the named individual actually exercised oversight — that they approved the parameters, that outputs were reviewed, that the system behaved as intended — does not exist. Not in real time. Only as a reconstruction, built under pressure, after the regulator has already asked.
            </p>
          </div>
          <div className="lg:pt-4 space-y-8">
            <div>
              <p className="text-base text-background/60 mb-5">Most firms cannot demonstrate on demand:</p>
              <ul className="space-y-4 mb-8">
                {gaps.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 pl-4 border-l border-background/25">
                    <span className="text-background/80 text-base leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-background font-semibold text-lg">
                The gap becomes visible the moment scrutiny arrives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
