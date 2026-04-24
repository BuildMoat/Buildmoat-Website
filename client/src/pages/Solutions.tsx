import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/pexels-divinetechygirl-1181264_1768697629858.jpg";

const solutions = [
  {
    num: "Solution 01",
    title: "SM&CR compliance",
    tagline: "When the regulator asks who was accountable, you need an answer that holds up.",
    paras: [
      "Most firms maintain their SM&CR Responsibility Maps in spreadsheets updated once a quarter. Attestation cycles are manual. Evidence is scattered across email chains, shared drives, and board packs that nobody can locate under pressure.",
      "BuildMoat's Accountability Engine maps every regulatory obligation to a named Senior Manager or Certified Person in a single, structured, auditable system. When something changes, the map updates. When evidence is needed, it's already there.",
      "The platform generates Attribution Certificates, Quarterly Oversight Packs, and Emergent Event Protocols. Each one is version-controlled and signed off by the accountable person.",
    ],
    replaces: [
      { label: "Manual Responsibility Maps", value: "Spreadsheets that go stale between quarterly updates. Nobody trusts them when the FCA calls." },
      { label: "Attestation email chains", value: "Annual sign-off cycles that prove the process happened but not that accountability was exercised." },
      { label: "Scattered evidence folders", value: "Board minutes in one place, policy sign-offs in another, breach logs in a third. None connected to the person accountable." },
    ],
    module: "SM&CR Accountability Engine (Module 02)",
  },
  {
    num: "Solution 02",
    title: "Consumer Duty evidence",
    tagline: "You can't prove outcomes were considered if you never recorded them.",
    paras: [
      "Consumer Duty requires firms to demonstrate they are delivering good outcomes for retail customers. The challenge is not understanding the requirement. It is producing the evidence trail that proves your firm acted on it.",
      "BuildMoat connects Consumer Duty obligations to your existing accountability structure. The Evidence Management Agent tracks product governance decisions, vulnerability assessments, and outcome monitoring against named owners. When the board report is due, the Submissions Co-pilot assembles the evidence into a structured first draft.",
      "Instead of three compliance analysts spending six weeks compiling a Consumer Duty board pack, the platform produces a first draft in hours. The human reviews, refines, and presents.",
    ],
    replaces: [
      { label: "Manual board pack assembly", value: "Weeks of analyst time gathering evidence from disparate sources into a single narrative." },
      { label: "Disconnected outcome monitoring", value: "Data sitting in MI dashboards that nobody links to the governance framework." },
      { label: "Big Four engagement fees", value: "£100k to £250k per Consumer Duty engagement for what is fundamentally an evidence assembly task." },
    ],
    module: "SM&CR Accountability Engine (Module 02) + Supervisory Submissions Co-pilot (Module 03)",
  },
  {
    num: "Solution 03",
    title: "Regulatory change management",
    tagline: "By the time a consultant tells you about a regulatory change, you're already behind.",
    paras: [
      "UK financial regulators publish policy statements, consultation papers, and Dear CEO letters across multiple channels. Most compliance teams rely on industry newsletters, Big Four alerts, or manual horizon scanning to stay current. The result is a lag between publication and awareness that creates genuine regulatory risk.",
      "BuildMoat's Regulatory Intelligence module monitors continuously across UK regulators. The Watch Agent detects a change, diffs it against existing policy, scores its materiality for your firm specifically, and routes an alert to the accountable Senior Manager. Not a generic update. A firm-specific assessment with ownership already assigned.",
      "This turns regulatory change from something your team reacts to into something the platform manages proactively.",
    ],
    replaces: [
      { label: "Horizon scanning spreadsheets", value: "Quarterly reviews of changes that happened months ago. Always lagging, never comprehensive." },
      { label: "Consultant alerts", value: "Generic industry updates that don't tell you which obligations are affected or who in your firm owns them." },
      { label: "Manual impact assessments", value: "Senior compliance staff spending hours working out whether a change is material before they've even started acting on it." },
    ],
    module: "Regulatory Intelligence (Module 01)",
  },
  {
    num: "Solution 04",
    title: "AI governance for financial services",
    tagline: "Your firm is already using AI. The question is whether anyone is accountable for it.",
    paras: [
      "As AI tools and agentic workflows enter financial services operations, the accountability gap widens. Model risk management frameworks designed for traditional quantitative models do not cover large language models, autonomous agents, or embedded AI decision-making. The FCA has not issued prescriptive AI rules, but SM&CR already requires that every material business decision has a named Senior Manager behind it. AI decisions are not exempt.",
      "BuildMoat extends SM&CR accountability to AI-specific risks. The Attribution Certificate names the Senior Manager accountable for each AI agent before it goes live. The Quarterly Oversight Pack structures ongoing review. The Emergent Event Protocol defines what happens when an agent behaves outside approved parameters.",
      "This is not a generic AI governance framework. It is accountability infrastructure built on the regulatory regime your firm is already subject to.",
    ],
    replaces: [
      { label: "Generic AI ethics policies", value: "Well-intentioned documents that nobody reads and that have no regulatory weight under SM&CR." },
      { label: "Missing AI risk ownership", value: "AI tools deployed without a named person accountable for their outputs. A regulatory gap hiding in plain sight." },
      { label: "Model risk frameworks that don't fit", value: "SS1/23 was written for traditional models. LLMs and agents need a different accountability structure." },
    ],
    module: "All three modules. AI governance is not a separate product. It is the platform applied to AI-specific obligations.",
  },
];

