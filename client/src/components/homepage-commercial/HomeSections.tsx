import type { ReactNode } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import heroDemo from "@assets/buildmoat-autonomous-execution_1797294929425.gif";
import behaviouralEnvelope from "@assets/buildmoat-behavioural-envelope_1797295117242.gif";
import evidenceLedger from "@assets/buildmoat-evidence-ledger_1797295122818.gif";
import MediaPlaceholder from "./MediaPlaceholder";

type HomepageCommercialProps = {
  onBookDemo: () => void;
  onBookAssessment: () => void;
};

const roles = [
  {
    name: "For CEOs",
    statement: "Realise greater AI value.",
    detail: "Turn AI investment into productive business operations.",
  },
  {
    name: "For Risk Leaders",
    statement: "Retain institutional control.",
    detail: "Enforce approved risk boundaries and demonstrate accountability.",
  },
  {
    name: "For AI Leaders",
    statement: "Accelerate deployment.",
    detail: "Move more AI agents from pilot to production.",
  },
];

const outcomes = [
  {
    title: "Accelerate adoption",
    body: "Put more AI use cases into production with enforceable business authority.",
  },
  {
    title: "Unlock productivity",
    body: "Enable agents to perform approved business activities without unnecessary manual intervention.",
  },
  {
    title: "Scale with confidence",
    body: "Expand autonomous operations while maintaining institutional control and accountability.",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Define business authority",
    modules: "Authority Studio | Behavioural Envelope",
    description:
      "Establish exactly what each AI agent is permitted to do, within what limits and under whose accountability.",
    capture: "Behavioural Envelope",
    imageFirst: false,
  },
  {
    number: "02",
    title: "Enforce authority before execution",
    modules: "Active Control Fabric | Runtime Guard and Telemetry",
    description:
      "Allow authorised actions to proceed. Prevent actions outside approved mandates. Retain control as agents operate.",
    capture: "Gateway outcomes",
    imageFirst: true,
  },
  {
    number: "03",
    title: "Demonstrate accountable execution",
    modules: "Evidence Ledger",
    description:
      "Maintain a tamper-evident record of approved authority, agent actions, enforcement decisions and accountable ownership.",
    capture: "Evidence Ledger",
    imageFirst: false,
  },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-6 font-mono text-[9px] uppercase tracking-[.22em] text-current/45">
      {children}
    </p>
  );
}

function ActionButton({
  children,
  onClick,
  inverse = false,
  testId,
}: {
  children: ReactNode;
  onClick: () => void;
  inverse?: boolean;
  testId: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      className={`group inline-flex min-h-12 items-center justify-center gap-4 border px-5 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 ${
        inverse
          ? "border-white/30 text-white hover:bg-white hover:text-[#151515] focus-visible:ring-offset-[#151515]"
          : "border-[#252525]/25 text-[#202020] hover:bg-[#202020] hover:text-[#f3f3f1] focus-visible:ring-offset-[#f3f3f1]"
      }`}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </button>
  );
}

