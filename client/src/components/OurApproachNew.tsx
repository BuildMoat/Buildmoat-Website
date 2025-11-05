export default function OurApproachNew() {
  const framework = [
    { title: "Identity & Purpose", description: "The reason to belong" },
    { title: "Cultural Signals & Rituals", description: "The glue of participation" },
    { title: "Participation Architecture", description: "How members contribute" },
    { title: "Value Stack", description: "Why they stay" },
    { title: "Stewardship & Evolution", description: "How the moat strengthens over time" },
  ];

  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12" data-testid="text-approach-headline">
          Our Approach
        </h2>
        
        <div className="space-y-8 text-lg md:text-xl leading-relaxed mb-16">
          <p>We don't "grow communities."</p>
          <p>We design competitive moats around shared identity and belief.</p>
        </div>
        
        <div className="mb-12">
          <p className="text-lg md:text-xl font-semibold mb-8">The Moat Framework focuses on:</p>
          <div className="space-y-6">
            {framework.map((item, index) => (
              <div key={index} className="border-l-2 border-foreground pl-6" data-testid={`framework-item-${index}`}>
                <p className="text-lg md:text-xl font-bold mb-2">{item.title}</p>
                <p className="text-base text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-6 text-lg md:text-xl leading-relaxed pt-8">
          <p>This is not community management.</p>
          <p className="font-bold text-2xl">This is strategic defensibility.</p>
        </div>
      </div>
    </section>
  );
}
