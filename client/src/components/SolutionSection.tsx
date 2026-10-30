const capabilities = [
  {
    number: "01",
    name: "Authority Studio",
    description:
      "Set each agent’s mandate, financial limits, data boundaries, approved endpoints and human-review triggers before deployment.",
  },
  {
    number: "02",
    name: "Active Control Fabric",
    description:
      "Connect written obligations to technical safeguards across identity, APIs, databases and cloud infrastructure.",
  },
  {
    number: "03",
    name: "Runtime Guard & Telemetry",
    description:
      "Monitor tool calls, permissions and operational signals; flag out-of-bounds activity and approval bypass attempts.",
  },
  {
    number: "04",
    name: "Resilience & Containment",
    description:
      "Pause, isolate or stop agents when controls breach, with intervention designed to work independently of the agent.",
  },
  {
    number: "05",
    name: "Evidence Ledger",
    description:
      "Create time-stamped, tamper-evident records linking actions to mandates, controls, human decisions and risk acceptance.",
  },
];

const lifecycle = ["Authorise", "Secure", "Observe", "Control", "Recover", "Prove"];

const outcomes = [
  {
    title: "Faster controlled adoption",
    description: "Reuse behavioural templates, control patterns and approval workflows as agent use expands.",
  },
  {
    title: "Fewer control gaps",
    description: "Connect policy requirements to assigned owners and active technical safeguards.",
  },
  {
    title: "Stronger resilience",
    description: "Contain failing or compromised agents without taking core business services offline.",
  },
  {
    title: "Evidence-ready oversight",
    description: "Trace agent actions to approved mandates, controls, human oversight and remediation.",
  },
];

export default function SolutionSection() {
  return (
    <section id="solution" className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <p
          className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-12"
          data-testid="text-solution-label"
        >
          The BuildMoat Platform
        </p>

        <div className="mb-12 border-y border-foreground/15 py-6 md:py-8">
          <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/40 uppercase mb-3">
            Who we serve
          </p>
          <p className="max-w-4xl text-xl md:text-2xl font-medium leading-relaxed text-foreground">
            For UK consumer lenders using AI in complaints, arrears and customer support
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-24 items-end mb-14">
          <h2
            className="text-2xl md:text-3xl lg:text-4xl font-bold leading-[1.1] tracking-tight max-w-3xl"
            data-testid="text-solution-headline"
          >
            BuildMoat connects enterprise infrastructure to live agents, enforcing operational boundaries, containing out-of-scope actions and recording the evidence needed to demonstrate oversight.
          </h2>
          <p className="text-foreground/55 text-lg leading-relaxed max-w-xl lg:pb-1">
            BuildMoat is the execution-time control plane for autonomous AI.
          </p>
        </div>

        <div className="border border-foreground/10 bg-foreground/[0.025] p-6 md:p-8 mb-16">
          <p className="font-mono text-[10px] tracking-[0.18em] text-foreground/40 uppercase mb-5">
            One control plane. Connected to your agent estate.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-xs md:text-sm mb-5">
            <div className="border border-foreground/10 px-4 py-3 text-foreground/60">
              Agent frameworks · LangChain · LlamaIndex · Custom
            </div>
            <div className="border border-foreground/10 px-4 py-3 text-foreground/60">
              Enterprise systems · Identity · APIs · Cloud · Data
            </div>
          </div>
          <div className="h-px bg-foreground/15 mx-auto w-full md:w-2/3 mb-5" />
          <div className="bg-foreground text-background px-5 py-5 md:px-7 md:py-6">
            <p className="font-mono text-[10px] tracking-[0.18em] text-background/45 uppercase mb-4">
              BuildMoat Control Plane
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {capabilities.map((capability) => (
                <div key={capability.number} className="border border-background/15 px-3 py-3">
                  <p className="font-mono text-[10px] text-background/40 mb-2">{capability.number}</p>
                  <p className="text-xs md:text-sm font-medium leading-snug">{capability.name}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="font-mono text-[10px] md:text-xs text-foreground/40 text-center mt-5 tracking-wide">
            Real-time API hooks · OpenTelemetry gateways
          </p>
        </div>

        <div className="mb-16">
          <p className="font-mono text-[10px] tracking-[0.18em] text-foreground/40 uppercase mb-6">
            The control lifecycle
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-foreground/[0.1]">
            {lifecycle.map((step, index) => (
              <div key={step} className="bg-background px-4 py-5 flex items-center gap-3">
                <span className="font-mono text-[10px] text-foreground/35">0{index + 1}</span>
                <span className="font-semibold text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-foreground/40 uppercase mb-3">
                Platform capabilities
              </p>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                Controls where agents act.
              </h3>
            </div>
            <p className="text-foreground/50 text-sm leading-relaxed max-w-md">
              Translate governance requirements into runtime authority, safeguards, intervention and verifiable evidence.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/[0.1]">
            {capabilities.map((capability) => (
              <article key={capability.number} className="bg-background p-6 md:p-7">
                <p className="font-mono text-[10px] text-foreground/35 mb-5">{capability.number}</p>
                <h4 className="font-semibold text-base mb-3">{capability.name}</h4>
                <p className="text-foreground/55 text-sm leading-relaxed">{capability.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-foreground/40 uppercase mb-6">
            Business outcomes
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {outcomes.map((outcome, index) => (
              <article key={outcome.title} className="border-t border-foreground/15 pt-5">
                <p className="font-mono text-[10px] text-foreground/35 mb-4">0{index + 1}</p>
                <h4 className="font-semibold text-sm mb-2">{outcome.title}</h4>
                <p className="text-foreground/50 text-sm leading-relaxed">{outcome.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
