export default function WhatYouGet() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whatyouget-label">
          WHO WE BUILD FOR
        </p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-16" data-testid="text-whatyouget-headline">
          Firms that already understand what is coming.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10">
          {[
            {
              title: "AI governance is no longer a future policy issue",
              description: "It is an operational accountability issue now. Firms waiting for regulatory clarity are already behind.",
            },
            {
              title: "Named individuals. Not teams.",
              description: "SM&CR means a specific person answers for decisions made under their remit. Not a department. Not a function.",
            },
            {
              title: "Evidence must exist before the question is asked",
              description: "Reconstructing a governance trail after an FCA review begins is not a credible defence.",
            },
            {
              title: "AI activity cannot be invisible",
              description: "If an AI system influences a decision inside your firm, that influence must be owned, documented, and evidenceable.",
            },
            {
              title: "Oversight cannot be informal",
              description: "Informal sign-off, undocumented reviews, and fragmented systems do not constitute a defensible governance position.",
            },
            {
              title: "Infrastructure, not process",
              description: "Policy documents are not enough. The accountability layer must be built into how the firm operates day to day.",
            },
          ].map((item, index) => (
            <div key={index} className="bg-background p-8 space-y-3" data-testid={`whatyouget-feature-${index}`}>
              <h3 className="text-base font-bold leading-snug">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
