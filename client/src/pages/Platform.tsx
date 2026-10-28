import type { CSSProperties } from "react";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/contexts/DemoModalContext";

const capabilities = [
  {
    number: "01",
    name: "Authority Studio",
    summary: "Define what every agent is authorised to do.",
    detail:
      "Set a behavioural envelope before deployment: business purpose, autonomy level, accountable owner, permitted actions, data boundaries, approved tools, operational limits, financial thresholds, human-approval rules and prohibited activities.",
    audience: "AI leadership · Product · Risk · Compliance · accountable Senior Managers",
    outcome: "A defined mandate, named owner and reviewable authority for every material agent.",
    mark: "A",
  },
  {
    number: "02",
    name: "Control Fabric",
    summary: "Convert policy into a verifiable control model.",
    detail:
      "Map internal policy, risk appetite and regulatory obligations to safeguards across identity, permissions, tools, APIs, data, networks, workflow approvals, configuration management and containment procedures.",
    audience: "Security Architecture · Technology Risk · Compliance · Internal Audit · Control Owners",
    outcome: "A live view of how policy requirements are implemented and evidenced.",
    mark: "C",
  },
  {
    number: "03",
    name: "Runtime Guard & Telemetry",
    summary: "Monitor live behaviour against approved boundaries.",
    detail:
      "Connect evidence from agent frameworks, API gateways, identity platforms, cloud environments, workflow systems, security tools and ticketing workflows. Identify material exceptions and changed conditions.",
    audience: "CISO teams · AI Platform teams · Risk · Security Operations · Compliance",
    outcome: "Earlier identification of agent risk, with context on ownership, authority and required action.",
    mark: "R",
  },
  {
    number: "04",
    name: "Resilience & Containment Hub",
    summary: "Prepare for agent disruption before it affects customers.",
    detail:
      "Map agents to business services, technical dependencies and third-party providers. Define and test procedures for pause, isolation, credential review, connector disablement, manual fallback, recovery and remediation.",
    audience: "Operational Resilience · COO · CISO · CIO · Incident Response",
    outcome: "Tested readiness to contain and recover from agent-related operational disruption.",
    mark: "↯",
  },
  {
    number: "05",
    name: "Evidence Ledger",
    summary: "Maintain the evidence of accountable oversight.",
    detail:
      "Build a time-stamped, tamper-evident record linking agent authority, controls, activity, approvals, exceptions, decisions, risk acceptance, remediation and closure.",
    audience: "SMF holders · CCOs · MLROs · Risk · Audit · Board Secretariat",
    outcome: "Decision-grade evidence for Senior Managers, boards, internal audit, clients and regulators.",
    mark: "E",
  },
];

const lifecycle = [
  {
    stage: "Authorise",
    work: "Records purpose, ownership, autonomy, limits, approvals and prohibited actions.",
    result: "Explicit delegated authority",
  },
  {
    stage: "Secure",
    work: "Connects requirements to identity, data, tool, API, network, workflow and containment controls.",
    result: "Defined technical boundaries",
  },
  {
    stage: "Observe",
    work: "Monitors relevant activity, control evidence, changes and exceptions.",
    result: "Live visibility of agent and control risk",
  },
  {
    stage: "Control",
    work: "Routes approvals, escalations, exception management and response actions through governed workflows.",
    result: "An accountable path from detection to action",
  },
  {
    stage: "Recover",
    work: "Supports containment, impact assessment, manual fallback, restoration, remediation and retesting.",
    result: "Greater operational-resilience readiness",
  },
  {
    stage: "Prove",
    work: "Preserves evidence of authority, controls, activity, decisions and outcome.",
    result: "Defensible oversight under scrutiny",
  },
];

const integrationGroups = [
  {
    area: "Agent & workflow estate",
    connects: "Internal and vendor agents · Models · Tools · APIs · Connectors · Orchestration · Automation platforms",
    signal: "What the agent can reach and do",
  },
  {
    area: "Identity & access",
    connects: "Workload identity · Service accounts · Permissions · Access reviews · Authentication · Privileged actions",
    signal: "Who and what is acting",
  },
  {
    area: "Cloud, network & data",
    connects: "Cloud configurations · Databases · Gateways · Network boundaries · Egress controls · DLP signals",
    signal: "Where actions and data flow",
  },
  {
    area: "Security & operations",
    connects: "Monitoring · SIEM · Alerts · Incident response · Ticketing · Vulnerability and case management",
    signal: "How exceptions are detected and handled",
  },
  {
    area: "Governance & assurance",
    connects: "Policies · Risk registers · Control libraries · Attestations · Audit evidence · Vendor risk · Board reporting",
    signal: "How oversight is owned and evidenced",
  },
];

