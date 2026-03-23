const features = [
  {
    title: "Real-time regulatory visibility",
    description: "AI continuously tracks FCA, PRA, and EU updates as they happen. Nothing slips through.",
  },
  {
    title: "Faster audit preparation",
    description: "Compress audit prep from weeks to days with pre-built evidence packs and structured audit trails.",
  },
  {
    title: "Defensible governance",
    description: "Attribution Certificates, Oversight Packs, and human sign-off with built-in SM&CR accountability at every step.",
  },
  {
    title: "No upfront licence fees",
    description: "Pay for outcomes, not software you have to run yourself. We operate the whole workflow.",
  },
  {
    title: "Human champions included",
    description: "Your named review team validates every alert, ensuring nothing is actioned without qualified oversight.",
  },
  {
    title: "Named SM&CR accountability",
    description: "Every AI decision has a named individual behind it. Every individual has a documented sign-off. That's what the FCA expects.",
  },
];

export default function WhatYouGet() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whatyouget-label">
          WHAT YOU GET
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-whatyouget-headline">
              Everything your compliance team needs. None of the overhead.
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10">
          {features.map((feature, index) => (
            <div key={index} className="bg-background p-8 space-y-3" data-testid={`whatyouget-feature-${index}`}>
              <h3 className="text-base font-bold leading-snug">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
