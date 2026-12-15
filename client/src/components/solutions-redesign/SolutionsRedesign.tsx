import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/contexts/DemoModalContext";
import "./solutions.css";

type Flow = {
  id: string;
  label: string;
  promise: string;
  summary: string;
  request: string;
  approved: string;
  result: string;
  outcome: string;
};

const flows: Flow[] = [
  {
    id: "lending",
    label: "Lending & credit",
    promise: "Scale lending operations.",
    summary: "Authorised credit activity, kept within eligibility criteria and lending limits.",
    request: "Prepare an eligible application",
    approved: "Within lending authority",
    result: "Application progressed",
    outcome: "More applications move forward without adding avoidable hand-offs.",
  },
  {
    id: "collections",
    label: "Collections",
    promise: "Make collections more responsive.",
    summary: "Approved account servicing and repayment activity, with customer treatment in view.",
    request: "Agree an eligible repayment option",
    approved: "Within servicing authority",
    result: "Repayment plan recorded",
    outcome: "Routine account journeys can move at the pace customers need.",
  },
  {
    id: "complaints",
    label: "Complaints & refunds",
    promise: "Resolve more cases.",
    summary: "Eligible complaints and refunds resolved within approved resolution authority.",
    request: "Resolve a straightforward case",
    approved: "Within resolution limit",
    result: "Refund issued and case closed",
    outcome: "More straightforward cases resolved, leaving people to focus on complexity.",
  },
  {
    id: "payments",
    label: "Payments",
    promise: "Keep business moving.",
    summary: "Eligible payment operations handled within transaction limits and operating boundaries.",
    request: "Release an eligible payment",
    approved: "Within transaction limit",
    result: "Payment instruction completed",
    outcome: "Routine financial operations keep moving inside approved limits.",
  },
  {
    id: "customer",
    label: "Customer operations",
    promise: "Deliver more responsive service.",
    summary: "Permitted customer servicing completed, with exceptions routed to employees.",
    request: "Update a customer account",
    approved: "Permitted servicing action",
    result: "Account updated",
    outcome: "Customers get a timely answer while teams keep attention for unusual needs.",
  },
  {
    id: "risk",
    label: "Risk & compliance operations",
    promise: "Increase operational capacity.",
    summary: "Eligible monitoring, investigation and evidence-gathering within approved boundaries.",
    request: "Assemble an activity review",
    approved: "Within information boundary",
    result: "Review pack prepared",
    outcome: "Teams can direct more time to judgement, challenge and material exceptions.",
  },
];

const leadership = [
  { role: "CEO", headline: "Realise greater AI value.", detail: "Turn technological investment into productive business operations." },
  { role: "COO", headline: "Expand operational capacity.", detail: "Increase opportunities for autonomous business execution." },
  { role: "Risk Leader", headline: "Enable responsible growth.", detail: "Support greater autonomy within approved risk boundaries." },
  { role: "AI Leader", headline: "Accelerate production adoption.", detail: "Move more eligible use cases beyond experimentation." },
];

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`mb-5 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[.18em] ${dark ? "text-white/50" : "text-[#6d756e]"}`}><span className={`h-px w-7 ${dark ? "bg-white/35" : "bg-[#879087]"}`} />{children}</p>;
}

