export default function ProblemSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6" data-testid="text-problem-label">
          THE PROBLEM
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-10" data-testid="text-problem-headline">
              Rising scrutiny. Stretched teams. No room to react late.
            </h2>
          </div>
          <div className="lg:pt-4 space-y-6">
            <p className="text-xl text-background/75 leading-relaxed" data-testid="text-problem-body">
              SMB regulated firms face rising FCA/PRA scrutiny with stretched teams. Manual monitoring eats time, risks missed updates, and leaves Heads of Compliance exposed under SM&CR.
            </p>
            <p className="text-xl font-bold text-background" data-testid="text-problem-bold">
              Reacting late is no longer sustainable. Hiring isn't always the answer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
