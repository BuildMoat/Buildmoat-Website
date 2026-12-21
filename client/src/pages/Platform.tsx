import type { CSSProperties } from "react";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import { trackEvent } from "@/lib/analytics";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/contexts/DemoModalContext";

const capabilities = [
  {
    number: "01",
    name: "Authority Studio",
    summary: "Define what AI can do.",
    detail:
      "Create version-controlled behavioural envelopes that establish each agent's business purpose, permissions, financial limits and accountable ownership.",
    supporting: "Approve the authority before granting autonomy.",
    mark: "A",
  },
  {
    number: "02",
    name: "Control Fabric",
    summary: "Make business authority enforceable.",
    detail:
      "Connect approved business mandates to technical safeguards across integrated systems, APIs, tools and data sources.",
    supporting: "Turn institutional decisions into operational controls.",
    mark: "C",
  },
  {
    number: "03",
    name: "Runtime Guard & Telemetry",
    summary: "Let authorised actions happen.",
    detail:
      "Evaluate agent requests against approved behavioural envelopes before execution.",
    supporting:
      "Observe proposed activity, enable authorised requests and prevent actions outside approved authority when enforcement is active.",
    mark: "R",
  },
  {
    number: "04",
    name: "Resilience & Containment",
    summary: "Retain the ability to intervene.",
    detail:
      "Support operational intervention and containment through connected controls when agent activity requires restriction or additional oversight.",
    supporting: "Maintain institutional control as autonomy expands.",
    mark: "↯",
  },
  {
    number: "05",
    name: "Evidence Ledger",
    summary: "Make autonomy accountable.",
    detail:
      "Maintain tamper-evident records of delegated authority, agent activity and enforcement decisions.",
    supporting: "Connect governed actions to approved mandates and accountable ownership.",
    mark: "E",
  },
];

const executionStages = ["Authorise", "Observe", "Enforce", "Evidence", "Expand"];

const integrationItems = [
  "Agent frameworks and orchestration",
  "Enterprise APIs, tools and data",
  "Identity and access management",
  "Security and operational controls",
  "Governance and assurance systems",
];

