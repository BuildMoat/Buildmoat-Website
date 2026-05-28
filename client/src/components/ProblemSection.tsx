export default function ProblemSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6" data-testid="text-problem-label">
          THE ACCOUNTABILITY REALITY
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-problem-headline">
              Regulators do not hold systems accountable. They hold people accountable.
            </h2>
          </div>
          <div className="lg:pt-4 space-y-6 text-lg text-background/75 leading-relaxed">
            <p>Under SM&CR, accountability is personal.</p>
            <p>A named Senior Manager carries responsibility for decisions made under their remit, including decisions influenced by AI systems they may not fully see, track, or govern today.</p>
            <p className="text-background font-semibold">Most firms are not structurally prepared for that reality.</p>
            <ul className="space-y-3 pl-4 border-l border-background/20">
              <li>AI workflows exist across business units without clear ownership.</li>
              <li>Oversight evidence is fragmented across systems.</li>
              <li>Governance is retrospective, manual, and difficult to defend under scrutiny.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
