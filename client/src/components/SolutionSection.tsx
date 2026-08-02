const scattered = [
  "Policies.",
  "Spreadsheets.",
  "Meeting minutes.",
  "Emails.",
  "Risk assessments.",
  "Tickets.",
  "System logs.",
];

const chain = [
  "AI activity",
  "Controls",
  "Accountability",
  "Human oversight",
  "Evidence",
];

export default function SolutionSection() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p
          className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-12"
          data-testid="text-solution-label"
        >
          Stop Reconstructing. Start Capturing.
        </p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight mb-10"
              data-testid="text-solution-headline"
            >
              Traditional AI governance leaves evidence scattered across:
            </h2>
            <div className="space-y-1.5 mb-10">
              {scattered.map((item, i) => (
                <p key={i} className="text-foreground/45 text-lg">
                  {item}
                </p>
              ))}
            </div>
            <p className="text-foreground font-semibold text-xl">
              BuildMoat connects the dots.
            </p>
          </div>

          <div className="lg:pt-8 space-y-8">
            {/* Evidence chain */}
            <div className="border border-foreground/10 p-8">
              <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-6">
                One continuous record
              </p>
              <div className="space-y-0">
                {chain.map((item, i) => (
                  <div key={i} className="flex items-start gap-5 pb-4 last:pb-0">
                    <div className="flex flex-col items-center flex-shrink-0 pt-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground/50" />
                      {i < chain.length - 1 && (
                        <div className="w-px flex-1 min-h-[20px] bg-foreground/15 mt-1.5" />
                      )}
                    </div>
                    <p className="font-mono text-xs tracking-[0.1em] text-foreground/65 uppercase leading-none pt-[1px]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