const assuranceItems = [
  "Clear ownership and delegated authority for material agents",
  "Control evidence across technical, operational and third-party environments",
  "Change, exception and risk-acceptance workflows",
  "Operational-resilience testing and evidence of recovery readiness",
  "Evidence packs for Senior Managers, boards, audit and regulatory engagement",
  "One cross-platform control model for internal, vendor and third-party AI",
];

function ArrowMark({ light = false }: { light?: boolean }) {
  return (
    <span aria-hidden="true" className={`inline-flex transition-transform duration-200 group-hover:translate-x-1 ${light ? "text-gray-300" : "text-[#555555]"}`}>
      ↗
    </span>
  );
}

export default function Platform() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f7f7] text-[#171717]">
      <SEO
        title="Platform | Runtime Control for AI Agents"
        description="Connect agent authority to live controls, operational response and evidence. Explore the BuildMoat control model for regulated AI deployment."
        canonical="/platform"
      />
      <Navigation />

      <main>
        <section className="relative isolate min-h-[760px] overflow-hidden bg-[#111111] px-6 pb-24 pt-36 text-[#f2f2f2] md:px-10 md:pt-44 lg:min-h-[800px] lg:px-16">
          <div className="absolute inset-0 -z-10 opacity-50" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_38%,rgba(190,190,190,0.16),transparent_43%)]" />
            <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(224,231,213,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(224,231,213,.13)_1px,transparent_1px)] [background-size:68px_68px]" />
            <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#111111] to-transparent" />
          </div>

          <div className="mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-[1.1fr_.9fr]">
            <div className="relative z-10">
              <p className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.24em] text-[#c6c6c6]/70">
                <span className="h-px w-8 bg-[#c6c6c6]/60" />
                BuildMoat platform / 01
              </p>
              <h1 className="max-w-[760px] text-[clamp(3rem,5vw,5rem)] font-semibold leading-[.96] tracking-[-.06em]">
                The control and assurance platform <span className="text-[#c8c8c8]">for AI agents.</span>
              </h1>
              <p className="mt-8 max-w-[620px] text-lg leading-8 text-[#e0e0e0]/72 md:text-xl">
                Define authority. Connect controls. Govern action. Prove oversight.
              </p>
              <p className="mt-4 max-w-[590px] text-sm leading-7 text-[#d0d0d0]/65 md:text-base">
                BuildMoat connects agent mandates to the controls, telemetry, response workflows and evidence regulated organisations need to deploy AI agents with confidence.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#control-model"
                  className="group inline-flex min-h-14 items-center justify-center gap-5 bg-[#ededed] px-6 text-sm font-semibold text-[#171717] transition-colors hover:bg-white"
                >
                  See the BuildMoat control model <ArrowMark />
                </a>
                <Button
                  type="button"
                  onClick={openDemoModal}
                  className="min-h-14 rounded-none border border-white/25 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  Request a demo
                </Button>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 font-mono text-[9px] uppercase tracking-[.17em] text-[#d0d0d0]/55 md:text-[10px]">
                <span>Agent authority</span><span>Runtime controls</span><span>Operational response</span><span>Decision-grade evidence</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
              <div className="absolute -inset-7 border border-white/10" aria-hidden="true" />
              <div className="relative border border-white/15 bg-[#1c1c1c]/95 p-5 shadow-[0_35px_100px_rgba(0,0,0,.3)] md:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[.22em] text-white/45">Control plane</p>
                    <p className="mt-1 text-sm font-medium text-white/85">Authority connected to evidence</p>
                  </div>
                  <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.12em] text-[#d0d0d0]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#bdbdbd]" /> Governed
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 py-5">
                  {[
                    ["Agent estate", "Agents · tools · workflows"],
                    ["Enterprise estate", "Identity · data · cloud"],
                  ].map(([heading, sub]) => (
                    <div key={heading} className="border border-white/10 bg-white/[.025] p-3 md:p-4">
                      <p className="font-mono text-[9px] uppercase tracking-[.12em] text-white/45">{heading}</p>
                      <p className="mt-2 text-xs leading-5 text-white/75">{sub}</p>
                    </div>
                  ))}
                </div>
                <div className="relative flex justify-center py-1" aria-hidden="true">
                  <div className="absolute top-1/2 h-px w-[78%] bg-white/20" />
                  <span className="relative bg-[#1c1c1c] px-3 font-mono text-[8px] uppercase tracking-[.2em] text-white/60">Integrations · telemetry · workflows</span>
                </div>

                <div className="mt-5 border border-white/20 bg-[#252525] p-4 md:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-mono text-[9px] uppercase tracking-[.2em] text-white/55">BuildMoat / governed environment</p>
                    <span className="font-mono text-[9px] text-white/45">01 — 05</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {capabilities.map((item, index) => (
                      <div
                        key={item.name}
                        className="control-sequence-stage min-h-[86px] border border-white/10 bg-white/[.025] p-2"
                        style={{ "--sequence-delay": `${index * 1.2}s` } as CSSProperties}
                      >
                        <span className="font-mono text-[9px] text-white/60">0{index + 1}</span>
                        <p className="mt-3 text-[9px] leading-[1.35] text-white/80 md:text-[10px]">{item.name.replace(" & Telemetry", "").replace(" Hub", "")}</p>
                      </div>
                    ))}
                  </div>
                  <div className="control-sequence-track mt-3" aria-hidden="true">
                    <span className="control-sequence-progress" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-[9px] text-white/40">
                  <span>Authority → controls → action → evidence</span>
                  <span className="font-mono uppercase tracking-[.12em]">Control lifecycle</span>
                </div>
              </div>
              <p className="mt-4 text-right font-mono text-[9px] uppercase tracking-[.18em] text-white/35">One governed environment for agent control</p>
            </div>
          </div>

          <div className="mx-auto mt-20 flex max-w-[1320px] items-center gap-4 border-t border-white/10 pt-6">
            <span className="font-mono text-[9px] uppercase tracking-[.2em] text-white/45">Designed for</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-right text-xs text-white/55">CISOs · CIOs / CTOs · Heads of AI · Governance · Compliance · Resilience</span>
          </div>
        </section>

        <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">The control gap / 02</p>
              <h2 className="max-w-lg text-4xl font-semibold leading-[1.05] tracking-[-.045em] md:text-5xl">
                Agents change the control surface.
              </h2>
            </div>
            <div className="pt-1">
              <p className="text-lg leading-8 text-[#454545]">
                AI agents do more than generate outputs. They access data, invoke tools, call APIs, trigger workflows and influence customer, financial and operational outcomes.
              </p>
              <p className="mt-5 text-sm leading-7 text-[#666666]">
                Risk now sits across the environment around the model. Most firms already own controls across these areas; what is missing is a way to connect them to the authority granted to each agent—and to create a complete record of whether those controls worked.
              </p>
              <div className="mt-9 grid grid-cols-1 gap-x-10 border-t border-[#333333]/15 sm:grid-cols-2">
                {[
                  "Agent and workload identities",
                  "Tool, API and connector permissions",
                  "Data access and retrieval sources",
                  "Workflow actions and downstream systems",
                  "Network and external-service exposure",
                  "Human approvals and decision thresholds",
                  "Third-party dependencies and supplier changes",
                  "Response and recovery when controls fail",
                ].map((item, i) => (
                  <div key={item} className="flex items-start gap-4 border-b border-[#333333]/15 py-4">
                    <span className="mt-0.5 font-mono text-[10px] text-[#777777]">0{i + 1}</span>
                    <span className="text-sm text-[#444444]">{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-8 border-l-2 border-[#777777] pl-5 text-base font-medium leading-7 text-[#292929]">
                BuildMoat is the layer that connects approved agent authority to live control evidence.
              </p>
            </div>
          </div>
        </section>

        <section id="control-model" className="scroll-mt-20 bg-[#ededed] px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">Control model / 03</p>
                <h2 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-.05em] md:text-6xl">
                  One control plane across your agent and enterprise estate.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#606060]">
                BuildMoat sits across the environments where agents operate and the systems that govern enterprise risk.
              </p>
            </div>

            <div className="border border-[#333333]/15 bg-[#f7f7f7]">
              <div className="bg-[#181818] px-5 py-7 text-[#f2f2f2] md:px-9 md:py-9">
                <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[.22em] text-white/60">BuildMoat control plane</p>
                    <h3 className="mt-2 text-xl font-medium tracking-tight">Authority, technical assurance, resilience & evidence</h3>
                  </div>
                  <p className="font-mono text-[9px] uppercase tracking-[.13em] text-white/40">Common operating context</p>
                </div>
                <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
                  {capabilities.map((item, i) => (
                    <div key={item.name} className={`py-4 sm:px-4 sm:py-2 ${i === 0 ? "sm:pl-0" : ""}`}>
                      <span className="font-mono text-[9px] text-[#c0c0c0]/65">0{i + 1}</span>
                      <p className="mt-3 text-sm font-medium leading-5">{item.name}</p>
                      <p className="mt-2 text-xs leading-5 text-white/45">{["Define authority", "Map safeguards", "Monitor action", "Coordinate response", "Preserve evidence"][i]}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid divide-y divide-[#333333]/15 md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="p-5 md:p-8">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-2 w-2 bg-[#777777]" />
                    <p className="font-mono text-[9px] uppercase tracking-[.2em] text-[#666666]">Agent & automation estate</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {["Internal agents & copilots", "Agent frameworks & orchestrators", "Custom applications & workflows", "Vendor agents & AI services", "Models · tools · APIs · connectors"].map((item) => (
                      <div key={item} className="min-h-[64px] border border-[#333333]/10 bg-[#f0f0f0] p-3 text-xs leading-5 text-[#444444]">{item}</div>
                    ))}
                  </div>
                </div>
                <div className="p-5 md:p-8">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-2 w-2 bg-[#777777]" />
                    <p className="font-mono text-[9px] uppercase tracking-[.2em] text-[#666666]">Enterprise control estate</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {["Identity & access management", "API gateways & workflow platforms", "Cloud · network · data environments", "Security · monitoring · ticketing", "GRC · audit · resilience systems"].map((item) => (
                      <div key={item} className="min-h-[64px] border border-[#333333]/10 bg-[#f0f0f0] p-3 text-xs leading-5 text-[#444444]">{item}</div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-3 border-t border-[#333333]/15 px-5 py-4 text-xs text-[#666666] md:flex-row md:items-center md:px-8">
                <span>API integrations · telemetry · evidence connectors · workflows</span>
                <span className="font-mono text-[9px] uppercase tracking-[.12em]">Your systems remain your systems</span>
              </div>
            </div>

            <p className="mt-6 max-w-4xl text-sm leading-7 text-[#606060]">
              BuildMoat does not attempt to replace your identity provider, API gateway, cloud-security tooling, SIEM or GRC platform. It gives those systems a common operating context: agent authority, approved boundaries, accountable ownership, control status and evidence.
            </p>
          </div>
        </section>

        <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 grid gap-7 lg:grid-cols-[1fr_.7fr] lg:items-end">
              <div>
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">Five platform capabilities / 04</p>
                <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-.05em] md:text-6xl">
                  Five capabilities. One governed agent estate.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-7 text-[#666666]">
                Connect governance intent to engineering controls and operational action—with ownership and evidence carried across the lifecycle.
              </p>
            </div>
            <div className="border-t border-[#333333]/20">
              {capabilities.map((item, i) => (
                <article key={item.name} className="grid gap-6 border-b border-[#333333]/20 py-8 md:grid-cols-[76px_1fr_1fr] md:gap-10 md:py-10">
                  <div className="flex items-start gap-4 md:block">
                    <span className="font-mono text-[10px] text-[#777777]">0{i + 1}</span>
                    <span className="flex h-10 w-10 items-center justify-center border border-[#555555]/20 font-mono text-sm text-[#555555] md:mt-5">{item.mark}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{item.name}</h3>
                    <p className="mt-2 text-sm font-medium text-[#555555]">{item.summary}</p>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-[#666666]">{item.detail}</p>
                  </div>
                  <div className="flex flex-col justify-between gap-5 md:border-l md:border-[#333333]/15 md:pl-8">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#777777]">For</p>
                      <p className="mt-2 text-xs leading-6 text-[#606060]">{item.audience}</p>
                    </div>
                    <div className="border-l border-[#777777] pl-4">
                      <p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#777777]">Outcome</p>
                      <p className="mt-2 text-sm leading-6 text-[#333333]">{item.outcome}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="dark-grid-surface bg-[#181818] px-6 py-24 text-[#f2f2f2] md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-white/55">How it works / 05</p>
                <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-.05em] md:text-6xl">One lifecycle for every material agent.</h2>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-white/60">Authorise → Secure → Observe → Control → Recover → Prove</p>
            </div>

            <div className="hidden overflow-hidden border border-white/15 lg:block">
              <div className="grid grid-cols-[.62fr_1.55fr_1fr] bg-white/[.045] font-mono text-[9px] uppercase tracking-[.17em] text-white/45">
                <div className="px-5 py-4">Stage</div><div className="px-5 py-4">What BuildMoat does</div><div className="px-5 py-4">What the firm gains</div>
              </div>
              {lifecycle.map((row, i) => (
                <div key={row.stage} className="grid grid-cols-[.62fr_1.55fr_1fr] border-t border-white/10">
                  <div className="flex items-center gap-4 px-5 py-5">
                    <span className="font-mono text-[9px] text-white/50">0{i + 1}</span>
                    <span className="text-sm font-medium">{row.stage}</span>
                  </div>
                  <p className="border-l border-white/10 px-5 py-5 text-sm leading-6 text-white/65">{row.work}</p>
                  <p className="border-l border-white/10 px-5 py-5 text-sm leading-6 text-[#d0d0d0]">{row.result}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 lg:hidden">
              {lifecycle.map((row, i) => (
                <article key={row.stage} className="border border-white/15 p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="font-mono text-[9px] text-white/50">0{i + 1}</span><h3 className="font-medium">{row.stage}</h3>
                  </div>
                  <p className="text-sm leading-6 text-white/65">{row.work}</p>
                  <p className="mt-3 border-l border-[#999999] pl-3 text-sm leading-6 text-[#d0d0d0]">{row.result}</p>
                </article>
              ))}
            </div>
            <p className="mt-7 max-w-3xl text-sm leading-7 text-white/50">
              Make the control lifecycle repeatable across internal agents, vendor AI, copilots, custom workflows and connected enterprise systems.
            </p>
          </div>
        </section>

        <section className="bg-[#ededed] px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">Integrations & deployment / 06</p>
              <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-.05em] md:text-5xl">Work with the controls you already have.</h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#606060]">
                Connect the systems where agents are built, deployed, monitored and governed. Start with one material workflow and the systems already producing relevant evidence; expand the control model as your agent estate grows.
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-[#333333]/15 pt-5">
                <span className="h-2 w-2 bg-[#777777]" />
                <span className="font-mono text-[9px] uppercase tracking-[.16em] text-[#666666]">Connect what exists. Extend as needed.</span>
              </div>
            </div>
            <div className="border-t border-[#333333]/20">
              {integrationGroups.map((group, i) => (
                <div key={group.area} className="grid gap-3 border-b border-[#333333]/20 py-5 sm:grid-cols-[170px_1fr] sm:gap-6">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-[9px] text-[#777777]">0{i + 1}</span>
                    <h3 className="text-sm font-semibold leading-5">{group.area}</h3>
                  </div>
                  <div>
                    <p className="text-sm leading-6 text-[#606060]">{group.connects}</p>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[.11em] text-[#777777]">Evidence context: {group.signal}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.83fr_1.17fr] lg:gap-24">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">Enterprise assurance / 07</p>
              <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-.05em] md:text-5xl">Built for accountable AI deployment.</h2>
              <p className="mt-6 text-sm leading-7 text-[#666666]">
                Regulated operation requires more than a policy statement. It requires ownership, technical evidence and a credible route from exception to action.
              </p>
            </div>
            <div>
              <div className="grid gap-0 border-t border-[#333333]/20 sm:grid-cols-2">
                {assuranceItems.map((item, i) => (
                  <div key={item} className={`flex gap-4 border-b border-[#333333]/20 py-5 ${i % 2 === 0 ? "sm:pr-7" : "sm:border-l sm:pl-7"}`}>
                    <span className="mt-0.5 font-mono text-[9px] text-[#777777]">0{i + 1}</span>
                    <p className="text-sm leading-6 text-[#454545]">{item}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 border-l-2 border-[#777777] pl-5 text-lg font-medium leading-7 tracking-[-.02em] text-[#292929]">
                BuildMoat is not an additional policy repository. It is the control environment that makes AI policy operational.
              </p>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#e7e7e7] px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-[#555555]/10 md:right-10 md:top-[-135px] md:h-[510px] md:w-[510px]" aria-hidden="true" />
          <div className="absolute -right-6 -top-14 h-60 w-60 rounded-full border border-[#555555]/10 md:right-20 md:top-[-95px] md:h-[390px] md:w-[390px]" aria-hidden="true" />
          <div className="relative mx-auto flex max-w-[1320px] flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">Technical review / 08</p>
              <h2 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-.05em] md:text-6xl">See BuildMoat on one real workflow.</h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[#505050]">
                Bring one AI-assisted decision or agent workflow. In 30 minutes, see how BuildMoat maps authority, controls, evidence and accountability gaps—without requiring system access.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                onClick={openDemoModal}
                className="group min-h-14 rounded-none bg-[#181818] px-6 text-sm font-semibold text-[#f3f3f3] hover:bg-[#303030] hover:text-white"
              >
                Book a 30-minute Agent Control Review <span className="ml-2">↗</span>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}