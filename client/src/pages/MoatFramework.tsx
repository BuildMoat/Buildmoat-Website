import { Button } from "@/components/ui/button";
import { ArrowRight, X, Check } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useEffect } from "react";
import heroImage from '@assets/pexels-divinetechygirl-1181264_1768697629858.jpg';

const pillars = [
  {
    letter: "M",
    pillarNum: "PILLAR 1",
    title: "Mindset & Accountability Culture",
    subtitle: "Turning compliance awareness into owned exposure",
    failureMode: "Senior managers know SM&CR exists. They do not behave as if their AI decisions will be challenged personally. Accountability without felt exposure does not hold under pressure.",
    systemInstalled: "We make accountability explicit, assigned, and unavoidable before any regulatory event.",
    delivery: [
      "SM&CR accountability mapping across all AI decision categories",
      "Named owner assignment at decision level, not team level",
      "Leadership briefings tied directly to FCA expectations and enforcement reality",
    ],
    output: "Every AI decision category mapped to a named accountable individual. Clear ownership boundaries across the firm.",
    result: "Accountability is assigned, visible, and understood within 30 days.",
  },
  {
    letter: "O",
    pillarNum: "PILLAR 2",
    title: "Operations & Governance Integration",
    subtitle: "Embedding accountability into live workflows",
    failureMode: "Regulatory monitoring exists, but sits outside decision-making workflows. Alerts are generated, but not acted on consistently. Critical updates miss the accountable owner.",
    systemInstalled: "Regulatory signals are routed directly into the governance structures where decisions are made.",
    delivery: [
      "Real-time FCA, PRA, and EU regulatory monitoring",
      "Integration into existing governance forums and decision cycles",
      "Structured routing of alerts to named accountable individuals",
    ],
    output: "Every regulatory update linked to a specific owner and decision context. No dependency on inbox monitoring or manual tracking.",
    result: "No missed regulatory updates. Every signal reaches the person accountable for acting on it.",
  },
  {
    letter: "A",
    pillarNum: "PILLAR 3",
    title: "Accountability Habits & Named Ownership",
    subtitle: "Making accountability provable under scrutiny",
    failureMode: "Firms cannot produce a clean accountability chain under pressure. Ownership is assumed, not evidenced. Audit trails are fragmented or reconstructed after the fact.",
    systemInstalled: "A repeatable attribution and documentation system for every AI-driven decision.",
    delivery: [
      "Attribution Certificates for each AI decision category",
      "Defined sign-off chains with named approvers",
      "Quarterly AI Oversight Packs for board-level reporting",
      "Emergent Event Protocols for regulatory incidents",
    ],
    output: "For every material AI decision: named owner, decision rationale, approval chain, timestamped evidence.",
    result: "100% of AI decisions covered by named SM&CR accountability, with an audit-ready trail available at any point.",
  },
  {
    letter: "T",
    pillarNum: "PILLAR 4",
    title: "Transformation & Lasting Compliance Posture",
    subtitle: "Making the system hold without external support",
    failureMode: "Most managed services create dependency. Capability disappears when the contract ends.",
    systemInstalled: "An internal accountability network that sustains the system without us.",
    delivery: [
      "Internal compliance champion network across functions",
      "Embedded peer review and accountability loops",
      "Governance codification that survives role changes and turnover",
    ],
    output: "Self-sustaining accountability system. Internal ownership of compliance posture.",
    result: "The system continues to operate independently, without external support.",
  },
];

const flywheelSteps = [
  { step: "1", text: "Accountability is assigned - leaders own AI decisions" },
  { step: "2", text: "Ownership is embedded - decisions happen inside governed workflows" },
  { step: "3", text: "Attribution becomes habitual - audit trails are created by default" },
  { step: "4", text: "The system sustains itself - compliance becomes structural" },
  { step: "→", text: "Stronger ownership → more consistent attribution → system reinforces itself" },
];

const comparisonRows = [
  { dimension: "Regulatory monitoring", traditional: true, moat: true },
  { dimension: "Audit trail documentation", traditional: true, moat: true },
  { dimension: "Named SM&CR accountability", traditional: false, moat: true },
  { dimension: "Human champion network", traditional: false, moat: true },
  { dimension: "Embedded compliance habits", traditional: false, moat: true },
  { dimension: "Board-ready evidence packs", traditional: true, moat: true },
  { dimension: "Sustained without retainer", traditional: false, moat: true },
  { dimension: "Built to make itself redundant", traditional: false, moat: true },
];

