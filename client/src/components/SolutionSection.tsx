export default function SolutionSection() {
  const infrastructure = [
    "AI activity",
    "Named ownership",
    "Human oversight",
    "Governance decisions",
    "Evidential audit trails",
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-solution-label">
          THE SOLUTION
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-solution-headline">
              BuildMoat was created to solve that problem.
            </h2>
          </div>
          <div className="lg:pt-4 space-y-8">
            <p className="text-xl text-muted-foreground leading-relaxed">
              We are building the accountability infrastructure layer for AI in regulated firms.
            </p>
            <div className="space-y-2 text-lg text-muted-foreground">
              <p>Not another monitoring dashboard.</p>
              <p>Not another regulatory update platform.</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground mb-4">Infrastructure that connects:</p>
              <div className="space-y-3">
                {infrastructure.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 pl-4 border-l border-foreground/20">
                    <span className="text-lg text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-lg font-bold text-foreground">
              Into a system firms can actually defend.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
