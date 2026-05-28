export default function SolutionSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-solution-label">
          THE SOLUTION
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-solution-headline">
              BuildMoat is accountability infrastructure for AI.
            </h2>
          </div>
          <div className="lg:pt-4 space-y-8">
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>Every AI workflow mapped to a named accountable individual.</p>
              <p>Every material change reviewed by a human.</p>
              <p>Every governance action timestamped, attributed, and retrievable.</p>
            </div>
            <div className="pt-2 space-y-2 text-muted-foreground">
              <p>Not policy documents.</p>
              <p>Not static governance frameworks.</p>
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-foreground">Operational evidence.</p>
              <p className="text-lg font-semibold text-foreground">Named. Reviewed. Defensible.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
