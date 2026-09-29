const frameworks = [
  {
    name: "SM&CR (Senior Managers & Certification Regime)",
    requirement:
      'Senior Managers must demonstrate "Reasonable Steps" when AI systems make autonomous or automated decisions.',
    control:
      "Automatically records named executive sign-offs, behavioral boundaries, live overrides, and containment actions in a tamper-evident audit trail.",
  },
  {
    name: "Consumer Duty",
    requirement:
      "Firms must prevent foreseeable customer harm and verify ongoing human oversight in automated journeys.",
    control:
      "Enforces real-time human-in-the-loop triggers for high-risk credit, pricing, or vulnerability decisions before an agent acts.",
  },
  {
    name: "DORA & Operational Resilience",
    requirement:
      "Regulated firms must prove ICT operational resilience, control third-party dependencies, and contain severe disruption.",
    control:
      "Provides independent agent kill switches, real-time connector isolation, and failover workflows when third-party models or tools malfunction.",
  },
  {
    name: "EU AI Act & Model Risk",
    requirement:
      "High-risk AI systems require continuous logging, human oversight mechanisms, and boundary breach detection.",
    control:
      "Monitors live tool calls, reasoning chains, and prompt drift, flagging out-of-bounds behavior in real time.",
  },
];

export default function WhatYouGet() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p
          className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-12"
          data-testid="text-whatyouget-label"
        >
          Regulatory Scope
        </p>

        <div className="max-w-4xl mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight mb-6"
            data-testid="text-whatyouget-headline"
          >
            One Accountability Layer. Every Regulatory Requirement.
          </h2>
          <p className="text-foreground/50 text-lg leading-relaxed max-w-3xl">
            BuildMoat translates complex regulatory expectations into live
            infrastructure safeguards, giving accountable leaders a unified
            control plane across existing rulebooks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {frameworks.map((fw) => (
            <article
              key={fw.name}
              className="border border-foreground/[0.08] p-8 md:p-10 space-y-6"
              data-testid={`framework-${fw.name}`}
            >
              <h3 className="font-bold text-lg leading-snug">{fw.name}</h3>
              <div className="space-y-2">
                <p className="font-mono text-[10px] tracking-[0.18em] text-foreground/35 uppercase">
                  The Requirement
                </p>
                <p className="text-foreground/55 text-sm leading-relaxed">
                  {fw.requirement}
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-mono text-[10px] tracking-[0.18em] text-foreground/35 uppercase">
                  The BuildMoat Control
                </p>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  {fw.control}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-foreground/[0.08] max-w-4xl">
          <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-3">
            The Frameworks Differ. The Control Problem Is the Same.
          </h3>
          <p className="text-foreground/50 leading-relaxed">
            Whether facing the FCA, PRA, EBA, or internal audit, BuildMoat
            provides the live enforcement and defensible proof your firm needs.
          </p>
        </div>
      </div>
    </section>
  );
}
