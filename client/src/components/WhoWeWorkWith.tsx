export default function WhoWeWorkWith() {
  const fitCriteria = [
    "AI adoption outpaced governance",
    "accountability sits across multiple senior managers",
    "compliance teams lack visibility into operational AI usage",
    "oversight evidence is fragmented or manual",
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whoweworkwith-label">
              WHO THIS IS FOR
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6" data-testid="text-whoweworkwith-headline">
              Regulated firms already using AI in live operations.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Especially firms where:
            </p>
          </div>

          <div className="lg:pt-8 space-y-8">
            <div className="space-y-5">
              {fitCriteria.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 pb-5 border-b border-foreground/8 last:border-0 last:pb-0"
                  data-testid={`whoweworkwith-criteria-${index}`}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-3 flex-shrink-0" />
                  <p className="text-lg leading-snug">{item}</p>
                </div>
              ))}
            </div>
            <div className="bg-muted/40 p-6 border-l-2 border-foreground/20">
              <p className="text-base text-muted-foreground leading-relaxed italic">
                If the FCA asked tomorrow for evidence of oversight across every AI-enabled decision under your remit, could you produce it confidently.
              </p>
              <p className="text-foreground font-bold mt-3">Most firms cannot.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
