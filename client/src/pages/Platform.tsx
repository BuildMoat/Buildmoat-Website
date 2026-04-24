import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/pexels-tima-miroshnichenko-6914042_1768697629858.jpg";

const steps = [
  {
    num: "01",
    title: "Detect",
    body: "Regulatory Intelligence monitors every relevant UK regulator continuously. When something changes, the platform captures it, diffs the policy, and scores materiality for your firm specifically.",
  },
  {
    num: "02",
    title: "Map",
    body: "The Accountability Engine takes each obligation and connects it to a named Senior Manager or Certified Person. No orphaned requirements. No ambiguous ownership. Every obligation has a face.",
  },
  {
    num: "03",
    title: "Evidence",
    body: "The Submissions Co-pilot assembles the evidence trail into board-ready packs and regulatory filings. What used to take weeks of manual assembly becomes a first draft generated in hours.",
  },
];

const modules = [
  {
    tag: "Module 01 - Input",
    tagStyle: "bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-200",
    title: "Regulatory Intelligence",
    sub: "Powered by the Watch Agent",
    paras: [
      "Continuous monitoring across UK financial regulators. The Watch Agent scans for regulatory publications, consultations, policy statements, and enforcement actions. When it detects a change, it diffs the policy against your firm's existing obligation map, scores the materiality, and routes an alert to the accountable Senior Manager.",
      "This transforms your compliance function from reactive to proactive. Instead of discovering a regulatory change weeks after publication when a consultant flags it, your team knows within hours and already has a materiality assessment attached.",
    ],
    replaces: "Manual horizon scanning, consultant alerts, industry newsletter triage",
    activation: "Months 4 to 12 of engagement, after the obligation map is established",
  },
  {
    tag: "Module 02 - Core",
    tagStyle: "bg-foreground text-background",
    title: "SM&CR Accountability Engine",
    sub: "Powered by the Obligation Mapping Agent and Evidence Management Agent",
    paras: [
      "The centre of the platform. Every regulatory requirement is connected to a named Senior Manager or Certified Person in your firm's Responsibility Map. The Obligation Mapping Agent structures each requirement against the FCA's prescribed responsibilities. The Evidence Management Agent tracks attestation, maintains audit trails, and flags gaps before they become findings.",
      "The platform generates three core documents that form your accountability infrastructure: the Attribution Certificate, the Quarterly AI Oversight Pack, and the Emergent Event Protocol. Each is version-controlled, signed off by the accountable Senior Manager, and stored in a single auditable record.",
    ],
    replaces: "Spreadsheet-based Responsibility Maps, manual attestation cycles, scattered evidence folders",
    activation: "Day one. This is where every engagement starts.",
  },
  {
    tag: "Module 03 - Output",
    tagStyle: "bg-muted text-foreground",
    title: "Supervisory Submissions Co-pilot",
    sub: "Powered by the Policy Drafting Agent and Submissions Agent",
    paras: [
      "When a supervisory deadline approaches, the platform ingests accumulated data from Modules 01 and 02 and produces a first-draft submission. ICAAP narratives. Consumer Duty board reports. S166 evidence packs. The Policy Drafting Agent maintains your internal policies and routes changes for sign-off. The Submissions Agent assembles the final pack. A human reviews and submits.",
      "This is where the platform pays for itself most visibly. A single ICAAP or Consumer Duty engagement with a Big Four firm costs between £100k and £250k. The Co-pilot produces a comparable first draft at a fraction of the cost and timeline.",
    ],
    replaces: "Big Four compliance engagements, weeks of manual report assembly, policy management overhead",
    activation: "Months 6 to 18, once sufficient evidence trail exists in the platform",
  },
];

const agents = [
  { num: "01", name: "Watch", desc: "Monitors regulators 24/7. Detects change, diffs policy, scores materiality.", live: false },
  { num: "02", name: "Obligation Mapping", desc: "Maps every requirement to a named Senior Manager's prescribed responsibilities.", live: true },
  { num: "03", name: "Evidence Management", desc: "Tracks attestation, maintains audit trails, flags gaps before they become findings.", live: true },
  { num: "04", name: "Policy Drafting", desc: "Maintains policies, routes changes for sign-off, keeps version history.", live: true },
  { num: "05", name: "Submissions", desc: "Assembles first-draft regulatory filings from accumulated platform data.", live: false },
];

const outputs = [
  {
    title: "Attribution Certificate",
    body: "Pre-deployment accountability document. Names the Senior Manager accountable for each AI agent's outputs. Confirms reasonable steps. Signed and stored before any agent goes live.",
  },
  {
    title: "Quarterly AI Oversight Pack",
    body: "Structured 45-minute review pack covering agent performance, exception dashboard, escalation log, and recommended actions. Agenda issued five business days in advance.",
  },
  {
    title: "Emergent Event Protocol",
    body: "Triggered when agent behaviour falls outside approved parameters. Documents the event, escalation path, containment steps, and regulatory notification requirements.",
  },
];

