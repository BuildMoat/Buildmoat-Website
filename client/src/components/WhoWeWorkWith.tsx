export default function WhoWeWorkWith() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whoweworkwith-label">
              WHO THIS IS FOR
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-whoweworkwith-headline">
              The person whose name is on the accountability statement.
            </h2>
          </div>

          <div className="lg:pt-12 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              SMF16 and SMF17 holders, Heads of Compliance, and MLROs at mid-market wealth managers, asset managers, challenger banks, and payment firms.
            </p>
            <p className="text-foreground font-medium">
              The named individual who carries personal liability for AI-assisted decisions and needs to evidence it on demand, not after the fact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
