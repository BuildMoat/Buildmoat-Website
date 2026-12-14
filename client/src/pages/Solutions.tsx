import { useState, type CSSProperties } from "react";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/contexts/DemoModalContext";

const solutions = [
  {
    id: "authority",
    number: "01",
    name: "Agent Authority & Governance",
    short: "Who owns this agent, and what is it allowed to do?",
    problem:
      "Agents can have technical access without an explicit business mandate. It is difficult to show where authority ends, which actions need human approval, or who remains accountable after deployment.",
    response:
      "Create an authority record and behavioural envelope for each material agent: purpose, risk tier, owner, autonomy, permitted and prohibited actions, data boundaries, tools, limits, approval rules and escalation triggers.",
    audience: "Senior Managers · Compliance · Risk · AI leaders · Product · Technology",
    outcome: "Named accountability, defined authority and reviewable operating boundaries.",
    engagement: "Agent Authority Diagnostic",
  },
  {
    id: "assurance",
    number: "02",
    name: "Agent Control Assurance",
    short: "Which safeguards prove policy is actually enforced?",
    problem:
      "A policy can be clear while its enforcement is hard to demonstrate across identity, data, tools, APIs, workflows, network access and third-party services.",
    response:
      "Map policy and regulatory requirements to technical and operational safeguards. Record ownership, evidence sources, test status, exceptions, remediation and residual-risk decisions.",
    audience: "CISOs · Security Architecture · CIO/CTO · Compliance · Technology Risk · Audit",
    outcome: "A defensible policy-to-control record of safeguards, owners and evidence.",
    engagement: "Policy-to-Control Assurance Review",
  },
  {
    id: "runtime",
    number: "03",
    name: "Runtime Agent Risk Management",
    short: "How will we see risk after go-live?",
    problem:
      "Point-in-time approval cannot reveal what changes after deployment: new connectors, different tools, changed permissions, updated prompts or evolving third-party services.",
    response:
      "Connect runtime evidence across agent platforms, identity, APIs, cloud systems, security tools and workflows. Highlight out-of-bounds activity, approval bypasses, configuration drift, changed access, failed controls and emerging dependency risk.",
    audience: "CISOs · Security Operations · AI Platform · Risk · Compliance · Technology Control",
    outcome: "Contextual visibility of agent risk, with ownership and an accountable route to action.",
    engagement: "Runtime Risk and Evidence Assessment",
  },
  {
    id: "resilience",
    number: "04",
    name: "Agentic Operational Resilience",
    short: "Can we contain an incident without improvising?",
    problem:
      "An agent failure can become a business-service incident: unsafe customer communication, a failed fraud control, unauthorised action, data exposure, supplier interruption or a disrupted workflow.",
    response:
      "Connect agents to important business services and their dependencies. Support the definition, testing and evidence of containment, recovery, manual fallback, customer-impact assessment, remediation and retesting procedures.",
    audience: "COOs · Heads of Operational Resilience · CIOs · CISOs · Incident Response · Service Owners",
    outcome: "A tested, accountable response model for agent-related disruption.",
    engagement: "Containment and Resilience Exercise",
  },
  {
    id: "accountability",
    number: "05",
    name: "AI Accountability & Regulatory Assurance",
    short: "Can we show the reasonable steps taken without reconstructing the story?",
    problem:
      "Evidence of how an AI-assisted decision was governed can be dispersed across email, spreadsheets, change tickets, platform logs and vendor portals. Reconstructing it is slow and can expose gaps.",
    response:
      "Maintain a record connecting agent authority, control requirements, technical evidence, approvals, exceptions, decisions, incidents, remediation and residual-risk acceptance.",
    audience: "SMF16/17 holders · CCOs · MLROs · CROs · Boards · Internal Audit · Regulatory Affairs",
    outcome: "A defensible record of oversight for accountable leaders and assurance teams.",
    engagement: "AI Evidence and Accountability Review",
  },
];

const challenges = [
  {
    label: "The programme is stuck",
    text: "Ownership, authority and approvals are unclear, so a promising pilot cannot move into production.",
  },
  {
    label: "Security cannot attest",
    text: "It is hard to confirm whether an agent's access is proportionate to the task it performs.",
  },
  {
    label: "Policy is hard to prove",
    text: "Compliance cannot show, end to end, that policy has become working controls.",
  },
  {
    label: "Resilience is untested",
    text: "Teams cannot demonstrate how an agent failure affects an important business service and how it will be contained.",
  },
  {
    label: "Evidence is fragmented",
    text: "Audit has to chase multiple teams to reconstruct authority, controls, exceptions and decisions.",
  },
  {
    label: "Accountability feels exposed",
    text: "Senior Managers are asked to accept responsibility without a coherent view of activity and exceptions.",
  },
];

