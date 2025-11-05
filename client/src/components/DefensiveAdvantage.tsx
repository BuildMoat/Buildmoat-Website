export default function DefensiveAdvantage() {
  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-semibold mb-16" data-testid="text-advantage-headline">
          The Defensive Advantage
        </h2>
        
        <div className="space-y-8 text-xl leading-relaxed">
          <p data-testid="text-advantage-intro">There is one advantage AI cannot replicate:</p>
          <p className="text-3xl md:text-4xl font-semibold">Belonging.</p>
          
          <div className="pt-8 space-y-6">
            <p>Brands that create identity, community, and meaning build defensible positions competitors cannot invade.</p>
            <p>Customers don't just buy from them — they belong to them.</p>
            <p className="pt-4 font-medium">This is a moat.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