function FlowDemo({ flow }: { flow: Flow }) {
  return (
    <div key={flow.id} className="sol-reveal relative overflow-hidden border border-white/15 bg-[#202622] p-5 text-[#f0f2eb] sm:p-7" aria-live="polite">
      <div className="absolute right-0 top-0 h-44 w-44 rounded-full border border-white/[.06] translate-x-1/3 -translate-y-1/3" aria-hidden="true" />
      <div className="relative flex items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[.18em] text-white/45">Illustrative business flow · example only</p>
          <h3 className="mt-2 text-xl font-medium tracking-[-.03em]">{flow.promise}</h3>
        </div>
        <span className="shrink-0 border border-[#c4e66c]/40 px-2 py-1 font-mono text-[8px] uppercase tracking-[.1em] text-[#c4e66c]">Example</span>
      </div>
      <div className="relative mt-7 grid gap-2 sm:grid-cols-[1fr_36px_1fr_36px_1fr] sm:items-center">
        <div className="min-h-[92px] border border-white/10 bg-white/[.035] p-3">
          <p className="font-mono text-[8px] uppercase tracking-[.14em] text-white/40">Business request</p>
          <p className="mt-3 text-sm leading-5">{flow.request}</p>
        </div>
        <div className="relative hidden h-px bg-white/15 sm:block" aria-hidden="true"><span className="sol-flow-line absolute inset-y-0 left-0 w-full bg-[#c4e66c]" /></div>
        <div className="min-h-[92px] border border-[#c4e66c]/35 bg-[#c4e66c]/[.07] p-3">
          <p className="font-mono text-[8px] uppercase tracking-[.14em] text-[#c4e66c]/75">Authority checked</p>
          <p className="mt-3 flex items-center gap-2 text-sm leading-5"><span className="sol-flow-pulse inline-block h-1.5 w-1.5 rounded-full bg-[#c4e66c]" />{flow.approved}</p>
        </div>
        <div className="relative hidden h-px bg-white/15 sm:block" aria-hidden="true"><span className="sol-flow-line absolute inset-y-0 left-0 w-full bg-[#c4e66c]" /></div>
        <div className="min-h-[92px] border border-white/10 bg-white/[.035] p-3">
          <p className="font-mono text-[8px] uppercase tracking-[.14em] text-white/40">Successful execution</p>
          <p className="mt-3 flex items-center gap-2 text-sm leading-5"><Check aria-hidden="true" className="h-3.5 w-3.5 text-[#c4e66c]" />{flow.result}</p>
        </div>
      </div>
      <p className="relative mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-white/65">{flow.outcome}</p>
      <p className="relative mt-4 font-mono text-[8px] uppercase tracking-[.13em] text-white/35">An illustrative scenario, not a customer deployment</p>
    </div>
  );
}