const assuranceItems = [
  "Deterministic runtime enforcement",
  "Named accountable ownership",
  "Version-controlled authority",
  "Tamper-evident evidence",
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
    <div className="platform-page min-h-screen overflow-hidden bg-[#f3f4ef] text-[#202622]">
      <SEO
        title="BuildMoat Platform | Infrastructure for Accountable AI Autonomy"
        description="Give AI agents authority to perform consequential business activities with enforceable boundaries and continuous accountability."
        canonical="/platform"
      />
      <Navigation />

      <main>
        <section className="platform-hero relative isolate min-h-[760px] overflow-hidden bg-[#202622] px-6 pb-24 pt-36 text-[#f3f4ef] md:px-10 md:pt-44 lg:min-h-[800px] lg:px-16">
          <div className="absolute inset-0 -z-10 opacity-50" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_38%,rgba(190,190,190,0.16),transparent_43%)]" />
            <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(224,231,213,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(224,231,213,.13)_1px,transparent_1px)] [background-size:68px_68px]" />
            <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#111111] to-transparent" />
          </div>

          <div className="mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-[1.1fr_.9fr]">
            <div className="relative z-10">
              <p className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.24em] text-[#c6c6c6]/70">
                <span className="h-px w-8 bg-[#c6c6c6]/60" />
                The BuildMoat platform
              </p>
              <h1 className="max-w-[760px] text-[clamp(3rem,5vw,5rem)] font-semibold leading-[.96] tracking-[-.06em]">
                  The infrastructure for <span className="text-[#c4e66c]">accountable autonomy.</span>
              </h1>
              <p className="mt-8 max-w-[620px] text-lg leading-8 text-[#e0e0e0]/72 md:text-xl">
                Give AI agents the authority to perform consequential business activities, with enforceable operating boundaries and continuous accountability.
              </p>
              <p className="mt-4 max-w-[590px] text-sm leading-7 text-[#d0d0d0]/65 md:text-base">
                BuildMoat connects approved business authority to the point where AI agents act.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  type="button"
                  onClick={openDemoModal}
                  className="min-h-14 rounded-none bg-[#ededed] px-6 text-sm font-semibold text-[#171717] hover:bg-white"
                >
                  Book a demo
                </Button>
                <a
                  href="/assessment"
                  onClick={() => trackEvent("authority_assessment_cta_clicked", "assessment", "platform_hero")}
                  className="group inline-flex min-h-14 items-center justify-center gap-3 border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Start the AI Authority &amp; Value Assessment <ArrowMark light />
                </a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 font-mono text-[9px] uppercase tracking-[.17em] text-[#d0d0d0]/55 md:text-[10px]">
                <span>Approved authority</span><span>Enforceable boundaries</span><span>Continuous accountability</span>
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
                  <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.12em] text-[#c4e66c]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c4e66c]" /> Governed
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
                    <span className="font-mono text-[9px] text-white/45">01 to 05</span>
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

        <section className="platform-capabilities px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 grid gap-7 lg:grid-cols-[1fr_.7fr] lg:items-end">
              <div>
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">The authority infrastructure</p>
                <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-.05em] md:text-6xl">
                  Five capabilities. One authority infrastructure.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-7 text-[#666666]">
                Connect approved business authority to the controls, decisions and evidence that govern agent action.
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
                  <div className="flex items-center md:border-l md:border-[#333333]/15 md:pl-8">
                    <p className="border-l border-[#777777] pl-4 text-sm font-medium leading-6 text-[#333333]">{item.supporting}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="platform-sequence dark-grid-surface bg-[#202622] px-6 py-24 text-[#f3f4ef] md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-white/55">The operating sequence</p>
                <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-.05em] md:text-6xl">From approved authority to accountable execution.</h2>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[.14em] text-white/60">Authorise → Observe → Enforce → Evidence → Expand</p>
            </div>

            <ol className="grid overflow-hidden border border-white/15 sm:grid-cols-2 lg:grid-cols-5">
              {executionStages.map((stage, i) => (
                <li
                  key={stage}
                  className="control-sequence-stage border-b border-white/10 p-5 last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0"
                  style={{ "--sequence-delay": `${i * 1.2}s` } as CSSProperties}
                >
                  <span className="font-mono text-[9px] text-white/45">0{i + 1}</span>
                  <p className="mt-4 text-lg font-medium">{stage}</p>
                </li>
              ))}
            </ol>
            <p className="mt-7 max-w-3xl text-sm leading-7 text-white/65">
              Define the mandate. Understand agent behaviour. Enforce approved boundaries. Capture evidence. Use operational outcomes to inform greater delegation.
            </p>
          </div>
        </section>

        <section className="platform-integrations bg-[#e8ebe4] px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">Integrations and deployment</p>
              <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-.05em] md:text-5xl">Works with your enterprise. Not against it.</h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#606060]">
                BuildMoat is designed to complement your existing AI infrastructure, enterprise systems and governance frameworks.
              </p>
              <div className="mt-8 border-t border-[#333333]/15 pt-5">
                <a href="/integrations" className="group inline-flex items-center text-sm font-semibold text-[#292929] hover:text-black">
                  Explore integrations and deployment <ArrowMark />
                </a>
              </div>
            </div>
            <ul className="border-t border-[#333333]/20">
              {integrationItems.map((item, i) => (
                <li key={item} className="flex items-start gap-4 border-b border-[#333333]/20 py-5">
                  <span className="mt-0.5 font-mono text-[9px] text-[#777777]">0{i + 1}</span>
                  <span className="text-sm leading-6 text-[#454545]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="platform-assurance px-6 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.83fr_1.17fr] lg:gap-24">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">Regulated financial services</p>
              <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-.05em] md:text-5xl">Built for consequential business decisions.</h2>
              <p className="mt-6 text-sm leading-7 text-[#666666]">
                Designed for the demands of regulated financial services.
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
            </div>
          </div>
        </section>

        <section className="platform-cta relative overflow-hidden bg-[#e8ebe4] px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-[#555555]/10 md:right-10 md:top-[-135px] md:h-[510px] md:w-[510px]" aria-hidden="true" />
          <div className="absolute -right-6 -top-14 h-60 w-60 rounded-full border border-[#555555]/10 md:right-20 md:top-[-95px] md:h-[390px] md:w-[390px]" aria-hidden="true" />
          <div className="relative mx-auto flex max-w-[1320px] flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#666666]">Accountable autonomy</p>
              <h2 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-.05em] md:text-6xl">Give your agents the authority to do more.</h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[#505050]">
                Explore how BuildMoat can help your institution expand autonomous operations while retaining enforceable control.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                onClick={openDemoModal}
                className="group min-h-14 rounded-none bg-[#181818] px-6 text-sm font-semibold text-[#f3f3f3] hover:bg-[#303030] hover:text-white"
              >
                Book a demo <span className="ml-2">↗</span>
              </Button>
              <a
                href="/assessment"
                onClick={() => trackEvent("authority_assessment_cta_clicked", "assessment", "platform_footer")}
                className="group inline-flex min-h-14 items-center justify-center border border-[#181818]/25 px-6 text-sm font-semibold text-[#181818] transition-colors hover:bg-[#181818]/5"
              >
                Start the AI Authority &amp; Value Assessment <ArrowMark />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}