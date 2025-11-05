export default function WhoWeWorkWith() {
  const criteria = [
    "Are experiencing increasing competitive pressure",
    "Are founder-led or leadership-driven",
    "Understand that product advantage is no longer enough",
    "Want to build long-term defensibility, not short-term engagement",
  ];

  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12" data-testid="text-who-headline">
          Who We Work With
        </h2>
        
        <div className="mb-12">
          <p className="text-lg md:text-xl mb-8">We work with businesses who:</p>
          <div className="space-y-5">
            {criteria.map((item, index) => (
              <div key={index} className="flex items-start gap-4" data-testid={`criteria-item-${index}`}>
                <div className="w-2 h-2 bg-foreground rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-lg md:text-xl">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xl md:text-2xl font-bold pt-8">
          If that's you, we should talk.
        </p>
      </div>
    </section>
  );
}