function CommercialCalculator() {
  const [cases, setCases] = useState(2400);
  const [minutes, setMinutes] = useState(18);
  const [hourly, setHourly] = useState(32);
  const [delegated, setDelegated] = useState(35);
  const monthlyValue = useMemo(() => cases * minutes / 60 * hourly * delegated / 100, [cases, minutes, hourly, delegated]);
  const annualValue = monthlyValue * 12;
  const currency = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
  const fields = [
    { label: "Eligible cases each month", value: cases, min: 100, max: 10000, step: 100, suffix: "cases", set: setCases },
    { label: "Minutes per case today", value: minutes, min: 5, max: 120, step: 1, suffix: "mins", set: setMinutes },
    { label: "Illustrative loaded cost per hour", value: hourly, min: 15, max: 120, step: 1, suffix: "£ / hr", set: setHourly },
    { label: "Share assumed eligible to delegate", value: delegated, min: 5, max: 90, step: 1, suffix: "%", set: setDelegated },
  ];
  return (
    <section aria-labelledby="calculator-title" className="bg-[#e8ebe4] px-5 py-20 sm:px-8 md:py-28 lg:px-14">
      <div className="mx-auto grid max-w-[1220px] gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-20">
        <div>
          <Eyebrow>Illustrative commercial value</Eyebrow>
          <h2 id="calculator-title" className="max-w-lg text-4xl font-semibold leading-[1.02] tracking-[-.055em] md:text-5xl">Put your own assumptions to work.</h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-[#626b63]">Change each input to explore a hypothetical workflow. This is a simple capacity-value illustration, not a forecast, saving estimate or promise.</p>
          <div className="mt-8 border-l-2 border-[#8a9b72] pl-4 text-xs leading-5 text-[#687068]">
            <p className="font-semibold text-[#333a34]">Transparent calculation</p>
            <p className="mt-1">Cases × minutes ÷ 60 × hourly cost × assumed delegation share × 12 months.</p>
            <p className="mt-2">It excludes implementation costs, exceptions, quality review, adoption, and any change in demand or outcomes.</p>
          </div>
        </div>
        <div className="grid gap-6 border-t border-[#263029]/15 pt-6 sm:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-5">
            {fields.map(({ label, value, min, max, step, suffix, set }) => (
              <label key={label} className="block">
                <span className="flex items-center justify-between gap-3 text-xs font-medium text-[#3e4740]"><span>{label}</span><span className="font-mono text-[10px] text-[#69736b]">{suffix === "% " ? `${value}%` : `${suffix === "£ / hr" ? "£" : ""}${value}${suffix === "£ / hr" ? " / hr" : suffix === "mins" ? " min" : suffix === "cases" ? " cases" : "%"}`}</span></span>
                <input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={(event) => set(Number(event.target.value))} className="mt-3 h-1.5 w-full cursor-pointer accent-[#64734d]" />
              </label>
            ))}
          </div>
          <div className="flex flex-col justify-between bg-[#202622] p-5 text-[#f0f2eb] sm:p-6">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[.18em] text-[#c4e66c]/75">Illustration only</p>
              <p className="mt-5 text-xs text-white/55">Potential annual capacity value</p>
              <p className="mt-2 text-4xl font-medium tracking-[-.055em] md:text-5xl">{currency.format(annualValue)}</p>
              <p className="mt-3 text-xs leading-5 text-white/45">Based on editable assumptions. Not a forecast or promised financial result.</p>
            </div>
            <p className="mt-7 border-t border-white/15 pt-4 font-mono text-[9px] leading-5 text-white/55">{currency.format(cases)} × {minutes} ÷ 60 × £{hourly} × {delegated}% × 12</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SolutionsRedesign() {
  const { openDemoModal } = useDemoModal();
  const [activeFlowId, setActiveFlowId] = useState(flows[0].id);
  const activeFlow = flows.find((flow) => flow.id === activeFlowId) ?? flows[0];
  const onBookAssessment = () => { window.location.href = "/contact?intent=authority-value-assessment"; };

  return (
    <div className="solutions-page min-h-[100dvh] overflow-hidden">
      <SEO
        title="Solutions | Accountable AI Autonomy for Financial Services"
        description="Explore how UK financial institutions can expand delegated AI across lending, payments, collections, customer operations and risk while retaining accountability."
        canonical="/solutions"
      />
      <Navigation />
      <main>
        <section className="relative overflow-hidden bg-[#202622] px-5 pb-16 pt-32 text-[#f0f2eb] sm:px-8 md:pb-24 md:pt-40 lg:px-14">
          <div className="pointer-events-none absolute -right-44 top-16 h-[500px] w-[500px] rounded-full border border-white/[.07] md:right-[-2%] md:top-[-5%] md:h-[700px] md:w-[700px]" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-16 top-36 h-[330px] w-[330px] rounded-full border border-white/[.07] md:right-[8%] md:top-[12%] md:h-[470px] md:w-[470px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1320px]">
            <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
              <div className="sol-reveal">
                <Eyebrow dark>BuildMoat solutions / financial services</Eyebrow>
                <h1 className="max-w-[690px] text-[clamp(3.2rem,6vw,6.3rem)] font-semibold leading-[.91] tracking-[-.065em]">Make autonomous AI your <span className="sol-serif font-normal italic text-[#c4e66c]">competitive advantage.</span></h1>
                <p className="mt-7 max-w-xl text-base leading-7 text-white/70 md:text-lg">Expand what your business can confidently delegate to AI, while retaining institutional accountability.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button type="button" onClick={openDemoModal} className="group min-h-12 rounded-none bg-[#c4e66c] px-5 text-sm font-semibold text-[#202622] hover:bg-[#d4ef8c]">Book a demo <ArrowUpRight aria-hidden="true" className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Button>
                  <a href="/contact?intent=authority-value-assessment" className="group inline-flex min-h-12 items-center justify-center border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/[.08]">Book an AI Authority and Value Assessment <ArrowUpRight aria-hidden="true" className="ml-3 h-4 w-4" /></a>
                </div>
                <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-5 font-mono text-[8px] uppercase tracking-[.14em] text-white/45">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c4e66c]" /> More productive autonomy. Institutional accountability.
                </div>
              </div>
              <div className="relative z-10">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="font-mono text-[8px] uppercase tracking-[.17em] text-white/45">Explore a business activity</p>
                  <p className="font-mono text-[8px] uppercase tracking-[.13em] text-[#c4e66c]/70">Illustrative only</p>
                </div>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {flows.map((flow) => (
                    <button key={flow.id} type="button" onClick={() => setActiveFlowId(flow.id)} aria-pressed={activeFlowId === flow.id} className={`min-h-10 border px-3 py-2 text-left text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4e66c] ${activeFlowId === flow.id ? "border-[#c4e66c]/50 bg-[#c4e66c]/10 text-[#e4f4c1]" : "border-white/10 bg-white/[.025] text-white/55 hover:bg-white/[.07] hover:text-white/85"}`}>
                      {flow.label}
                    </button>
                  ))}
                </div>
                <div className="mt-2"><FlowDemo flow={activeFlow} /></div>
              </div>
            </div>
            <div className="mt-14 grid gap-0 border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {leadership.map((item, index) => (
                <article key={item.role} className={`py-5 sm:pr-5 ${index > 0 ? "border-t border-white/15 sm:border-l sm:border-t-0 sm:pl-5" : ""}`}>
                  <p className="font-mono text-[8px] uppercase tracking-[.16em] text-white/40">{item.role}</p>
                  <h2 className="mt-3 text-sm font-medium">{item.headline}</h2>
                  <p className="mt-2 max-w-[250px] text-xs leading-5 text-white/55">{item.detail}</p>
                </article>
              ))}
            </div>
            <a href="#business-possibilities" className="mt-7 inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[.16em] text-white/40 hover:text-white/75">See where autonomy can work <ArrowDown aria-hidden="true" className="h-3 w-3" /></a>
          </div>
        </section>

        <section id="business-possibilities" aria-labelledby="business-title" className="px-5 py-20 sm:px-8 md:py-28 lg:px-14">
          <div className="mx-auto max-w-[1320px]">
            <div className="grid items-end gap-7 md:grid-cols-[1fr_.7fr] md:gap-16">
              <div><Eyebrow>Business possibilities / 01</Eyebrow><h2 id="business-title" className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] md:text-6xl">More of the work can move forward.</h2></div>
              <p className="max-w-lg text-sm leading-6 text-[#667068]">From customer journeys to financial operations, make room for AI to take on eligible work within approved authority.</p>
            </div>
            <div className="mt-10 grid gap-x-10 border-t border-[#28312b]/15 sm:grid-cols-2 lg:grid-cols-3">
              {flows.map((flow, index) => (
                <button key={flow.id} type="button" onClick={() => { setActiveFlowId(flow.id); window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }} className="group border-b border-[#28312b]/15 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#64734d] focus-visible:ring-inset">
                  <span className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[.14em] text-[#818a81]"><span>0{index + 1} / {flow.label}</span><ChevronRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                  <span className="mt-5 block text-xl font-semibold tracking-[-.03em]">{flow.promise}</span>
                  <span className="mt-2 block max-w-sm text-sm leading-6 text-[#687169]">{flow.summary}</span>
                  <span className="mt-4 inline-block border-b border-[#8c9b7b] pb-1 text-[11px] font-medium text-[#505d50]">View illustrative flow</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="gap-title" className="bg-[#dfe5d9] px-5 py-20 sm:px-8 md:py-28 lg:px-14">
          <div className="mx-auto grid max-w-[1220px] items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
            <div>
              <Eyebrow>The Autonomy Value Gap / 02</Eyebrow>
              <h2 id="gap-title" className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] md:text-5xl">Capability is not the same as value.</h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-[#626c63]">AI may be capable of more than an institution is ready to delegate. BuildMoat helps expand the scope of productive autonomy, without handing over accountability.</p>
            </div>
            <div className="border border-[#263029]/15 bg-[#f3f4ef] p-5 sm:p-8">
              <div className="mb-7 flex items-center justify-between font-mono text-[8px] uppercase tracking-[.13em] text-[#667067]"><span>Illustrative concept</span><span>Business value unlocked by autonomy</span></div>
              <div className="relative">
                <div className="grid grid-cols-[1fr_1fr] gap-3">
                  <div className="flex h-36 flex-col justify-between border border-[#27312a]/15 bg-white/50 p-4 sm:h-44">
                    <span className="font-mono text-[8px] uppercase tracking-[.13em] text-[#7b857b]">AI capability</span>
                    <span className="text-lg font-semibold tracking-[-.03em] sm:text-2xl">Can do</span>
                  </div>
                  <div className="flex h-24 flex-col justify-between self-end border border-[#718163]/35 bg-[#d9e4ca] p-4 sm:h-32">
                    <span className="font-mono text-[8px] uppercase tracking-[.13em] text-[#5e6e57]">Institutional confidence</span>
                    <span className="text-lg font-semibold tracking-[-.03em] sm:text-2xl">Can delegate</span>
                  </div>
                </div>
                <div aria-hidden="true" className="absolute bottom-[6.3rem] left-[40%] right-[40%] border-t border-dashed border-[#718163] sm:bottom-[7.7rem]"><span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#f3f4ef] px-2 font-mono text-[7px] uppercase tracking-[.12em] text-[#718163]">Value gap</span></div>
              </div>
              <p className="mt-5 text-xs leading-5 text-[#6a746b]">As confidence and authority grow, more of AI's capability can become productive business activity.</p>
            </div>
          </div>
        </section>

        <CommercialCalculator />

        <section aria-labelledby="shared-title" className="px-5 py-20 sm:px-8 md:py-28 lg:px-14">
          <div className="mx-auto max-w-[1320px]">
            <div className="max-w-2xl"><Eyebrow>One ambition / shared across your business</Eyebrow><h2 id="shared-title" className="text-4xl font-semibold leading-[1.02] tracking-[-.055em] md:text-6xl">More possibility. Clear ownership.</h2></div>
            <div className="mt-10 grid border-t border-[#28312b]/15 sm:grid-cols-2 lg:grid-cols-4">
              {leadership.map((item, index) => (
                <article key={item.role} className={`py-6 pr-5 ${index > 0 ? "border-t border-[#28312b]/15 sm:border-l sm:pl-5 sm:border-t-0" : ""}`}>
                  <p className="font-mono text-[8px] uppercase tracking-[.15em] text-[#808981]">{item.role}</p>
                  <h3 className="mt-4 text-xl font-semibold leading-tight tracking-[-.035em]">{item.headline}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-[#69726a]">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#202622] px-5 py-16 text-[#f0f2eb] sm:px-8 md:py-24 lg:px-14">
          <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><Eyebrow dark>Your next conversation</Eyebrow><h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] md:text-6xl">Bring one workflow. Find the room to do more.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-white/60">Explore the commercial potential, opportunities for delegation and requirements for accountable execution.</p></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button type="button" onClick={openDemoModal} className="group min-h-12 rounded-none bg-[#c4e66c] px-5 text-sm font-semibold text-[#202622] hover:bg-[#d4ef8c]">Book a demo <ArrowRight aria-hidden="true" className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" /></Button>
              <a href="/contact?intent=authority-value-assessment" className="group inline-flex min-h-12 items-center justify-center border border-white/25 px-5 text-center text-sm font-semibold text-white transition-colors hover:bg-white/[.08]">Book an AI Authority and Value Assessment <ArrowUpRight aria-hidden="true" className="ml-3 h-4 w-4" /></a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
