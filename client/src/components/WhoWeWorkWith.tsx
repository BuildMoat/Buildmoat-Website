export default function WhoWeWorkWith() {
  const credentials = [
    "Bank of England",
    "HSBC",
    "Mastercard",
    "BMO Capital Markets",
    "Accenture",
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whoweworkwith-label">
              THE FOUNDER
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6" data-testid="text-whoweworkwith-headline">
              — Emeka Ogbonnaya
            </h2>
            <p className="text-lg text-muted-foreground font-medium">Founder & CEO, BuildMoat</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {credentials.map((org) => (
                <span key={org} className="text-xs font-medium tracking-wider uppercase text-foreground/50 border border-foreground/15 px-3 py-1.5">
                  {org}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:pt-8 space-y-6 text-lg text-muted-foreground leading-relaxed" data-testid="text-whoweworkwith-bio">
            <p>I spent 15 years across the Bank of England, HSBC, Mastercard, BMO Capital Markets, and Accenture, working inside heavily regulated environments where accountability matters long before regulators arrive.</p>
            <p>The pattern was always the same.</p>
            <div className="space-y-2 pl-4 border-l border-foreground/15">
              <p>Systems evolve faster than governance.</p>
              <p>Responsibility becomes blurred.</p>
              <p>Evidence becomes difficult to reconstruct after the fact.</p>
            </div>
            <p>AI accelerates that problem dramatically.</p>
            <p className="text-foreground font-semibold">BuildMoat is the infrastructure I believed regulated firms would eventually need.</p>
            <p className="text-foreground font-bold text-xl">Now they do.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
