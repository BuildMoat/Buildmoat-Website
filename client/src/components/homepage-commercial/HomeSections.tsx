import type { ReactNode } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import heroBackground from "@assets/hero-home-optimized.webp";
import autonomousExecution from "@assets/buildmoat-autonomous-execution_1797294929425.gif";
import behaviouralEnvelope from "@assets/buildmoat-behavioural-envelope_1797295117242.gif";
import evidenceLedger from "@assets/buildmoat-evidence-ledger_1797295122818.gif";
import MediaPlaceholder from "./MediaPlaceholder";

type HomepageCommercialProps = {
  onBookDemo: () => void;
  onBookAssessment: () => void;
};

const outcomes = [
  {
    audience: "For CEOs",
    title: "Realise greater AI value.",
    body: "Turn AI investment into productive business operations.",
  },
  {
    audience: "For Risk Leaders",
    title: "Retain institutional control.",
    body: "Enforce approved boundaries and demonstrate accountability as agents act.",
  },
  {
    audience: "For AI Leaders",
    title: "Accelerate deployment.",
    body: "Move more AI agents from pilot to production.",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Who authorised the agent?",
    modules: "Authority Studio | Behavioural Envelope",
    description:
      "See the named accountable owner, mandate version and signature status behind the agent's approved authority.",
    capture: "Behavioural Envelope",
    imageFirst: false,
  },
  {
    number: "02",
    title: "Did it act within its authority?",
    modules: "Active Control Fabric | Runtime Guard and Telemetry",
    description:
      "Follow an authorised action through the gateway and see how the request is assessed against the mandate in force.",
    capture: "Gateway outcomes",
    imageFirst: true,
  },
  {
    number: "03",
    title: "Can the institution prove it?",
    modules: "Evidence Ledger",
    description:
      "Review the evidence view for agent activity, accountable ownership and enforcement decisions.",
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
  primary = false,
  testId,
}: {
  children: ReactNode;
  onClick: () => void;
  inverse?: boolean;
  primary?: boolean;
  testId: string;
}) {
  const buttonStyles = primary
    ? "border-[#c4e66c] bg-[#c4e66c] text-[#202622] hover:bg-[#d4ef8c] focus-visible:ring-offset-[#151515]"
    : inverse
      ? "border-white/30 text-white hover:bg-white hover:text-[#151515] focus-visible:ring-offset-[#151515]"
      : "border-[#252525]/25 text-[#202020] hover:bg-[#202020] hover:text-[#f3f3f1] focus-visible:ring-offset-[#f3f3f1]";

  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      className={`group inline-flex min-h-12 items-center justify-center gap-4 border px-5 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 ${buttonStyles}`}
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
      className="relative isolate overflow-hidden bg-[#202622] px-5 pb-12 pt-32 text-[#f3f4ef] sm:px-8 md:pb-16 md:pt-40 lg:px-14"
    >
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img src={heroBackground} alt="" className="h-full w-full scale-[1.06] object-cover object-[center_60%] grayscale" />
        <div className="absolute inset-0 bg-[#101713]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101713]/20 via-transparent to-transparent" />
      </div>
      <div className="relative z-10 mx-auto max-w-[1320px]">
        <div className="max-w-[1080px]">
          <div>
            <Eyebrow>Authority infrastructure for agentic AI</Eyebrow>
            <h1
              id="home-hero-title"
              className="max-w-[1080px] text-[clamp(3.1rem,6vw,6rem)] font-semibold leading-[.94] tracking-[-.065em]"
              data-testid="text-home-hero-heading"
            >
              Delegate the authority. <span className="block text-[#c4e66c]">Not the accountability.</span>
            </h1>
            <p className="mt-7 max-w-[680px] text-base leading-7 text-white/70 md:text-lg md:leading-8">
              Unlock greater value from AI investments by confidently delegating business authority to agents, enforcing approved limits and retaining institutional accountability.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap">
              <ActionButton inverse primary onClick={onBookAssessment} testId="button-home-hero-assessment">
                Book an AI Authority and Value Assessment
              </ActionButton>
              <ActionButton inverse onClick={onBookDemo} testId="button-home-hero-demo">
                Book a demo
              </ActionButton>
            </div>
            <p className="mt-7 border-t border-white/15 pt-5 font-mono text-[9px] uppercase leading-5 tracking-[.14em] text-white/45">
              Built for regulated financial services. Model and framework agnostic by design.
            </p>
          </div>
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
        <div className="grid items-center gap-8 border-b border-[#222]/20 pb-12 md:grid-cols-[.9fr_1.1fr] md:gap-16 md:pb-16">
          <div>
            <Eyebrow>The Autonomy Value Gap / 02</Eyebrow>
            <h2 id="home-gap-title" className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-5xl" data-testid="text-home-gap-heading">
              Capability is not the same as value.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#5f5f5d] md:text-base">
              AI may be capable of more than an institution is ready to delegate. BuildMoat helps expand productive autonomy while accountability stays with the institution.
            </p>
          </div>
          <figure
            className="border border-[#263029]/15 bg-[#f3f4ef] p-5 sm:p-8"
            role="img"
            aria-label="Conceptual illustration of the gap between AI capability and the authority an institution is confident to delegate."
            data-testid="autonomy-value-gap-illustration"
          >
            <div className="mb-7 flex items-center justify-between gap-4 font-mono text-[8px] uppercase tracking-[.13em] text-[#667067]">
              <span>Conceptual illustration</span>
              <span className="text-right">Business value unlocked by autonomy</span>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 items-end gap-3">
                <div className="flex h-36 flex-col justify-between border border-[#27312a]/15 bg-white/60 p-4 sm:h-44">
                  <span className="font-mono text-[8px] uppercase tracking-[.13em] text-[#7b857b]">AI capability</span>
                  <span className="text-lg font-semibold tracking-[-.03em] sm:text-2xl">Can do</span>
                </div>
                <div className="flex h-24 flex-col justify-between border border-[#718163]/35 bg-[#d9e4ca] p-4 sm:h-32">
                  <span className="font-mono text-[8px] uppercase tracking-[.13em] text-[#5e6e57]">Institutional confidence</span>
                  <span className="text-lg font-semibold tracking-[-.03em] sm:text-2xl">Can delegate</span>
                </div>
              </div>
              <div aria-hidden="true" className="absolute bottom-[6.2rem] left-[40%] right-[40%] border-t border-dashed border-[#718163] sm:bottom-[7.7rem]">
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#f3f4ef] px-2 font-mono text-[7px] uppercase tracking-[.12em] text-[#718163]">Value gap</span>
              </div>
            </div>
            <figcaption className="mt-5 text-xs leading-5 text-[#6a746b]">
              As authority and institutional confidence grow, more of AI's capability can become productive business activity. This is a conceptual illustration, not a measured result.
            </figcaption>
          </figure>
        </div>

        <div className="grid gap-8 md:grid-cols-[.9fr_1.1fr] md:items-end md:gap-20">
          <div>
            <Eyebrow>Commercial outcomes</Eyebrow>
            <h2 id="home-outcomes-title" className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-6xl" data-testid="text-home-outcomes-heading">
              Accelerate agentic AI. Unlock greater value.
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
              <p className="font-mono text-[9px] uppercase tracking-[.15em] text-[#777]">{outcome.audience}</p>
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
            <Eyebrow>Product demonstrations / 03</Eyebrow>
            <h2 id="home-capabilities-title" className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] md:text-6xl" data-testid="text-home-capabilities-heading">
              Three questions. One accountable record.
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#626260]">
            Follow an illustrative credit-limit workflow from its approved mandate through execution and evidence.
          </p>
        </div>

        <p className="mb-6 border-l-2 border-[#718163] pl-4 text-sm leading-6 text-[#626260]">
          Northvale Bank is a fictional financial institution used for illustrative product demonstrations. These visuals are not customer deployments.
        </p>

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
                className={`text-[#383836] ${capability.imageFirst ? "md:order-1" : ""}`}
                mediaSrc={
                  capability.capture === "Gateway outcomes"
                    ? autonomousExecution
                    : capability.capture === "Behavioural Envelope"
                    ? behaviouralEnvelope
                    : capability.capture === "Evidence Ledger"
                      ? evidenceLedger
                      : undefined
                }
                mediaAlt={
                  capability.capture === "Gateway outcomes"
                    ? "Northvale Bank demonstration showing a credit limit agent sending an authorised credit limit increase through the BuildMoat gateway to a business system."
                    : capability.capture === "Behavioural Envelope"
                    ? "Northvale Bank credit-limit-agent behavioural envelope, showing permitted actions, approval requirements, restrictions, signature status and policy mapping."
                    : capability.capture === "Evidence Ledger"
                      ? "Northvale Bank Evidence Ledger interface, showing chain verification, audit export, decision filters and the ledger table."
                      : undefined
                }
                loading="lazy"
              />
            </article>
          ))}
        </div>

        <div className="mt-8 border border-[#222]/15 bg-[#e8ebe4] p-5 sm:p-7" data-testid="product-validation">
          <div className="grid gap-6 md:grid-cols-[.8fr_1.2fr] md:items-start md:gap-12">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#777]">Product validation / documented scenario</p>
              <h3 className="mt-3 text-xl font-semibold leading-tight tracking-[-.03em]">Review the authority behind each action.</h3>
            </div>
            <div>
              <p className="max-w-3xl text-sm leading-6 text-[#626260]">
                The supplied Northvale demonstration materials show a behavioural envelope, an authorised gateway workflow and an Evidence Ledger interface. They illustrate product scenarios, not independent test results or performance benchmarks.
              </p>
              <ul className="mt-5 grid gap-3 border-t border-[#222]/15 pt-4 text-sm text-[#404541] sm:grid-cols-2">
                <li className="flex gap-3"><span className="font-mono text-[9px] text-[#718163]">01</span><span>Named accountable ownership</span></li>
                <li className="flex gap-3"><span className="font-mono text-[9px] text-[#718163]">02</span><span>Approved authority and mandate version</span></li>
                <li className="flex gap-3"><span className="font-mono text-[9px] text-[#718163]">03</span><span>Gateway outcome against the mandate</span></li>
                <li className="flex gap-3"><span className="font-mono text-[9px] text-[#718163]">04</span><span>Decision record to reconstruct enforcement outcomes</span></li>
              </ul>
            </div>
          </div>
        </div>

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
          <Eyebrow>Institutional confidence / 04</Eyebrow>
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
          <article className="py-7 md:pr-10 md:py-9" data-testid="conversion-assessment">
            <p className="font-mono text-[9px] uppercase tracking-[.18em] text-white/40">01 / Assessment</p>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight">Discover your commercial opportunity.</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/55">
              Bring one AI agent or business workflow. Explore its commercial potential, authority requirements and opportunities for greater accountable autonomy.
            </p>
            <div className="mt-6">
              <ActionButton inverse primary onClick={onBookAssessment} testId="button-home-final-assessment">
                Book an AI Authority and Value Assessment
              </ActionButton>
            </div>
          </article>
          <article className="border-t border-white/15 py-7 md:border-l md:border-t-0 md:pl-10 md:py-9" data-testid="conversion-demo">
            <p className="font-mono text-[9px] uppercase tracking-[.18em] text-white/40">02 / Demonstration</p>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight">See BuildMoat in action.</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/55">
              Explore how BuildMoat defines, enforces and evidences delegated business authority.
            </p>
            <div className="mt-6">
              <ActionButton inverse onClick={onBookDemo} testId="button-home-final-demo">Book a demo</ActionButton>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
