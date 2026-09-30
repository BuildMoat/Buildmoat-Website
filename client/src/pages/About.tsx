import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/contexts/DemoModalContext";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import founderImage from "@assets/Emeka.profile_1764187932394.png";

const assuranceChain = ["Authority", "Controls", "Activity", "Response", "Evidence"];

const principles = [
  {
    title: "Authority is explicit.",
    detail: "Every material agent needs a defined mandate, scope and accountable owner.",
  },
  {
    title: "Policy connects to operational controls.",
    detail: "Requirements must reach the identity, access and workflow controls used in practice.",
  },
  {
    title: "Resilience is tested.",
    detail: "Pause, recovery and manual fallback procedures should be exercised before they are needed.",
  },
  {
    title: "Evidence is captured in operation.",
    detail: "Keep a record of what was authorised, what happened and how exceptions were handled.",
  },
  {
    title: "Control enables responsible innovation.",
    detail: "Clear boundaries make room to deploy useful AI where the consequences matter.",
  },
];

export default function About() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#171918]">
      <SEO
        title="About BuildMoat | Make Agentic AI Deployable with Control"
        description="BuildMoat helps regulated organisations define agent authority, connect it to working controls, prepare for disruption and evidence oversight."
        canonical="/about"
      />
      <Navigation />

      <main>
        <section className="relative overflow-hidden bg-[#171918] px-6 pb-20 pt-32 text-[#f3f3ef] md:px-10 md:pb-28 md:pt-40 lg:px-16">
          <div className="absolute inset-0 opacity-25" aria-hidden="true">
            <div className="absolute inset-y-0 right-0 w-[52%] border-l border-white/10" />
            <div className="absolute right-0 top-0 h-full w-[52%] [background-image:linear-gradient(rgba(233,237,228,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(233,237,228,.07)_1px,transparent_1px)] [background-size:72px_72px]" />
          </div>
          <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <div>
              <p className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.23em] text-[#c5c9c2]/70">
                <span className="h-px w-8 bg-[#c5c9c2]/60" />
                About BuildMoat
              </p>
              <h1 className="max-w-[780px] text-[clamp(2.75rem,5.4vw,5.1rem)] font-semibold leading-[.99] tracking-[-.055em]">
                Make agentic AI deployable with control.
              </h1>
              <p className="mt-8 max-w-[640px] text-lg leading-8 text-[#e5e6e1]/75 md:text-xl md:leading-9">
                We help regulated organisations define agent authority, connect it to working controls, prepare for disruption and evidence oversight.
              </p>
              <p className="mt-5 max-w-[590px] text-sm leading-7 text-[#e5e6e1]/55 md:text-base">
                Firms can delegate tasks to agents. They cannot delegate accountability.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/Platform"
                  className="group inline-flex min-h-14 items-center justify-center gap-4 bg-[#efefea] px-6 text-sm font-semibold text-[#171918] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6d8d0]"
                >
                  Explore the platform
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Button
                  type="button"
                  onClick={openDemoModal}
                  className="min-h-14 rounded-none border border-white/25 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  Book an executive briefing
                </Button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[480px] lg:ml-auto">
              <div className="absolute -inset-4 border border-white/10" aria-hidden="true" />
              <div className="relative border border-white/15 bg-[#202220]/95 p-5 md:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <p className="font-mono text-[9px] uppercase tracking-[.2em] text-white/45">The control chain</p>
                  <span className="font-mono text-[9px] uppercase tracking-[.12em] text-white/35">BuildMoat</span>
                </div>
                <div className="my-5 grid grid-cols-2 gap-2">
                  <div className="min-h-[82px] border border-white/10 bg-white/[.025] p-3">
                    <p className="font-mono text-[9px] uppercase tracking-[.14em] text-white/40">Agent activity</p>
                    <p className="mt-2 text-xs leading-5 text-white/75">Agents · tools · workflows</p>
                  </div>
                  <div className="min-h-[82px] border border-white/10 bg-white/[.025] p-3">
                    <p className="font-mono text-[9px] uppercase tracking-[.14em] text-white/40">Working controls</p>
                    <p className="mt-2 text-xs leading-5 text-white/75">Identity · access · approvals</p>
                  </div>
                </div>
                <div className="mb-5 flex items-center gap-3" aria-hidden="true">
                  <span className="h-px flex-1 bg-white/15" />
                  <span className="font-mono text-[8px] uppercase tracking-[.16em] text-white/40">Accountable oversight</span>
                  <span className="h-px flex-1 bg-white/15" />
                </div>
                <div className="divide-y divide-white/10 border border-white/10">
                  {assuranceChain.map((step, index) => (
                    <div key={step} className="flex items-center gap-4 px-4 py-3">
                      <span className="font-mono text-[9px] text-white/35">0{index + 1}</span>
                      <span className="text-sm text-white/80">{step}</span>
                      {index < assuranceChain.length - 1 && (
                        <ArrowRight aria-hidden="true" className="ml-auto h-3.5 w-3.5 text-white/35" />
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[10px] leading-5 text-white/40">
                  From delegated authority to evidence of oversight.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#70736f]">Our point of view</p>
              <h2 className="max-w-md text-3xl font-semibold leading-[1.08] tracking-[-.045em] md:text-5xl">
                Govern authority, not just models.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-7 text-[#555955] md:text-lg md:leading-8">
              <p>
                Model evaluation remains important. But an agent that can use tools and take action also needs explicit boundaries for what it can access and do.
              </p>
              <p>
                Those boundaries must connect to technical controls at runtime, with evidence of how the controls worked as the system operated.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-[#292e2a]/10 bg-[#eceee9] px-6 py-16 md:px-10 md:py-20 lg:px-16">
          <div className="mx-auto grid max-w-[1120px] items-start gap-8 md:grid-cols-[220px_1fr] md:gap-16">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#70736f]">Our starting market</p>
              <p className="mt-4 text-sm font-medium text-[#303530]">UK-regulated financial services</p>
            </div>
            <div className="max-w-[720px] space-y-3 text-lg leading-8 text-[#4d534d]">
              <p>
                High-consequence workflows demand clear control, with accountability resting on named people—not the system.
              </p>
              <p className="text-sm leading-6 text-[#70736f]">
                Over time, the same need may apply in other high-consequence sectors.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="mb-10 border-t border-[#292e2a]/15 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#70736f]">What we believe</p>
              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-[1.08] tracking-[-.045em] md:text-5xl">
                Principles for AI that acts.
              </h2>
            </div>
            <div className="border-t border-[#292e2a]/15">
              {principles.map((principle, index) => (
                <div
                  key={principle.title}
                  className="grid gap-2 border-b border-[#292e2a]/15 py-6 md:grid-cols-[72px_.85fr_1.15fr] md:items-start md:gap-8 md:py-7"
                >
                  <span className="font-mono text-[10px] tracking-[.12em] text-[#858a82]">0{index + 1}</span>
                  <h3 className="text-lg font-semibold tracking-[-.02em] text-[#252925]">{principle.title}</h3>
                  <p className="max-w-[540px] text-sm leading-6 text-[#626761] md:text-base md:leading-7">{principle.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#292e2a]/10 bg-[#eceee9] px-6 py-20 md:px-10 md:py-24 lg:px-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="mb-10 border-t border-[#292e2a]/15 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#70736f]">From the founder</p>
            </div>
            <div className="grid gap-10 md:grid-cols-[250px_1fr] md:gap-16">
              <div>
                <img
                  src={founderImage}
                  alt="Emeka Ogbonnaya, Founder and CEO of BuildMoat"
                  className="aspect-[4/5] w-full max-w-[250px] object-cover object-center grayscale"
                  data-testid="image-founder"
                />
                <p className="mt-5 font-semibold">Emeka Ogbonnaya</p>
                <p className="mt-1 text-sm text-[#70736f]">Founder &amp; CEO, BuildMoat</p>
                <a
                  href="https://www.linkedin.com/in/emeka-ogbonnaya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#303530] underline decoration-[#91968e] underline-offset-4 hover:decoration-[#303530] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#777e74]"
                  data-testid="link-founder-linkedin"
                >
                  Connect on LinkedIn
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
              <div className="max-w-[760px]">
                <p className="text-xl font-medium leading-8 tracking-[-.02em] text-[#292e2a] md:text-2xl md:leading-9">
                  “AI changes the speed of work. It does not change who is accountable.”
                </p>
                <blockquote className="mt-7 space-y-5 border-l border-[#91968e] pl-6 text-base leading-7 text-[#555955] md:text-lg md:leading-8">
                  <p>
                    I have spent my career in heavily regulated financial-services environments, where accountability matters long before a regulator arrives. I saw responsibility fragment as systems changed, while the evidence needed to explain a decision sat in disconnected places.
                  </p>
                  <p>
                    Agentic AI accelerates that problem. I founded BuildMoat to help organisations set clear authority before deployment, evidence safeguards in operation and maintain a defensible record of oversight.
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#171918] px-6 py-16 text-[#f3f3ef] md:px-10 md:py-20 lg:px-16">
          <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-[680px]">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-white/45">A considered next step</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.04em] md:text-4xl">
                Discuss what accountable agent operations could look like for your organisation.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4 sm:flex-row md:flex-col md:items-stretch">
              <Button
                type="button"
                onClick={openDemoModal}
                className="min-h-12 rounded-none bg-[#efefea] px-5 text-sm font-semibold text-[#171918] hover:bg-white"
                data-testid="button-about-cta"
              >
                Book an executive briefing
                <ArrowRight aria-hidden="true" className="ml-3 h-4 w-4" />
              </Button>
              <Link
                href="/Platform"
                className="group inline-flex min-h-10 items-center gap-2 text-sm text-white/65 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore the platform
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}