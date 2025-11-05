export default function StrategicThreatNew() {
  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12" data-testid="text-threat-headline">
          The Strategic Threat
        </h2>
        
        <div className="space-y-6 text-lg md:text-xl leading-relaxed mb-12">
          <p className="font-semibold">AI is collapsing differentiation.</p>
          <p>Features can be copied.</p>
          <p>Pricing can be undercut.</p>
          <p>Speed can be matched.</p>
          <p>Product advantages are temporary.</p>
        </div>

        <div className="mb-12">
          <p className="text-lg md:text-xl font-semibold mb-6">The result:</p>
          <div className="space-y-3 text-lg md:text-xl text-muted-foreground">
            <p>Rising CAC</p>
            <p>Falling loyalty</p>
            <p>Increasing price pressure</p>
            <p>And a race to the bottom.</p>
          </div>
        </div>

        <div className="space-y-6 text-lg md:text-xl leading-relaxed">
          <p>Most businesses respond by trying to out-market the competition.</p>
          <p className="font-bold text-2xl">This is a losing game.</p>
        </div>
      </div>
    </section>
  );
}
