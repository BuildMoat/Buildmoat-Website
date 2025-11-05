export default function OurApproach() {
  const framework = [
    { title: "Identity & Purpose", description: "Define the shared belief" },
    { title: "Cultural Signals & Rituals", description: "Create belonging markers" },
    { title: "Participation Architecture", description: "Enable meaningful contribution" },
    { title: "Value Stack", description: "Layer strategic benefits" },
    { title: "Stewardship & Evolution", description: "Guide without controlling" },
  ];

  return (
    <section className="py-32 px-6 lg:px-12 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-semibold mb-16" data-testid="text-approach-headline">
          Our Approach
        </h2>
        
        <div className="space-y-12 text-xl leading-relaxed">
          <p data-testid="text-approach-intro">We don't "grow communities."</p>
          <p>We design competitive moats around shared identity and belief.</p>
          
          <div className="pt-12">
            <p className="font-medium mb-8">The Moat Framework focuses on:</p>
            <div className="space-y-6 pl-6 border-l-2 border-foreground">
              {framework.map((item, index) => (
                <div key={index} data-testid={`framework-item-${index}`}>
                  <p className="font-medium">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="pt-12 space-y-6">
            <p>This is not community management.</p>
            <p className="font-medium">This is strategic defensibility.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