const personas = [
  {
    role: "Head of Compliance",
    pain: "You are managing SM&CR obligations across dozens of Senior Managers with spreadsheets, email attestations, and quarterly reviews that are always out of date. You need a system that keeps the Responsibility Map current and the evidence trail clean without adding headcount.",
    outcome: "BuildMoat replaces your manual compliance infrastructure with a single platform where obligations, evidence, and accountability are connected and auditable.",
  },
  {
    role: "Senior Manager (SMF)",
    pain: "Your name is on the Responsibility Map. If something goes wrong in your area, the FCA will ask what reasonable steps you took. Right now you rely on quarterly packs that tell you what happened weeks ago. You need visibility into your obligations in real time, not retrospect.",
    outcome: "BuildMoat gives you a structured record of the reasonable steps you are taking, documented as you take them. The Attribution Certificate and Oversight Pack are your evidence, not your admin burden.",
  },
  {
    role: "Chief Risk Officer / Risk Lead",
    pain: "AI tools are entering your firm's operations. You need to extend existing risk frameworks to cover model outputs, agent decisions, and automated workflows without building an entirely new governance structure from scratch.",
    outcome: "BuildMoat extends SM&CR accountability to AI-specific risks using the regulatory framework your firm already operates under. No new regime. Just the existing one applied properly.",
  },
];

export default function Solutions() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[480px] flex items-center justify-center text-center overflow-hidden">
        <img
          src={heroImage}
          alt="Solutions"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 pt-32 pb-20">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/60 mb-5">
            Solutions
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
            Your problem. Our platform.
          </h1>
          <p className="text-lg text-white/75 leading-relaxed max-w-xl mx-auto">
            BuildMoat solves four compliance challenges that cost UK financial services firms time, money, and regulatory exposure. Each is addressed by a specific part of the platform.
          </p>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto divide-y divide-border">
          {solutions.map((sol) => (
            <div key={sol.num} className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 py-16 first:pt-0 last:pb-0">
              {/* Left: content */}
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-muted-foreground mb-3">{sol.num}</p>
                <h3 className="text-2xl md:text-3xl font-bold mb-3 leading-snug">{sol.title}</h3>
                <p className="text-base text-muted-foreground italic mb-5 leading-relaxed">{sol.tagline}</p>
                {sol.paras.map((p, i) => (
                  <p key={i} className="text-sm text-muted-foreground leading-relaxed mb-3 last:mb-0">{p}</p>
                ))}
              </div>

              {/* Right: aside */}
              <div className="bg-muted/40 border border-border rounded-md p-7">
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-foreground mb-5">What this replaces</p>
                <div className="space-y-5">
                  {sol.replaces.map((r) => (
                    <div key={r.label}>
                      <p className="text-sm font-semibold mb-1">{r.label}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{r.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-border">
                  <p className="text-xs font-semibold text-foreground mb-1">Platform module</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{sol.module}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 px-6 bg-muted/40">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-3">Who it's for</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Built for the people who carry the risk</h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-12">
            BuildMoat is designed for three roles inside UK regulated financial services firms. Each uses the platform differently. Each has a different reason to care.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personas.map((persona) => (
              <div key={persona.role} className="bg-background border border-border rounded-md p-7 flex flex-col gap-4">
                <h4 className="text-base font-semibold">{persona.role}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{persona.pain}</p>
                <p className="text-sm font-medium leading-relaxed">{persona.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Start with a 30-minute accountability review</h2>
          <p className="text-base text-muted-foreground leading-relaxed mb-8">
            We assess your current SM&CR obligations, identify the gaps, and show you exactly where the platform fits. No pitch. Just diagnosis.
          </p>
          <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="rounded-full px-8">
              Book Accountability Review <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
