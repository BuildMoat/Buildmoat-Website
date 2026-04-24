import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/pexels-divinetechygirl-1181264_1768697629858.jpg";

const solutions = [
  {
    num: "Solution 01",
    title: "SM&CR compliance",
    tagline: "When the FCA asks who is accountable, you need a clear answer.",
    paras: [
      "Most firms rely on outdated spreadsheets, manual attestations, and scattered evidence.",
      "BuildMoat connects every obligation to a named individual in one system. It tracks ownership, keeps records current, and stores evidence where it belongs.",
      "Result: Clear accountability. No scrambling when you're under pressure.",
    ],
    replaces: [
      { label: "Outdated spreadsheets", value: "" },
      { label: "Email-based attestations", value: "" },
      { label: "Disconnected evidence", value: "" },
    ],
    module: "SM&CR Accountability Engine (Module 02)",
  },
  {
    num: "Solution 02",
    title: "Consumer Duty evidence",
    tagline: "If you didn't record it, you can't prove it.",
    paras: [
      "The challenge isn't understanding the rules. It's producing the evidence.",
      "BuildMoat links Consumer Duty activity to real ownership and captures the evidence as you go. When reporting is due, the system produces a structured first draft.",
      "Result: Weeks of work reduced to hours.",
    ],
    replaces: [
      { label: "Manual board pack assembly", value: "" },
      { label: "Disconnected monitoring", value: "" },
      { label: "Expensive external support", value: "" },
    ],
    module: "SM&CR Accountability Engine (Module 02) + Supervisory Submissions Co-pilot (Module 03)",
  },
  {
    num: "Solution 03",
    title: "Regulatory change management",
    tagline: "If you hear about it late, you're already behind.",
    paras: [
      "Most teams rely on newsletters and manual tracking.",
      "BuildMoat monitors regulators continuously, flags what matters, and assigns ownership immediately.",
      "Result: You act early, not react late.",
    ],
    replaces: [
      { label: "Manual horizon scanning", value: "" },
      { label: "Generic alerts", value: "" },
      { label: "Slow impact assessments", value: "" },
    ],
    module: "Regulatory Intelligence (Module 01)",
  },
  {
    num: "Solution 04",
    title: "AI governance for financial services",
    tagline: "AI is already in your business. Accountability often isn't.",
    paras: [
      "Existing frameworks don't cover AI properly, but SM&CR still applies.",
      "BuildMoat assigns ownership to AI systems, tracks oversight, and records decisions.",
      "Result: AI use that stands up to scrutiny.",
    ],
    replaces: [
      { label: "Generic AI policies", value: "" },
      { label: "Unclear ownership", value: "" },
      { label: "Misapplied risk frameworks", value: "" },
    ],
    module: "All three modules",
  },
];

const personas = [
  {
    role: "Head of Compliance",
    outcome: "Replace manual tracking with a system that keeps obligations and evidence connected.",
  },
  {
    role: "Senior Manager (SMF)",
    outcome: "Know what you're accountable for, and have proof of the steps you've taken.",
  },
  {
    role: "Chief Risk Officer",
    outcome: "Extend your existing framework to cover AI without rebuilding everything.",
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
            Real compliance problems. Solved properly.
          </h1>
          <p className="text-lg text-white/75 leading-relaxed max-w-xl mx-auto">
            BuildMoat tackles the core issues that create risk, cost, and delays in UK financial services. No theory. Just what actually breaks, and how to fix it.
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
                <p className="text-base text-muted-foreground italic mb-6 leading-relaxed">{sol.tagline}</p>
                {sol.paras.map((p, i) => (
                  <p key={i} className={`text-sm leading-relaxed mb-3 last:mb-0 ${
                    p.startsWith("Result:") ? "font-medium text-foreground" : "text-muted-foreground"
                  }`}>{p}</p>
                ))}
              </div>

              {/* Right: aside */}
              <div className="bg-muted/40 border border-border rounded-md p-7">
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-foreground mb-5">What this replaces</p>
                <div className="space-y-3">
                  {sol.replaces.map((r) => (
                    <div key={r.label} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground/50 shrink-0" />
                      <p className="text-sm font-medium">{r.label}</p>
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
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">Built for people who carry the risk</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personas.map((persona) => (
              <div key={persona.role} className="bg-background border border-border rounded-md p-7">
                <h4 className="text-base font-semibold mb-4">{persona.role}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{persona.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-lg mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Start with a 30-minute review</h2>
          <p className="text-base text-muted-foreground leading-relaxed mb-2">
            We'll show you where the gaps are and how this fits.
          </p>
          <p className="text-sm text-muted-foreground mb-8">No pitch. Just clarity.</p>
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