const audiences = [
  {
    role: "Senior Managers & Board",
    need: "Authority, material-risk and exception visibility; documented challenge and accountable decisions.",
  },
  {
    role: "Compliance, Risk & MLRO",
    need: "Policy alignment, control status, evidence, attestations, exceptions and remediation.",
  },
  {
    role: "Security & CISO",
    need: "Agent identities, permissions, tools, data exposure, policy context and incident prioritisation.",
  },
  {
    role: "CIO, CTO & AI leaders",
    need: "Reusable governance patterns that reduce friction in deployment and change.",
  },
  {
    role: "Operational Resilience",
    need: "Business-service mapping, dependencies, containment, recovery testing and impact evidence.",
  },
  {
    role: "Internal Audit",
    need: "Traceability from approved authority through controls, operation, exception, remediation and closure.",
  },
];

const obligations = [
  "SM&CR accountability and reasonable steps",
  "Consumer Duty and foreseeable customer harm",
  "Operational resilience and important business services",
  "Cyber resilience, access management and vulnerability response",
  "Outsourcing, vendor and third-party risk",
  "Data protection, confidentiality and information security",
  "EU AI Act requirements where applicable",
];

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.2em] ${light ? "text-white/50" : "text-[#737373]"}`}>
      <span className={`h-px w-7 ${light ? "bg-white/45" : "bg-[#777777]"}`} />
      {children}
    </p>
  );
}

function Arrow() {
  return <span aria-hidden="true" className="ml-3 inline-block transition-transform duration-200 group-hover:translate-x-1">↗</span>;
}

export default function Solutions() {
  const { openDemoModal } = useDemoModal();
  const [selectedSolution, setSelectedSolution] = useState(solutions[0].id);
  const activeSolution = solutions.find((solution) => solution.id === selectedSolution) ?? solutions[0];

  return (
    <div className="min-h-[100dvh] overflow-hidden bg-[#f4f4f2] text-[#171717]">
      <SEO
        title="Solutions | Agentic AI Control for Regulated Firms"
        description="Explore BuildMoat solutions for agent authority, control assurance, runtime risk, operational resilience and accountable AI oversight."
        canonical="/solutions"
      />
      <Navigation />

      <main>
        <section className="relative isolate overflow-hidden bg-[#151515] px-6 pb-20 pt-36 text-[#f1f1ef] md:px-10 md:pb-28 md:pt-44 lg:px-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute inset-0 opacity-[.11] [background-image:linear-gradient(rgba(255,255,255,.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:76px_76px]" />
            <div className="absolute -right-40 top-20 h-[600px] w-[600px] rounded-full border border-white/[.08] md:right-[-8%] md:top-[-2%]" />
            <div className="absolute -right-20 top-40 h-[420px] w-[420px] rounded-full border border-white/[.08]" />
            <div className="absolute -right-2 top-[260px] hidden h-[220px] w-[220px] rounded-full border border-white/[.08] md:block" />
            <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#151515] to-transparent" />
          </div>

          <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-12">
            <div className="relative z-10">
              <Eyebrow light>Solutions / agentic AI control</Eyebrow>
              <h1 className="max-w-[800px] text-[clamp(3rem,4.5vw,4.75rem)] font-semibold leading-[.96] tracking-[-.06em]">
                Solve the control gaps that block <span className="text-[#aaa]">safe AI deployment.</span>
              </h1>
              <p className="mt-8 max-w-[650px] text-lg leading-8 text-white/75 md:text-xl">
                BuildMoat connects agent authority, technical controls, runtime oversight, resilience and evidence in one operating environment.
              </p>
              <p className="mt-4 max-w-[610px] text-sm leading-7 text-white/55 md:text-base">
                Start with the problem you need to solve today. Build a control model that supports every agent you deploy tomorrow.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#solution-finder"
                  className="group inline-flex min-h-14 items-center justify-center bg-[#f0f0ee] px-6 text-center text-sm font-semibold text-[#171717] transition-colors hover:bg-white"
                >
                  Assess your agentic AI control environment <Arrow />
                </a>
                <Button
                  type="button"
                  onClick={openDemoModal}
                  className="min-h-14 rounded-none border border-white/30 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  Book an executive briefing
                </Button>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-5 font-mono text-[9px] uppercase tracking-[.17em] text-white/50 md:text-[10px]">
                <span>Authority</span><span>Controls</span><span>Runtime oversight</span><span>Resilience</span><span>Evidence</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
              <div className="absolute -inset-5 border border-white/10" aria-hidden="true" />
              <div className="relative border border-white/15 bg-[#202020]/95 p-5 md:p-7">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[.2em] text-white/45">Agent control environment</p>
                    <h2 className="mt-2 text-lg font-medium tracking-tight">From mandate to defensible evidence</h2>
                  </div>
                  <span className="border border-white/20 px-2 py-1 font-mono text-[8px] uppercase tracking-[.16em] text-white/60">Operating model</span>
                </div>
                <div className="relative my-6">
                  <div className="absolute left-[17px] top-5 h-[calc(100%-40px)] w-px bg-white/20">
                    <span className="control-sequence-progress-vertical" aria-hidden="true" />
                  </div>
                  {[
                    ["01", "Define authority", "Purpose · owner · limits"],
                    ["02", "Connect controls", "Identity · data · tools"],
                    ["03", "Oversee runtime", "Activity · changes · exceptions"],
                    ["04", "Prepare response", "Containment · recovery"],
                    ["05", "Preserve evidence", "Decisions · remediation · closure"],
                  ].map(([number, title, detail], index) => (
                    <div
                      key={number}
                      className="control-sequence-stage relative flex items-center gap-4 py-3 text-white/75"
                      style={{ "--sequence-delay": `${index * 1.2}s` } as CSSProperties}
                    >
                      <span
                        className="control-sequence-node z-10 flex h-[35px] w-[35px] shrink-0 items-center justify-center border border-white/20 bg-[#202020] font-mono text-[9px]"
                        style={{ "--sequence-delay": `${index * 1.2}s` } as CSSProperties}
                      >{number}</span>
                      <div className="flex flex-1 items-center justify-between gap-3 border-b border-white/[.08] pb-3">
                        <p className="text-sm font-medium">{title}</p>
                        <p className="hidden text-right font-mono text-[8px] uppercase tracking-[.1em] text-white/40 sm:block">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 border border-white/10 bg-white/[.025]">
                  {[
                    ["Authority", "Declared"],
                    ["Safeguards", "Mapped"],
                    ["Evidence", "Connected"],
                  ].map(([label, value]) => (
                    <div key={label} className="border-r border-white/10 p-3 last:border-r-0 md:p-4">
                      <p className="font-mono text-[8px] uppercase tracking-[.13em] text-white/40">{label}</p>
                      <p className="mt-2 text-xs text-white/80">{value}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-right font-mono text-[8px] uppercase tracking-[.14em] text-white/35">One agent estate · one control language</p>
              </div>
              <p className="mt-4 text-right font-mono text-[9px] uppercase tracking-[.18em] text-white/35">The control gaps are connected. The response should be too.</p>
            </div>
          </div>
          <div className="mx-auto mt-20 flex max-w-[1320px] items-center gap-4 border-t border-white/10 pt-6">
            <span className="font-mono text-[9px] uppercase tracking-[.2em] text-white/40">For accountable leadership</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="max-w-[650px] text-right text-xs leading-5 text-white/55">CCOs · MLROs · SMF holders · CROs · COOs · CISOs · CIOs · Resilience · Audit</span>
          </div>
        </section>

        <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-[1220px] gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
            <div>
              <Eyebrow>The decision-maker challenge / 01</Eyebrow>
              <h2 className="max-w-lg text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-5xl">
                The barriers to agentic AI adoption are no longer technical.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#666]">
                Your teams can build or buy agents. The harder question is whether the firm can govern them once they act across customer, financial and operational processes.
              </p>
            </div>
            <div>
              <p className="mb-4 font-mono text-[9px] uppercase tracking-[.18em] text-[#777]">Where control becomes difficult</p>
              <div className="border-t border-[#252525]/20">
                {challenges.map((challenge, index) => (
                  <article key={challenge.label} className="grid gap-2 border-b border-[#252525]/20 py-5 sm:grid-cols-[190px_1fr] sm:gap-7">
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-[9px] text-[#888]">0{index + 1}</span>
                      <h3 className="text-sm font-semibold">{challenge.label}</h3>
                    </div>
                    <p className="max-w-2xl text-sm leading-6 text-[#626262]">{challenge.text}</p>
                  </article>
                ))}
              </div>
              <p className="mt-7 border-l-2 border-[#777] pl-5 text-base font-medium leading-7 text-[#292929]">
                BuildMoat addresses these problems through five connected solutions with a shared control model.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#e8e8e6] px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_.65fr] lg:items-end">
              <div>
                <Eyebrow>Five connected solutions / 02</Eyebrow>
                <h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] md:text-6xl">
                  Control the whole lifecycle. Start with the gap that matters now.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-7 text-[#626262]">
                From an agent’s mandate to evidence of oversight, BuildMoat brings the questions leaders ask into a common operating environment.
              </p>
            </div>
            <div className="border-t border-[#222]/20">
              {solutions.map((solution) => (
                <article key={solution.id} id={`solution-${solution.id}`} className="grid gap-5 border-b border-[#222]/20 py-8 md:grid-cols-[72px_.85fr_1.15fr] md:gap-8 md:py-10">
                  <div className="flex items-center gap-3 md:block">
                    <span className="font-mono text-[10px] text-[#777]">{solution.number}</span>
                    <span className="hidden h-px w-8 bg-[#999] md:mt-4 md:block" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold leading-tight tracking-[-.03em] md:text-2xl">{solution.name}</h3>
                    <p className="mt-3 text-sm font-medium leading-6 text-[#4f4f4f]">{solution.short}</p>
                    <p className="mt-5 font-mono text-[8px] uppercase tracking-[.17em] text-[#777]">For</p>
                    <p className="mt-2 text-xs leading-6 text-[#666]">{solution.audience}</p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 md:border-l md:border-[#222]/15 md:pl-8">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[.17em] text-[#777]">The gap</p>
                      <p className="mt-2 text-sm leading-6 text-[#626262]">{solution.problem}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[.17em] text-[#777]">The BuildMoat solution</p>
                      <p className="mt-2 text-sm leading-6 text-[#454545]">{solution.response}</p>
                      <div className="mt-5 border-l border-[#888] pl-4">
                        <p className="font-mono text-[8px] uppercase tracking-[.15em] text-[#777]">Outcome</p>
                        <p className="mt-2 text-sm font-medium leading-6 text-[#292929]">{solution.outcome}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="solution-finder" className="dark-grid-surface scroll-mt-20 bg-[#191919] px-6 py-24 text-[#f2f2f0] md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_.7fr] lg:items-end">
              <div>
                <Eyebrow light>Find your starting point / 03</Eyebrow>
                <h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-6xl">
                  Start where the risk is most immediate.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-7 text-white/55">
                Choose the question your organisation needs to answer first. Each path begins with a focused engagement and a clear control baseline.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-[.95fr_1.05fr]">
              <div className="border-t border-white/15">
                {solutions.map((solution) => (
                  <button
                    key={solution.id}
                    type="button"
                    onClick={() => setSelectedSolution(solution.id)}
                    aria-pressed={selectedSolution === solution.id}
                    className={`group flex w-full items-start gap-4 border-b border-white/15 px-4 py-5 text-left transition-colors ${selectedSolution === solution.id ? "bg-white/[.09]" : "hover:bg-white/[.04]"}`}
                  >
                    <span className={`mt-0.5 font-mono text-[9px] ${selectedSolution === solution.id ? "text-white" : "text-white/40"}`}>{solution.number}</span>
                    <span className="flex-1">
                      <span className="block text-sm font-medium leading-6">{solution.short}</span>
                      <span className="mt-1 block text-xs text-white/45">{solution.name}</span>
                    </span>
                    <span aria-hidden="true" className={`mt-1 text-sm transition-transform ${selectedSolution === solution.id ? "translate-x-0 text-white" : "-translate-x-1 text-white/35 group-hover:translate-x-0"}`}>→</span>
                  </button>
                ))}
              </div>
              <div aria-live="polite" className="flex min-h-[350px] flex-col justify-between border border-white/15 bg-[#222] p-6 md:p-9">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[.2em] text-white/45">Your suggested starting point / {activeSolution.number}</p>
                  <h3 className="mt-6 max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-.045em] md:text-4xl">{activeSolution.name}</h3>
                  <p className="mt-5 max-w-xl text-base leading-7 text-white/65">{activeSolution.short}</p>
                  <div className="mt-8 border-t border-white/10 pt-5">
                    <p className="font-mono text-[8px] uppercase tracking-[.16em] text-white/40">First engagement</p>
                    <p className="mt-2 text-sm text-white/85">{activeSolution.engagement}</p>
                  </div>
                </div>
                <div className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-sm text-xs leading-5 text-white/45">Each engagement produces a clear control baseline and a prioritised implementation path into the wider BuildMoat platform.</p>
                  <Button
                    type="button"
                    onClick={openDemoModal}
                    className="group min-h-12 shrink-0 rounded-none bg-[#efefed] px-5 text-xs font-semibold text-[#171717] hover:bg-white"
                  >
                    Discuss this solution <Arrow />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
              <div>
                <Eyebrow>One model across the lines of defence / 04</Eyebrow>
                <h2 className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-5xl">
                  Built for the people who own, challenge and assure AI.
                </h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-[#666]">
                Agentic systems cut across functions. A shared control language gives each team a view relevant to its responsibility, without separating the evidence from the decisions it supports.
              </p>
            </div>
            <div className="grid border-t border-[#242424]/20 sm:grid-cols-2 lg:grid-cols-3">
              {audiences.map((item, index) => (
                <article key={item.role} className={`min-h-[175px] border-b border-[#242424]/20 py-6 sm:px-6 ${index % 3 !== 0 ? "sm:border-l sm:border-[#242424]/15" : ""} ${index % 2 === 0 ? "sm:pl-0" : ""}`}>
                  <p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#858585]">0{index + 1} / {item.role}</p>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-[#555]">{item.need}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 border-l-2 border-[#777] pl-5 text-lg font-medium leading-7 tracking-[-.02em] text-[#292929]">
              One agent estate. One control language. One defensible evidence record.
            </p>
          </div>
        </section>

        <section id="regulatory-alignment" className="bg-[#e7e7e5] px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div>
              <Eyebrow>Regulatory relevance / 05</Eyebrow>
              <h2 className="max-w-lg text-4xl font-semibold leading-[1.03] tracking-[-.05em] md:text-5xl">
                Make existing obligations operational as AI changes the work.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#626262]">
                BuildMoat helps firms operationalise existing obligations through control evidence relevant to the questions that matter. It supports oversight; it does not replace legal or regulatory advice.
              </p>
            </div>
            <div>
              <p className="mb-4 font-mono text-[9px] uppercase tracking-[.17em] text-[#777]">Evidence relevant to</p>
              <div className="border-t border-[#222]/20">
                {obligations.map((item, index) => (
                  <div key={item} className="flex items-start gap-5 border-b border-[#222]/20 py-4">
                    <span className="mt-0.5 font-mono text-[9px] text-[#888]">0{index + 1}</span>
                    <p className="text-sm leading-6 text-[#4f4f4f]">{item}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 max-w-3xl text-xs leading-6 text-[#717171]">
                Relevant frameworks and obligations depend on your organisation, activities and jurisdiction. BuildMoat is designed to help evidence control and accountability; it does not determine compliance or guarantee regulatory outcomes.
              </p>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#d9d9d7] px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <div aria-hidden="true" className="absolute -right-20 -top-28 h-[440px] w-[440px] rounded-full border border-[#222]/10 md:right-12 md:-top-52 md:h-[660px] md:w-[660px]" />
          <div aria-hidden="true" className="absolute -right-1 top-10 hidden h-[300px] w-[300px] rounded-full border border-[#222]/10 md:block" />
          <div className="relative mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <Eyebrow>Choose one material workflow / 06</Eyebrow>
              <h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] md:text-6xl">
                Start with one agent. Build control across the estate.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[#555]">
                In a 30-minute Agent Control Review, identify the authority, control, resilience and evidence questions your firm needs to answer for a real workflow.
              </p>
            </div>
            <Button
              type="button"
              onClick={openDemoModal}
              className="group min-h-14 rounded-none bg-[#171717] px-7 text-sm font-semibold text-white hover:bg-[#333] hover:text-white"
            >
              Book a 30-minute Agent Control Review <Arrow />
            </Button>
          </div>
          <div className="relative mx-auto mt-14 grid max-w-[1320px] grid-cols-2 border-t border-[#222]/20 pt-5 font-mono text-[8px] uppercase tracking-[.14em] text-[#6c6c6c] sm:grid-cols-4">
            {["Authority", "Control", "Resilience", "Evidence"].map((item) => <span key={item} className="py-2">{item}</span>)}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}