export default function MoatFramework() {
  useEffect(() => {
    document.title = "The MOAT Framework | BuildMoat";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "The MOAT Framework is BuildMoat's compliance delivery architecture that installs named SM&CR accountability for every AI decision in regulated UK financial services firms."
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="The MOAT Framework — AI Accountability Methodology"
        description="The MOAT Framework is BuildMoat's methodology for connecting AI decisions to named ownership, human oversight, audit trails, and regulatory evidence. Designed for UK regulated financial services firms."
        canonical="/moat-framework"
      />
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/75"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 py-32 text-center">
          <div className="max-w-5xl mx-auto">
            <p className="text-sm font-medium tracking-[0.35em] text-white/50 mb-8 uppercase">
              The MOAT Framework
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight text-white mb-8" data-testid="text-framework-headline">
              The Compliance Delivery Architecture That Makes Accountability Permanent
            </h1>
            <p className="text-xl md:text-2xl text-white/75 leading-relaxed max-w-3xl mx-auto mb-12">
              Most compliance services monitor and report. The MOAT Framework installs the internal system that assigns, tracks, and proves accountability across every AI decision, so your firm owns it long after we leave.
            </p>
            <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-white text-black font-medium px-8 group"
                data-testid="button-hero-book"
              >
                Book a Meeting
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">THE PROBLEM</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-10">
                The AI Compliance Gap
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Most regulated firms believe they are covered.
              </p>
              <ul className="space-y-3 pl-4 border-l border-foreground/10 mb-8 text-muted-foreground text-lg">
                <li>They deploy AI tools.</li>
                <li>They write governance documentation.</li>
                <li>They brief the compliance team.</li>
              </ul>
              <p className="text-xl font-bold leading-relaxed">
                Then the FCA asks a simple question: who is accountable for this decision?
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                And no one can answer it cleanly. Not because the firm lacks tools. Because it lacks a system that assigns and proves accountability under pressure.
              </p>
            </div>

            <div>
              <div className="bg-muted/30 p-8 space-y-6 mb-6">
                <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground">TYPICAL OUTCOMES</p>
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-muted-foreground">AI deployed across the firm</span>
                      <span className="text-sm font-bold">78%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-sm overflow-hidden">
                      <div className="h-full bg-foreground/30 rounded-sm" style={{ width: "78%" }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Common across UK regulated firms</p>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Clear, named SM&CR accountability for AI</span>
                      <span className="text-sm font-bold">12%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-sm overflow-hidden">
                      <div className="h-full bg-foreground/50 rounded-sm" style={{ width: "12%" }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Rare and often unclear under scrutiny</p>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">BuildMoat MOAT clients</span>
                      <span className="text-sm font-bold">100%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-sm overflow-hidden">
                      <div className="h-full bg-foreground rounded-sm" style={{ width: "100%" }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Named accountability across every AI decision layer</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground pt-2">Based on observed patterns across UK regulated firms and BuildMoat client engagements.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Belief */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6">OUR CORE BELIEF</p>
              <div className="space-y-5">
                <p className="text-3xl md:text-4xl font-bold leading-tight">AI compliance is not a documentation problem.</p>
                <p className="text-3xl md:text-4xl font-bold leading-tight text-background/60">It is not a technology problem.</p>
                <p className="text-3xl md:text-4xl font-bold leading-tight text-background/60">It is not a training problem.</p>
              </div>
            </div>
            <div className="lg:pt-4 space-y-8">
              <p className="text-xl text-background/75 leading-relaxed">
                It is an accountability system problem. Policies get written. Accountability has to be engineered.
              </p>
              <div className="p-8 border border-background/20 space-y-4">
                <p className="text-sm font-medium tracking-[0.2em] text-background/50">THE FORMULA</p>
                <p className="text-xl md:text-2xl font-bold leading-snug">
                  AI Compliance = Technology + Governance Documentation + <span className="underline underline-offset-4">Named Human Accountability</span>
                </p>
                <p className="text-background/70 text-base">Most firms invest in the first two. The third is what makes decisions defensible. And the only layer that compounds over time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is the MOAT Framework */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">THE FRAMEWORK</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-10">
            What is the MOAT Framework?
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed mb-12">
            <p>The MOAT Framework is a compliance delivery architecture that installs a named accountability system inside regulated firms.</p>
            <p>It is not advisory. It is not a tool.</p>
            <p className="text-foreground font-medium">It is a structured system that produces, for every AI decision:</p>
            <ul className="space-y-2 pl-4 border-l border-foreground/10">
              <li>A named accountable individual</li>
              <li>A documented decision rationale</li>
              <li>A timestamped approval chain</li>
              <li>An audit-ready evidence trail</li>
            </ul>
            <p>Every engagement follows the same architecture. Four pillars. Four failure points. One outcome: defensible accountability.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-px bg-foreground/10">
            {[
              { letter: "M", label: "Mindset & Accountability Culture" },
              { letter: "O", label: "Operations & Governance Integration" },
              { letter: "A", label: "Accountability Habits & Named Ownership" },
              { letter: "T", label: "Transformation & Lasting Compliance Posture" },
            ].map((item) => (
              <div key={item.letter} className="bg-background p-8 space-y-3">
                <span className="text-5xl font-bold text-foreground/10">{item.letter}</span>
                <p className="font-semibold text-sm leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the MOAT Framework Works - Four Pillars */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">HOW THE MOAT FRAMEWORK WORKS</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-4">
              Each pillar closes a specific accountability gap.
            </h2>
            <p className="text-xl text-muted-foreground">In sequence. Compounding.</p>
          </div>

          <div className="space-y-24">
            {pillars.map((pillar, index) => (
              <div key={index} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                <div>
                  <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-3">{pillar.pillarNum}</p>
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="text-6xl font-bold text-foreground/10">{pillar.letter}</span>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold leading-tight">{pillar.title}</h3>
                      <p className="text-muted-foreground mt-1">{pillar.subtitle}</p>
                    </div>
                  </div>

                  <div className="space-y-7 mt-8">
                    <div>
                      <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-3">FAILURE MODE</p>
                      <p className="text-lg leading-relaxed text-muted-foreground">{pillar.failureMode}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-3">SYSTEM INSTALLED</p>
                      <p className="text-lg leading-relaxed font-medium">{pillar.systemInstalled}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/30 p-8 space-y-7">
                  <div>
                    <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-4">DELIVERY</p>
                    <ul className="space-y-4">
                      {pillar.delivery.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-6 border-t border-foreground/10 space-y-3">
                    <div>
                      <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">OUTPUT</p>
                      <p className="text-base text-muted-foreground">{pillar.output}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">RESULT</p>
                      <p className="text-base font-bold">{pillar.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Compliance Flywheel */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6">THE COMPLIANCE FLYWHEEL</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-10">
                How the system compounds
              </h2>
              <div className="space-y-5">
                {flywheelSteps.map((item, index) => (
                  <div key={index} className="flex items-start gap-5">
                    <span className="text-2xl font-bold text-background/30 w-6 flex-shrink-0">{item.step}</span>
                    <p className="text-lg leading-relaxed text-background/80">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:pt-4 space-y-6">
              <p className="text-xl text-background/75 leading-relaxed">
                This is how firms move from fragmented accountability to audit-ready governance in 90 days, and why the posture holds.
              </p>
              <div className="p-8 border border-background/20">
                <p className="text-2xl font-bold text-background">
                  Stronger ownership → more consistent attribution → system reinforces itself
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why MOAT Wins - Comparison Table */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">WHY MOAT WINS</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-4">
            Traditional compliance service vs. MOAT Framework
          </h2>
          <p className="text-xl text-muted-foreground mb-16">The same regulation. Completely different outcomes.</p>

          <div className="border border-foreground/10">
            {/* Header */}
            <div className="grid grid-cols-3 bg-foreground text-background">
              <div className="p-5 text-sm font-medium tracking-[0.15em]"></div>
              <div className="p-5 text-sm font-medium tracking-[0.15em] border-l border-background/10">TRADITIONAL SERVICE</div>
              <div className="p-5 text-sm font-medium tracking-[0.15em] border-l border-background/10">BUILDMOAT MOAT FRAMEWORK</div>
            </div>

            {comparisonRows.map((row, index) => (
              <div key={index} className={`grid grid-cols-3 border-t border-foreground/10 ${index % 2 === 1 ? "bg-muted/20" : ""}`}>
                <div className="p-5 text-sm font-medium">{row.dimension}</div>
                <div className="p-5 border-l border-foreground/10 flex items-center">
                  {row.traditional
                    ? <Check className="w-4 h-4 text-foreground/50" />
                    : <X className="w-4 h-4 text-foreground/25" />
                  }
                </div>
                <div className="p-5 border-l border-foreground/10 flex items-center">
                  {row.moat
                    ? <Check className="w-4 h-4 text-foreground" />
                    : <X className="w-4 h-4 text-foreground/25" />
                  }
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground mt-6">Built to make itself redundant.</p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8">
            Book a 30-minute Accountability Review.
          </h2>
          <p className="text-xl text-background/70 leading-relaxed mb-12 max-w-2xl">
            We will map your current AI governance setup, identify where accountability breaks down, and show you exactly where SM&CR exposure sits today. Then show you what it would take to make that system hold without us.
          </p>
          <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-background text-foreground font-medium px-10 group"
              data-testid="button-framework-book"
            >
              Book a Meeting
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
