export default function SolutionSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-solution-label">
          WHAT BUILDMOAT PRODUCES
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-solution-headline">
              The evidence record that exists before the regulator asks for it.
            </h2>
          </div>
          <div className="lg:pt-4 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>Not policy documents. Not static frameworks.</p>
            <p className="text-foreground font-medium">
              A live, continuously captured record of every governance action taken across every AI-assisted decision.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