export function HeroSection({ onBookDemo, onBookAssessment }: HomepageCommercialProps) {
  return (
    <section
      id="homepage-hero"
      aria-labelledby="home-hero-title"
      data-testid="homepage-section-hero"
      className="relative overflow-hidden bg-[#202622] px-5 pb-12 pt-32 text-[#f3f4ef] sm:px-8 md:pb-16 md:pt-40 lg:px-14"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.03fr_.97fr] lg:gap-16">
          <div>
            <Eyebrow>Authority infrastructure for agentic AI</Eyebrow>
            <h1
              id="home-hero-title"
              className="max-w-[760px] text-[clamp(3.1rem,7.2vw,6.8rem)] font-semibold leading-[.94] tracking-[-.065em]"
              data-testid="text-home-hero-heading"
            >
              Accelerate agentic AI. <span className="text-[#c4e66c]">Unlock greater value.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-7 text-white/75 md:text-xl md:leading-8">
              Give your AI agents the authority to do more, without giving up control.
            </p>
            <p className="mt-5 max-w-[620px] text-sm leading-7 text-white/55 md:text-base">
              BuildMoat enables financial institutions to confidently delegate business authority to AI agents, enforce approved limits before execution and retain accountability as autonomy scales.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap">
              <ActionButton inverse onClick={onBookDemo} testId="button-home-hero-demo">
                Book a demo
              </ActionButton>
              <ActionButton inverse onClick={onBookAssessment} testId="button-home-hero-assessment">
                Book an AI Authority and Value Assessment
              </ActionButton>
            </div>
            <p className="mt-6 font-mono text-[9px] uppercase leading-5 tracking-[.14em] text-white/40">
              Built for regulated financial services. Model and framework agnostic by design.
            </p>
          </div>
          <MediaPlaceholder
            kind="video"
            title="Hero demo recording"
            testId="media-placeholder-hero-demo"
            className="text-[#efefec]"
            mediaSrc={heroDemo}
            mediaAlt="Northvale Bank demonstration showing a credit limit agent sending an authorised credit limit increase through the BuildMoat gateway to a business system."
            loading="eager"
          />
        </div>

        <div className="mt-14 grid border-t border-white/15 sm:grid-cols-3">
          {roles.map((role, index) => (
            <article
              key={role.name}
              className={`py-5 sm:pr-6 md:py-7 ${index > 0 ? "border-t border-white/15 sm:border-l sm:border-t-0 sm:pl-6" : ""}`}
              data-testid={`hero-role-${index + 1}`}
            >
              <p className="font-mono text-[9px] uppercase tracking-[.16em] text-white/45">{role.name}</p>
              <h2 className="mt-3 text-base font-medium">{role.statement}</h2>
              <p className="mt-2 max-w-xs text-xs leading-5 text-white/55">{role.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OutcomesSection() {
  return (
    <section
      aria-labelledby="home-outcomes-title"
      data-testid="homepage-section-outcomes"
      className="bg-[#e8ebe4] px-5 py-20 text-[#202622] sm:px-8 md:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-8 md:grid-cols-[.9fr_1.1fr] md:items-end md:gap-20">
          <div>
            <Eyebrow>Commercial outcomes / 02</Eyebrow>
            <h2 id="home-outcomes-title" className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-6xl" data-testid="text-home-outcomes-heading">
              More autonomy. More business value.
            </h2>
          </div>
          <p className="max-w-xl pb-1 text-base leading-7 text-[#5f5f5d] md:text-lg">
            Unlock the commercial potential of agentic AI by expanding what your institution can confidently authorise.
          </p>
        </div>
        <div className="mt-12 grid border-t border-[#222]/20 md:grid-cols-3">
          {outcomes.map((outcome, index) => (
            <article
              key={outcome.title}
              className={`py-6 md:py-8 md:pr-8 ${index > 0 ? "border-t border-[#222]/20 md:border-l md:border-t-0 md:pl-8" : ""}`}
              data-testid={`outcome-${index + 1}`}
            >
              <p className="font-mono text-[9px] tracking-[.15em] text-[#777]">0{index + 1}</p>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{outcome.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-[#626260]">{outcome.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <section
      aria-labelledby="home-capabilities-title"
      data-testid="homepage-section-capabilities"
      className="bg-[#f3f4ef] px-5 py-20 text-[#202622] sm:px-8 md:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 grid gap-7 md:grid-cols-[1fr_.7fr] md:items-end md:gap-16">
          <div>
            <Eyebrow>Platform capabilities / 03</Eyebrow>
            <h2 id="home-capabilities-title" className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-6xl" data-testid="text-home-capabilities-heading">
              Delegate the authority. Not the accountability.
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#626260]">
            One authority infrastructure connecting your governance decisions to the point where AI agents act.
          </p>
        </div>

        <div className="border-t border-[#222]/20">
          {capabilities.map((capability) => (
            <article
              key={capability.number}
              className="grid items-center gap-7 border-b border-[#222]/20 py-9 md:grid-cols-2 md:gap-12 md:py-12"
              data-testid={`capability-${capability.number}`}
            >
              <div className={capability.imageFirst ? "md:order-2" : ""}>
                <div className="mb-5 flex items-start gap-4">
                  <span className="font-mono text-[10px] text-[#858583]">{capability.number}</span>
                  <div>
                    <h3 className="text-2xl font-semibold leading-tight tracking-[-.035em] md:text-3xl">{capability.title}</h3>
                    <p className="mt-3 font-mono text-[9px] uppercase leading-5 tracking-[.12em] text-[#777]">{capability.modules}</p>
                  </div>
                </div>
                <p className="ml-8 max-w-xl text-sm leading-7 text-[#626260]">{capability.description}</p>
              </div>
              <MediaPlaceholder
                kind="image"
                title={capability.capture}
                testId={`media-placeholder-${capability.capture.toLowerCase().replaceAll(" ", "-")}`}
                className={`${capability.capture === "Gateway outcomes" ? "min-h-[230px] md:min-h-[290px]" : ""} text-[#383836] ${capability.imageFirst ? "md:order-1" : ""}`}
                mediaSrc={
                  capability.capture === "Behavioural Envelope"
                    ? behaviouralEnvelope
                    : capability.capture === "Evidence Ledger"
                      ? evidenceLedger
                      : undefined
                }
                mediaAlt={
                  capability.capture === "Behavioural Envelope"
                    ? "Northvale Bank credit-limit-agent behavioural envelope, showing permitted actions, approval requirements, restrictions, signature status and policy mapping."
                    : capability.capture === "Evidence Ledger"
                      ? "Northvale Bank Evidence Ledger interface, showing chain verification, audit export, decision filters and the ledger table."
                      : undefined
                }
                loading="lazy"
                caption={
                  capability.capture === "Gateway outcomes"
                    ? "Reserve space for a real capture showing successful authorised actions as prominently as blocked actions. Awaiting actual Northvale demo captures."
                    : undefined
                }
              />
            </article>
          ))}
        </div>

        <article className="mt-8 grid gap-4 border-l-2 border-[#777] bg-[#f0f0ee] px-5 py-5 sm:grid-cols-[.65fr_1.35fr] sm:items-center md:px-7" data-testid="capability-resilience">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#777]">Resilience and Containment</p>
            <h3 className="mt-2 text-base font-semibold">Retain the ability to intervene</h3>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-[#626260]">
            Support operational intervention and containment through integrated controls when additional oversight is required.
          </p>
        </article>

        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-[#222]/20 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[.15em] text-[#575755]">Authorise. Observe. Enforce. Evidence.</p>
          <Link
            href="/platform"
            className="group inline-flex min-h-11 items-center gap-3 self-start text-sm font-medium underline decoration-[#999] underline-offset-4 hover:decoration-[#222] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#444] sm:self-auto"
            data-testid="link-home-platform"
          >
            Explore the platform <ArrowDownRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function RegulatorySection() {
  const frameworks = ["SM&CR", "Consumer Duty", "Operational Resilience", "DORA", "EU AI Act"];
  return (
    <section
      aria-labelledby="home-regulatory-title"
      data-testid="homepage-section-regulatory"
      className="bg-[#e8ebe4] px-5 py-20 text-[#202622] sm:px-8 md:py-28 lg:px-14"
    >
      <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[.9fr_1.1fr] md:gap-20">
        <div>
          <Eyebrow>Regulatory confidence / 04</Eyebrow>
          <h2 id="home-regulatory-title" className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-6xl" data-testid="text-home-regulatory-heading">
            Commercial ambition. Institutional accountability.
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#5d5d5b] md:text-base">
            Built for the demands of regulated financial services, BuildMoat helps institutions translate governance requirements into enforceable operational controls and evidence.
          </p>
        </div>
        <div className="flex flex-col justify-center">
          <p className="mb-4 font-mono text-[9px] uppercase tracking-[.17em] text-[#777]">Relevant frameworks and obligations</p>
          <ul className="border-t border-[#222]/20" aria-label="Relevant frameworks and obligations">
            {frameworks.map((framework, index) => (
              <li key={framework} className="flex items-center gap-5 border-b border-[#222]/20 py-4" data-testid={`framework-${index + 1}`}>
                <span className="font-mono text-[9px] text-[#888]">0{index + 1}</span>
                <span className="text-sm font-medium">{framework}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-l-2 border-[#777] pl-4 text-lg font-medium leading-7 tracking-[-.02em]">
            Greater autonomy should not mean weaker accountability.
          </p>
          <Link
            href="/solutions#regulatory-alignment"
            className="group mt-6 inline-flex min-h-11 w-fit items-center gap-3 text-sm font-medium underline decoration-[#999] underline-offset-4 hover:decoration-[#222] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#444]"
            data-testid="link-home-regulatory-alignment"
          >
            Explore regulatory alignment <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ConversionSection({ onBookDemo, onBookAssessment }: HomepageCommercialProps) {
  return (
    <section
      id="demo-form"
      aria-labelledby="home-conversion-title"
      data-testid="homepage-section-conversion"
      className="bg-[#202622] px-5 py-20 text-[#f3f4ef] sm:px-8 md:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow>Next step / 05</Eyebrow>
        <h2 id="home-conversion-title" className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-6xl" data-testid="text-home-conversion-heading">
          Your AI investment deserves more than a pilot.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 md:text-lg">
          Discover how enforceable business authority could enable greater productivity, accelerated AI adoption and new commercial opportunities.
        </p>
        <div className="mt-12 grid border-t border-white/15 md:grid-cols-2">
          <article className="py-7 md:pr-10 md:py-9" data-testid="conversion-demo">
            <p className="font-mono text-[9px] uppercase tracking-[.18em] text-white/40">01 / Demonstration</p>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight">See BuildMoat in action.</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/55">
              Explore how BuildMoat defines, enforces and evidences delegated business authority.
            </p>
            <div className="mt-6">
              <ActionButton inverse onClick={onBookDemo} testId="button-home-final-demo">Book a demo</ActionButton>
            </div>
          </article>
          <article className="border-t border-white/15 py-7 md:border-l md:border-t-0 md:pl-10 md:py-9" data-testid="conversion-assessment">
            <p className="font-mono text-[9px] uppercase tracking-[.18em] text-white/40">02 / Assessment</p>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight">Discover your commercial opportunity.</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/55">
              Bring one AI agent or business workflow. Explore its commercial potential, authority requirements and opportunities for greater accountable autonomy.
            </p>
            <div className="mt-6">
              <ActionButton inverse onClick={onBookAssessment} testId="button-home-final-assessment">
                Book an AI Authority and Value Assessment
              </ActionButton>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
