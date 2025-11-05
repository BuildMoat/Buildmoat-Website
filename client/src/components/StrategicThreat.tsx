export default function StrategicThreat() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-semibold mb-16" data-testid="text-threat-headline">
          The Strategic Threat
        </h2>
        
        <div className="space-y-8 text-xl leading-relaxed">
          <p data-testid="text-threat-intro">AI is collapsing differentiation.</p>
          <p>Features can be copied.</p>
          <p>Pricing can be undercut.</p>
          <p>Speed can be matched.</p>
          <p className="pt-8">Most businesses respond by trying to out-market the competition.</p>
          <p className="font-medium">This is a losing game.</p>
        </div>
      </div>
    </section>
  );
}
