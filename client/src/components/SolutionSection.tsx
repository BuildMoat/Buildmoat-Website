import { Fragment } from "react";

const rows = [
  {
    without:
      "3+ weeks collecting logs, emails, and ticket history after an incident or audit request.",
    with: "Instant, contemporaneous audit trail generated automatically at the point of decision.",
  },
  {
    without:
      "Fragmented accountability across spreadsheets, meeting minutes, and Slack threads.",
    with: "Unified chain of custody linking named owners, approved boundaries, and actual outcomes.",
  },
  {
    without:
      'High personal liability risk under SM&CR due to incomplete "Reasonable Steps" records.',
    with: "Definitive proof of human oversight, intervention, and policy enforcement.",
  },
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

        <h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight mb-16 max-w-3xl"
          data-testid="text-solution-headline"
        >
          The manual scramble vs. continuous evidence.
        </h2>

        {/* Comparison table */}
        <div className="grid grid-cols-2 gap-px bg-foreground/[0.08]">
          {/* Headers */}
          <div className="bg-foreground text-background p-6">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-background/50 mb-1">
              Without BuildMoat
            </p>
            <p className="font-semibold text-sm">The Manual Scramble</p>
          </div>
          <div className="bg-foreground/[0.04] p-6 border-l-2 border-foreground">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-foreground/35 mb-1">
              With BuildMoat
            </p>
            <p className="font-semibold text-sm">Continuous Evidence</p>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <Fragment key={i}>
              <div className="bg-background p-6 border-t border-foreground/[0.08]">
                <p className="text-foreground/55 text-sm leading-relaxed">{row.without}</p>
              </div>
              <div className="bg-background p-6 border-t border-foreground/[0.08] border-l-2 border-l-foreground">
                <p className="text-foreground text-sm leading-relaxed font-medium">{row.with}</p>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