const principles = [
  {
    title: "Human-in-the-loop by design",
    body: "Every agent output has a named human approval gate. The agent does the work. The Senior Manager exercises judgment. The platform records both. This is the only architecture that satisfies SM&CR's personal accountability requirement.",
  },
  {
    title: "The data moat agents run on",
    body: "Agents are only as good as the data foundation they operate on. BuildMoat builds the obligation map, evidence trail, and regulatory knowledge graph first. Then agents run on top of it. Every client interaction makes the agents more accurate. No competitor can replicate this from a standing start.",
  },
];

export default function Platform() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[520px] flex items-center justify-center text-center overflow-hidden">
        <img
          src={heroImage}
          alt="Platform"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 pt-32 pb-20">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/60 mb-5">
            Accountability Intelligence Platform
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
            One platform. Three modules. Five agents.
          </h1>
          <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-xl mx-auto">
            BuildMoat replaces manual compliance workflows with structured, auditable accountability, powered by AI agents that do the work while Senior Managers retain the judgment.
          </p>
          <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="bg-white/10 border-white/30 text-white backdrop-blur-sm px-7 py-3 text-sm font-semibold rounded-full">
              Book Accountability Review <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-3">How it works</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Regulatory change in. Accountability out.</h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-12">
            The platform operates as a single system activated in sequence. Each module builds on the data foundation of the one before it.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                <p className="text-xs font-semibold tracking-[0.08em] text-muted-foreground mb-3">{step.num}</p>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-3 right-0 w-px h-full bg-border translate-x-4" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Modules */}
      <section className="py-20 px-6 bg-foreground">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/50 mb-3">Platform architecture</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Three modules. Sequentially activated.</h2>
          <p className="text-base text-white/60 leading-relaxed max-w-xl mb-12">
            The platform is built as one system, not three products. Modules are activated in sequence as client trust deepens and the agent data foundation matures.
          </p>
          <div className="space-y-6">
            {modules.map((mod) => (
              <div key={mod.title} className="bg-white/5 border border-white/10 rounded-md p-8">
                <span className={`inline-block text-xs font-semibold tracking-[0.08em] uppercase px-3 py-1 rounded-full mb-5 ${mod.tagStyle}`}>
                  {mod.tag}
                </span>
                <h3 className="text-2xl font-bold text-white mb-1">{mod.title}</h3>
                <p className="text-sm font-medium text-white/50 mb-5">{mod.sub}</p>
                {mod.paras.map((p, i) => (
                  <p key={i} className="text-sm text-white/65 leading-relaxed mb-3 last:mb-0">{p}</p>
                ))}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7 pt-6 border-t border-white/10">
                  <div>
                    <p className="text-xs font-semibold text-white mb-1">What it replaces</p>
                    <p className="text-sm text-white/55 leading-relaxed">{mod.replaces}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white mb-1">Activation</p>
                    <p className="text-sm text-white/55 leading-relaxed">{mod.activation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five Agents */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-3">Agent architecture</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Five specialised AI agents</h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-12">
            Each agent has a defined scope, a human approval gate, and a clear replacement target. The agent does the work. The Senior Manager exercises judgment. The platform records both.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {agents.map((agent) => (
              <div key={agent.num} className="border border-border rounded-md p-5 text-center">
                <p className="text-xs font-semibold text-muted-foreground tracking-[0.06em] mb-2">{agent.num}</p>
                <p className="text-base font-semibold mb-2">{agent.name}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{agent.desc}</p>
                <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                  agent.live
                    ? "bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-300"
                    : "bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300"
                }`}>
                  {agent.live ? "Live" : "Roadmap"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Outputs */}
      <section className="py-20 px-6 bg-muted/40">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-3">Platform outputs</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What the platform produces</h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-12">
            Every output is version-controlled, signed off by the accountable Senior Manager, and stored in a single auditable record.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {outputs.map((out) => (
              <div key={out.title} className="bg-background border border-border rounded-md p-7">
                <h4 className="text-base font-semibold mb-3">{out.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{out.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="py-20 px-6 bg-foreground">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/50 mb-3">Design principles</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Built for regulated environments</h2>
          <p className="text-base text-white/60 leading-relaxed max-w-xl mb-12">
            Under SM&CR, a Senior Manager cannot delegate personal accountability to software. That constraint is not a limitation. It is the design principle that makes BuildMoat defensible with the FCA.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((p) => (
              <div key={p.title} className="bg-white/5 border border-white/10 rounded-md p-7">
                <h4 className="text-base font-semibold text-white mb-3">{p.title}</h4>
                <p className="text-sm text-white/60 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center bg-background">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Start with a 30-minute accountability review</h2>
          <p className="text-base text-muted-foreground leading-relaxed mb-8">
            We assess your current SM&CR obligations, identify gaps, and show you exactly where the platform fits. No pitch. Just diagnosis.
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
