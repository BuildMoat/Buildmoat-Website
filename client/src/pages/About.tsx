import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import { trackEvent } from "@/lib/analytics";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/contexts/DemoModalContext";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import founderImage from "@assets/Emeka.profile_1764187932394.png";

const assuranceChain = ["Authority", "Controls", "Activity", "Response", "Evidence"];

const principles = [
  {
    title: "AI should create value.",
    detail: "Technological capability must translate into productive business activity and meaningful commercial outcomes. Pilots that never reach production are stranded investment.",
  },
  {
    title: "Authority must be explicit.",
    detail: "Every consequential AI agent should operate within clearly defined, approved business authority, with a named authoriser and an accountable owner.",
  },
  {
    title: "Control enables innovation.",
    detail: "Enforceable operating boundaries give institutions the confidence to expand autonomy. Meaningful control is not a brake on adoption. It is the condition for it.",
  },
  {
    title: "Accountability remains institutional.",
    detail: "Businesses can delegate authority to AI. They cannot delegate their responsibility for how that authority is exercised.",
  },
];

export default function About() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="min-h-screen bg-[#f3f4ef] text-[#202622]">
      <SEO
        title="About BuildMoat | Authority Infrastructure for Accountable AI"
        description="BuildMoat builds authority infrastructure that helps institutions unlock the commercial potential of autonomous AI while retaining control and accountability."
        canonical="/about"
      />
      <Navigation />

      <main>
        <section className="relative overflow-hidden bg-[#202622] px-6 pb-20 pt-32 text-[#f0f2eb] md:px-10 md:pb-28 md:pt-40 lg:px-16">
          <div className="absolute inset-0 opacity-25" aria-hidden="true">
            <div className="absolute inset-y-0 right-0 w-[52%] border-l border-white/10" />
            <div className="absolute right-0 top-0 h-full w-[52%] [background-image:linear-gradient(rgba(233,237,228,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(233,237,228,.07)_1px,transparent_1px)] [background-size:72px_72px]" />
          </div>
          <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <div>
              <p className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.23em] text-[#c4e66c]/70">
                <span className="h-px w-8 bg-[#c4e66c]/60" />
                About BuildMoat
              </p>
              <h1 className="max-w-[780px] text-[clamp(2.75rem,5.4vw,5.1rem)] font-semibold leading-[.99] tracking-[-.055em]">
                We believe AI should <span className="text-[#c4e66c]">do more for business.</span>
              </h1>
              <p className="mt-8 max-w-[640px] text-lg leading-8 text-[#f0f2eb]/75 md:text-xl md:leading-9">
                Agentic AI has crossed a line. Systems that once supported decisions now take consequential business actions: issuing refunds, moving payments, resolving complaints and servicing accounts.
              </p>
              <p className="mt-5 max-w-[590px] text-sm leading-7 text-[#f0f2eb]/60 md:text-base">
                Capability alone does not create value. Institutions must have the confidence to grant these systems the authority to act, within limits they can enforce and evidence they can defend.
              </p>
              <p className="mt-5 max-w-[590px] text-sm leading-7 text-[#f0f2eb]/60 md:text-base">
                BuildMoat exists to make that possible. We are building the authority infrastructure that closes the Autonomy Value Gap, the distance between what AI agents can do and what regulated institutions can confidently allow them to do.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[480px] lg:ml-auto">
              <div className="absolute -inset-4 border border-white/10" aria-hidden="true" />
              <div className="relative border border-white/15 bg-[#263029]/95 p-5 md:p-7">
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

        <section className="bg-[#f3f4ef] px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[.2em] text-[#70736f]">Our mission</p>
              <h2 className="max-w-md text-3xl font-semibold leading-[1.08] tracking-[-.045em] md:text-5xl">
                Unlock the commercial potential of autonomous AI.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-7 text-[#555955] md:text-lg md:leading-8">
              <p>
                Enable institutions to delegate greater business authority to AI agents, accelerate production adoption and realise more value from their AI investments, while retaining control and accountability. A world where businesses can confidently delegate to AI, and remain answerable for the authority they delegate.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-[#27312a]/10 bg-[#e8ebe4] px-6 py-16 md:px-10 md:py-20 lg:px-16">
          <div className="mx-auto grid max-w-[1120px] items-start gap-8 md:grid-cols-[220px_1fr] md:gap-16">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#70736f]">Starting where accountability matters most</p>
              <p className="mt-4 text-sm font-medium text-[#303530]">Regulated financial services</p>
            </div>
            <div className="max-w-[720px] space-y-3 text-lg leading-8 text-[#4d534d]">
              <p>
                Our initial focus is regulated financial services, where commercial ambition, consumer protection, operational resilience and institutional accountability must coexist. Banks, insurers, payments firms and wealth managers are where delegated authority is hardest to grant and most valuable to get right.
              </p>
              <p className="text-sm leading-6 text-[#70736f]">
                Our longer term vision extends to other industries where AI agents are entrusted with consequential business activities.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#f3f4ef] px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="mb-10 border-t border-[#292e2a]/15 pt-6">
              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-[1.08] tracking-[-.045em] md:text-5xl">
                What we believe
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

        <section className="border-t border-[#27312a]/10 bg-[#dfe5d9] px-6 py-20 md:px-10 md:py-24 lg:px-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="mb-10 border-t border-[#292e2a]/15 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#70736f]">From our founder</p>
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
                <p className="mt-1 text-sm text-[#70736f]">Founder and CEO, BuildMoat</p>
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
                <p className="text-xl font-semibold leading-8 tracking-[-.02em] text-[#263029] md:text-2xl md:leading-9">
                  Innovation moves at the speed of institutional confidence.
                </p>
                <blockquote className="mt-7 space-y-5 border-l border-[#8a9b72] pl-6 text-base leading-7 text-[#555955] md:text-lg md:leading-8">
                  <p>
                    Throughout my career across financial services, financial market infrastructure and enterprise technology, including roles at the Bank of England, Mastercard, HSBC, Barclays, BMO Capital Markets and Accenture, I have seen how the ability to manage risk and retain accountability influences the pace at which institutions adopt new technology.
                  </p>
                  <p>
                    Agentic AI presents an extraordinary commercial opportunity. But its value will not be determined by technological capability alone. It will also depend on how confidently institutions can delegate business authority to intelligent systems.
                  </p>
                  <p>
                    I founded BuildMoat because I believe control and accountability should enable innovation, not become barriers to it.
                  </p>
                  <p>
                    Our ambition is to build the infrastructure that makes greater autonomy commercially viable, operationally enforceable and institutionally accountable.
                  </p>
                </blockquote>
                <p className="mt-7 text-sm leading-6 text-[#555955] md:text-base md:leading-7">
                  I also author The Accountability Record, an independent publication on who authorises, controls and answers for AI agents in regulated financial services. It is editorially independent of BuildMoat, and BuildMoat is excluded from its research.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#202622] px-6 py-16 text-[#f0f2eb] md:px-10 md:py-20 lg:px-16">
          <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-[680px]">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-white/45">A next step</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.04em] md:text-4xl">
                Let’s build the future of <span className="text-[#c4e66c]">accountable autonomy.</span>
              </h2>
              <p className="mt-5 max-w-[620px] text-sm leading-7 text-white/65 md:text-base">
                Bring one AI agent or business workflow, and explore what greater authority could unlock.
              </p>
              <p className="mt-7 font-mono text-[9px] uppercase tracking-[.16em] text-white/40">
                Delegate authority. Unlock value. Retain accountability.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 sm:flex-row md:flex-col md:items-stretch">
              <Link
                href="/assessment"
                onClick={() => trackEvent("authority_assessment_cta_clicked", "assessment", "about")}
                className="group inline-flex min-h-12 items-center justify-center gap-3 bg-[#c4e66c] px-5 text-sm font-semibold text-[#202622] transition-colors hover:bg-[#d4ef8c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c4e66c]"
                data-testid="link-about-assessment"
              >
                Start the AI Authority &amp; Value Assessment
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Button
                type="button"
                onClick={openDemoModal}
                className="min-h-12 rounded-none border border-white/25 bg-transparent px-5 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
                data-testid="button-about-demo"
              >
                Book a demo
                <ArrowRight aria-hidden="true" className="ml-3 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}