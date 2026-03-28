export default function ProblemSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6" data-testid="text-problem-label">
          THE PROBLEM
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-problem-headline">
              The risk is no longer missing regulation. It's failing to prove your decisions.
            </h2>
          </div>
          <div className="lg:pt-4 space-y-6 text-lg text-background/75 leading-relaxed">
            <p>AI tools already track regulatory updates. That is not the problem.</p>
            <p className="text-background font-medium">The problem starts after the alert lands:</p>
            <ul className="space-y-3 pl-4 border-l border-background/20">
              <li>Who decides if it applies to your firm?</li>
              <li>Who signs off on the action taken?</li>
              <li>Where is the evidence that shows reasonable steps were followed?</li>
            </ul>
            <p>In most firms, this is informal, undocumented, and sits with a small number of individuals.</p>
            <p className="text-background font-bold text-xl">Under SM&CR, that is personal exposure.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
