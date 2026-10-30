const governanceGaps = [
  {
    title: "Static policies",
    description:
      "Documents cannot restrict network access, block unapproved API calls or enforce financial limits at runtime.",
  },
  {
    title: "Fragmented governance",
    description:
      "Compliance, Security, Technology and Resilience each hold part of the picture. No shared system connects policy to live control.",
  },
  {
    title: "Accountability without control",
    description:
      "SM&CR, Consumer Duty and regulatory expectations place responsibility on senior leaders who may lack live oversight of agent activity.",
  },
];

export default function ProblemSection() {
  return (
    <section id="problem" className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 border-y border-background/15 py-6 md:py-8">
          <p className="font-mono text-[10px] tracking-[0.2em] text-background/40 uppercase mb-3">
            Who we serve
          </p>
          <p className="max-w-4xl text-xl md:text-2xl font-medium leading-relaxed text-background">
            For UK consumer lenders using AI in complaints, arrears and customer support
          </p>
        </div>

        <p className="font-mono text-[10px] tracking-[0.2em] text-background/35 uppercase mb-12" data-testid="text-problem-label">
          The Problem
        </p>

        <div className="mb-16 grid lg:grid-cols-2 gap-10 lg:gap-24 items-end">
          <div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
              data-testid="text-problem-headline"
            >
              Agentic AI has outgrown policy-only governance.
            </h2>
          </div>
          <p className="text-background/60 text-lg leading-relaxed">
            Regulated firms are deploying agents across onboarding, financial crime, credit, trading support and customer operations. Traditional model risk and policy frameworks were not designed to govern agents acting in real time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-background/[0.1]">
          {governanceGaps.map((gap, index) => (
            <article key={gap.title} className="bg-foreground p-7 md:p-8">
              <p className="font-mono text-[10px] tracking-[0.18em] text-background/35 uppercase mb-5">
                0{index + 1}
              </p>
              <h3 className="text-background font-semibold text-lg mb-3">{gap.title}</h3>
              <p className="text-background/55 text-sm leading-relaxed">{gap.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 border-l-2 border-background/40 pl-6 py-1">
          <p className="font-mono text-[10px] tracking-[0.18em] text-background/40 uppercase mb-2">
            The gap
          </p>
          <p className="text-background text-lg md:text-xl font-medium leading-relaxed max-w-4xl">
            The distance between approved policy and live agent behaviour is a primary source of regulatory, cyber and operational risk.
          </p>
        </div>
      </div>
    </section>
  );
}
