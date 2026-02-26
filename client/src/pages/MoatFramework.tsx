import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Settings, Users, Shield, CheckCircle2, BarChart3, TrendingUp, X, Check } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import heroImage from '@assets/pexels-divinetechygirl-1181264_1768697629858.jpg';
import flywheelImage from '@assets/Gemini_Generated_Image_p30d1dp30d1dp30d_1772147821119.png';

export default function MoatFramework() {
  useEffect(() => {
    document.title = "MOAT Framework v2.0: Human Infrastructure for Sustainable AI Adoption | BuildMoat";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "MOAT v2.0 is BuildMoat's proprietary human infrastructure framework that moves organisations from 15% to 70%+ daily AI usage in 90–180 days. The human operating system that makes AI stick."
      );
    }
  }, []);

  const pillars = [
    {
      letter: "M",
      title: "Mindset & Anxiety Reduction",
      subtitle: "Turning fear into voluntary experimentation",
      icon: Brain,
      problem: "Employees feel AI is either a threat to their job, 'one more thing,' or something only 'tech people' understand. Anxiety and resistance kill experimentation before it starts — 46% of employees cite AI-related fears as their #1 barrier in 2026 surveys.",
      fix: "We reframe AI as an augmentation of human judgment, creativity, and impact — not a replacement. Through targeted mindset workshops, psychological safety rituals, and success-story sharing (including failures), we reduce fear and build excitement.",
      howWeDeliver: [
        "60-minute 'AI Anxiety Reset' sessions",
        "Personalised Skills Mapper reports that surface individual confidence gaps",
        "Leadership messaging that ties AI to purpose and job security",
      ],
      result: "Anxiety drops, voluntary experimentation rises 3–4x within the first 30 days."
    },
    {
      letter: "O",
      title: "Operations & Workflow Integration",
      subtitle: "AI invisible, inevitable, and embedded in real work",
      icon: Settings,
      problem: "AI tools sit outside real work. People must leave their normal flow to use them — adoption collapses. When AI requires context-switching, it becomes optional, then forgotten.",
      fix: "We embed AI directly into existing tools, processes, and daily rituals so it feels invisible and inevitable — not a separate task.",
      howWeDeliver: [
        "Role-specific workflow audits and redesigns",
        "'AI-in-the-flow' playbooks (e.g., Copilot inside Outlook/Teams/CRM)",
        "Integration with current systems — no new logins where possible",
      ],
      result: "AI moves from 'extra task' to 'how we actually work.' Daily active usage typically doubles in 45–60 days."
    },
    {
      letter: "A",
      title: "Adoption Habits & Peer-Led Scaling",
      subtitle: "Building habits, not just training",
      icon: Users,
      problem: "Top-down training creates short-term spikes followed by drop-off. Mandates breed resistance. Most organisations are stuck with 15–25% usage 6 months after launch.",
      fix: "We build habits (not training) and peer influence (not mandates). Organic champions emerge, share real wins, and pull their colleagues along naturally.",
      howWeDeliver: [
        "Identification and activation of 5–15% 'power users' as peer champions",
        "Weekly peer-learning rituals and prompt libraries",
        "Recognition systems and micro-habits (e.g., 'AI Friday' showcases)",
      ],
      result: "Adoption becomes self-reinforcing. Usage climbs from ~25% to 60–70% through peer momentum alone."
    },
    {
      letter: "T",
      title: "Transformation & Lasting Moat",
      subtitle: "Permanent competitive advantage that compounds",
      icon: Shield,
      problem: "Even when usage rises, it remains fragile — tied to one leader, one tool, or one budget cycle. Without infrastructure, adoption regresses when external pressure drops.",
      fix: "We turn AI adoption into a permanent competitive advantage — a human moat competitors cannot copy, regardless of which tools they deploy.",
      howWeDeliver: [
        "Cultural codification (shared language, rituals, success metrics)",
        "Governance that enables speed, not bureaucracy",
        "Measurement of business outcomes tied to AI habits",
      ],
      result: "Organisations reach 70%+ sustained daily usage and continue improving without external support. The human infrastructure becomes the true differentiator."
    }
  ];

  const comparisonRows = [
    { dimension: "Approach", traditional: "Top-down mandate", moat: "Peer-led influence" },
    { dimension: "Method", traditional: "Training programmes", moat: "Habit formation" },
    { dimension: "Starting point", traditional: "Tools-first", moat: "Human-first" },
    { dimension: "Spread", traditional: "Compliance-driven", moat: "Champion networks" },
    { dimension: "Measurement", traditional: "Licences activated", moat: "Daily habitual usage" },
    { dimension: "Sustainability", traditional: "Stops when pressure stops", moat: "Self-reinforcing culture" },
    { dimension: "Timeline to results", traditional: "Never stabilises (stalls <40%)", moat: "70%+ in 90–180 days" },
    { dimension: "Long-term value", traditional: "Vendor-dependent", moat: "Internal infrastructure" },
  ];

  const caseStudies = [
    {
      company: "Deloitte UK (PairD)",
      challenge: "25% adoption of internal AI assistant in audit practice.",
      application: "Built champion network, cross-team prompt sharing, regular learning sessions.",
      result: "75% adoption. 1.1M+ prompts generated.",
      insight: "The tool didn't change. The social architecture did."
    },
    {
      company: "Microsoft (AI Councils)",
      challenge: "Siloed AI adoption across functions.",
      application: "Formed employee-led AI councils — not governance committees, but communities of practice.",
      result: "AI adoption driven across teams through shared ownership.",
      insight: "Governance didn't slow things down. Community accelerated it."
    }
  ];

  const testimonials = [
    {
      quote: "We'd had Copilot for eight months. Less than 20% of people touched it weekly. Within 60 days of applying the MOAT approach, we were at 58%. The difference was peer champions, not more training.",
      role: "Head of Digital Transformation",
      sector: "UK Financial Services"
    },
    {
      quote: "Every other intervention we tried created a spike then a drop. MOAT built something that didn't require us to keep pushing. The champions kept it moving.",
      role: "VP of Operations",
      sector: "Professional Services Firm"
    },
    {
      quote: "The AI Anxiety Reset sessions unlocked people who had been completely resistant for a year. Within 30 days we saw voluntary experimentation from people we'd written off.",
      role: "Chief People Officer",
      sector: "Enterprise Healthcare"
    }
  ];

  const measureDimensions = [
    {
      pillar: "M — Mindset & Anxiety Reduction",
      period: "Days 1 to 30",
      outcomes: [
        "Anxiety drops, voluntary experimentation rises 3–4x",
        "Confidence scores improve across teams",
        "The emotional foundation for adoption is established"
      ]
    },
    {
      pillar: "O — Operations & Workflow Integration",
      period: "Days 30 to 60",
      outcomes: [
        "AI embeds into daily tasks without context-switching",
        "Daily active usage typically doubles within 45–60 days",
        "Role-specific playbooks adopted as standard workflow"
      ]
    },
    {
      pillar: "A — Adoption Habits & Peer-Led Scaling",
      period: "Days 60 to 120",
      outcomes: [
        "5–15% of organisation activates as peer champions",
        "Usage climbs from 25% to 60–70% through organic momentum",
        "Self-reinforcing habits form without mandates"
      ]
    },
    {
      pillar: "T — Transformation & Lasting Moat",
      period: "Days 90 to 180+",
      outcomes: [
        "70%+ sustained usage maintained without external support",
        "Business outcomes tied directly to AI habits",
        "Human infrastructure resilient to tool changes and leadership turnover"
      ]
    }
  ];

  const trajectory = [
    { months: "Months 1–3", usage: "20–30%", description: "Anxiety reduces, experimentation rises" },
    { months: "Months 4–6", usage: "40–60%", description: "Workflow integration doubles usage, champions emerge" },
    { months: "Months 7–12", usage: "60–70%+", description: "Peer habits drive sustained adoption" },
    { months: "12 months+", usage: "70%+", description: "Self-sustaining infrastructure, lower external dependency" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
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
              Proprietary Human Infrastructure Framework
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight text-white mb-8" data-testid="text-framework-headline">
              The MOAT Framework v2.0
            </h1>
            <p className="text-xl md:text-2xl text-white/75 leading-relaxed max-w-3xl mx-auto mb-12">
              From 15% to 70%+ Daily AI Usage — The Human Operating System That Sticks
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-white text-black font-medium px-8 group"
                  data-testid="button-hero-book"
                >
                  Book a Discovery Call
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem + Core Belief — combined */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">THE PROBLEM</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-10">
                The AI Adoption Gap
              </h2>
              <div className="space-y-5 text-lg leading-relaxed text-muted-foreground mb-10">
                <p>Organisations follow the same playbook:</p>
                <ul className="space-y-2 pl-4 border-l border-foreground/10">
                  <li>Deploy AI tools.</li>
                  <li>Train employees.</li>
                  <li>Set governance policies.</li>
                </ul>
                <p className="text-foreground font-medium">Then wonder why only 15–20% of people use them daily.</p>
                <p>The missing piece is not the technology. It is the human infrastructure — the champion networks, peer learning systems, and shared practices that turn tools into habits.</p>
              </div>

              {/* Before / After Usage Chart */}
              <div className="bg-muted/30 p-8 space-y-6">
                <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground">TYPICAL USAGE OUTCOMES</p>
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Industry average (no MOAT)</span>
                      <span className="text-sm font-bold">15%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-sm overflow-hidden">
                      <div className="h-full bg-foreground/30 rounded-sm" style={{ width: "15%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Industry stall point (training-only)</span>
                      <span className="text-sm font-bold">35%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-sm overflow-hidden">
                      <div className="h-full bg-foreground/50 rounded-sm" style={{ width: "35%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">MOAT v2.0 clients (90–180 days)</span>
                      <span className="text-sm font-bold">70%+</span>
                    </div>
                    <div className="h-3 bg-muted rounded-sm overflow-hidden">
                      <div className="h-full bg-foreground rounded-sm" style={{ width: "70%" }}></div>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground pt-2">Based on published McKinsey, Gartner, and Stanford HAI 2025–2026 benchmarks and MOAT client outcomes.</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">OUR CORE BELIEF</p>
              <div className="space-y-8">
                <div className="space-y-4">
                  <p className="text-3xl md:text-4xl font-bold leading-tight">AI adoption is not a technology problem.</p>
                  <p className="text-3xl md:text-4xl font-bold leading-tight">It's not a training problem.</p>
                  <p className="text-3xl md:text-4xl font-bold leading-tight">It's a community problem.</p>
                </div>
                <div className="pt-8 border-t border-foreground/10 space-y-5 text-lg text-muted-foreground">
                  <p>Technology gets deployed. Behaviour gets adopted.</p>
                  <p className="text-foreground font-medium">Adoption requires human infrastructure: champion networks, peer learning systems, shared practices, and tribal identity.</p>
                  <p className="text-foreground font-bold text-xl pt-2">That's what MOAT v2.0 builds.</p>
                </div>
                <div className="bg-foreground text-background p-8 space-y-4">
                  <p className="text-sm font-medium tracking-[0.2em] text-background/50">THE FORMULA</p>
                  <p className="text-xl md:text-2xl font-bold leading-snug">
                    AI Transformation = Technology + Operating Model + <span className="underline underline-offset-4">Community</span>
                  </p>
                  <p className="text-background/70 text-base">Most organisations invest in the first two. The third is what makes it work — and the only one that compounds.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is MOAT v2.0 */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">THE FRAMEWORK</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-10">
            What is MOAT v2.0?
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>At BuildMoat, everything we do — from the AI Skills Mapper to client engagements, workshops, and long-term transformation programmes — is powered by MOAT v2.0, our proprietary human infrastructure framework.</p>
            <p>We created v2.0 because the original MOAT was an excellent foundation, but 2026 reality demanded a sharper, more actionable structure. The market moved from "let's launch AI" to "why is no one actually using it daily?" After working across SMBs and enterprises and seeing the same pattern — tools deployed, 15% usage, frustration — we refined the framework around four human root causes.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { letter: "M", label: "Mindset & Anxiety Reduction", icon: Brain },
              { letter: "O", label: "Operations & Workflow Integration", icon: Settings },
              { letter: "A", label: "Adoption Habits & Peer-Led Scaling", icon: Users },
              { letter: "T", label: "Transformation & Lasting Moat", icon: Shield },
            ].map((item) => (
              <div key={item.letter} className="bg-background p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-foreground/10">{item.letter}</span>
                  <item.icon className="w-6 h-6 text-foreground" />
                </div>
                <p className="font-medium text-sm leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t border-foreground/10">
            <p className="text-lg font-medium">This is not another change-management model. It is the human operating system that makes AI stick when every other approach fails.</p>
          </div>
        </div>
      </section>

      {/* Why MOAT v2.0 Works */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6">CONSULTING AUTHORITY VIEW</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-10">
            Why MOAT v2.0 Works
          </h2>
          <div className="space-y-6 text-lg text-background/80 leading-relaxed">
            <p>In 2026, McKinsey, Deloitte, Gartner, and Stanford HAI all confirm the same truth:</p>
            <p className="text-2xl font-bold text-background">Technology is no longer the bottleneck. Human infrastructure is.</p>
            <p>Most organisations are stuck in the "pilot trap" — great tools, expensive licences, almost zero habitual use. MOAT v2.0 directly attacks the four root causes in sequence, creating compounding momentum instead of compliance.</p>
            <p>Below is the complete framework we use with every client.</p>
          </div>
        </div>
      </section>

      {/* The Four Pillars */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              THE FOUR PILLARS
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
              How MOAT v2.0 Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Each pillar attacks a specific human root cause of AI adoption failure — in sequence, creating compounding momentum.
            </p>
          </div>

          <div className="space-y-24">
            {pillars.map((pillar, index) => (
              <div key={index} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                <div>
                  <div className="flex items-start gap-5 mb-8">
                    <div className="flex-shrink-0 w-16 h-16 bg-foreground flex items-center justify-center">
                      <pillar.icon className="w-7 h-7 text-background" />
                    </div>
                    <div>
                      <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-1">PILLAR {index + 1}</p>
                      <h3 className="text-2xl md:text-3xl font-bold">{pillar.letter} — {pillar.title}</h3>
                      <p className="text-base text-muted-foreground mt-1">{pillar.subtitle}</p>
                    </div>
                  </div>

                  <div className="space-y-7">
                    <div>
                      <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-3">THE PROBLEM</p>
                      <p className="text-lg leading-relaxed text-muted-foreground">{pillar.problem}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-3">THE MOAT FIX</p>
                      <p className="text-lg leading-relaxed">{pillar.fix}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/30 p-8 space-y-7">
                  <div>
                    <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-4">HOW WE DELIVER IT</p>
                    <ul className="space-y-4">
                      {pillar.howWeDeliver.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-6 border-t border-foreground/10">
                    <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">RESULT</p>
                    <p className="text-lg font-medium">{pillar.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The MOAT Flywheel */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">THE FLYWHEEL</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-10">
                How the Pillars Compound
              </h2>
              <div className="space-y-5">
                {[
                  { step: "1", text: "Reduce anxiety → people experiment voluntarily" },
                  { step: "2", text: "Embed into workflows → experimentation becomes effortless" },
                  { step: "3", text: "Peer-led habits scale usage organically" },
                  { step: "4", text: "Lasting transformation creates the moat" },
                  { step: "→", text: "Higher usage funds more champions → flywheel spins faster" },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-5">
                    <span className="text-2xl font-bold text-foreground/30 w-6 flex-shrink-0">{item.step}</span>
                    <p className="text-lg leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 pt-10 border-t border-foreground/10">
                <p className="text-xl font-bold">Every rotation strengthens all four pillars.</p>
                <p className="text-muted-foreground mt-2">This is why our clients move from 15% to 70%+ usage in 90–180 days — and why the gains stick.</p>
              </div>
            </div>
            <div>
              <img
                src={flywheelImage}
                alt="The MOAT Flywheel — how Mindset, Operations, Adoption, and Transformation compound from 15% to 70%+ AI adoption"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">WHY MOAT WINS</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-4">
            Traditional AI Adoption vs. MOAT v2.0
          </h2>
          <p className="text-xl text-muted-foreground mb-14 max-w-2xl">
            The same tools. Completely different outcomes. The difference is human infrastructure.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-foreground/10">
                  <th className="text-left py-4 pr-8 text-sm font-medium tracking-[0.15em] text-muted-foreground w-1/3">DIMENSION</th>
                  <th className="text-left py-4 pr-8 text-sm font-medium tracking-[0.15em] text-muted-foreground w-1/3">TRADITIONAL APPROACH</th>
                  <th className="text-left py-4 text-sm font-medium tracking-[0.15em] w-1/3">MOAT v2.0</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr key={index} className={`border-b border-foreground/5 ${index % 2 === 0 ? 'bg-muted/20' : ''}`}>
                    <td className="py-5 pr-8 font-medium text-sm">{row.dimension}</td>
                    <td className="py-5 pr-8">
                      <div className="flex items-start gap-2">
                        <X className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground text-sm">{row.traditional}</span>
                      </div>
                    </td>
                    <td className="py-5">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-foreground mt-0.5 flex-shrink-0" />
                        <span className="text-sm font-medium">{row.moat}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              CASE STUDIES
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              MOAT in Practice
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-background p-8 space-y-6">
                <h3 className="text-2xl font-bold">{study.company}</h3>
                <div>
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">CHALLENGE</p>
                  <p className="text-muted-foreground">{study.challenge}</p>
                </div>
                <div>
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">MOAT APPLICATION</p>
                  <p className="text-muted-foreground">{study.application}</p>
                </div>
                <div>
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">RESULT</p>
                  <p className="font-medium">{study.result}</p>
                </div>
                <p className="text-lg font-bold pt-4 border-t border-foreground/10">{study.insight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">WHAT LEADERS SAY</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-16">
            In Their Own Words
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((t, index) => (
              <div key={index} className="bg-muted/30 p-8 space-y-6 flex flex-col">
                <p className="text-lg leading-relaxed text-muted-foreground flex-1">"{t.quote}"</p>
                <div className="pt-6 border-t border-foreground/10">
                  <p className="font-medium text-sm">{t.role}</p>
                  <p className="text-sm text-muted-foreground">{t.sector}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-8">Names withheld at client request. Anonymised for confidentiality.</p>
        </div>
      </section>

      {/* How MOAT v2.0 Guides Everything */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6">OUR OPERATING SYSTEM</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-10">
            How MOAT v2.0 Guides Everything at BuildMoat
          </h2>
          <div className="space-y-6 text-lg text-background/80 leading-relaxed mb-14">
            <p>Every service we offer — from the AI Skills Mapper to 90-day Adoption Sprints and Enterprise Adoption Office setups — is built around one framework.</p>
            <p className="text-background font-medium">MOAT v2.0 is not a methodology we apply selectively. It is the operating system behind every discovery call, pilot, workshop, and piece of content we produce.</p>
            <p>This is the framework we bet our entire consultancy on.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-background/50">We don't:</h3>
              <ul className="space-y-3 text-background/60">
                {["Deploy technology", "Run training workshops", "Write policies", "Manage change programmes"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <X className="w-4 h-4 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-background/50 text-sm">These matter. But they're not where adoption fails. Most organisations do all of them and still see single-digit daily usage.</p>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold">We do:</h3>
              <ul className="space-y-3 text-background/90">
                {[
                  "Build champion networks",
                  "Design peer learning systems",
                  "Create communities of practice",
                  "Develop tribal identity",
                  "Establish adoption infrastructure"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-background/20 space-y-4">
            <p className="text-xl font-bold">Behaviour becomes habit through community, not compliance.</p>
            <p className="text-background/70">Adoption that spreads through trust, not mandates. Infrastructure that lasts.</p>
          </div>
        </div>
      </section>

      {/* Measuring Success */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">MEASURING SUCCESS</p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-4">
              We Don't Chase Vanity Metrics
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl">
              Success means one thing: moving organisations from 15% daily AI usage to 70%+ sustained adoption within 90–180 days. Not licences activated. Measurable shifts in human behaviour.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {measureDimensions.map((dim, index) => (
              <div key={index} className="bg-muted/30 p-8 space-y-5">
                <div>
                  <p className="font-bold text-lg">{dim.pillar}</p>
                  <p className="text-sm text-muted-foreground font-medium mt-1">{dim.period}</p>
                </div>
                <ul className="space-y-3">
                  {dim.outcomes.map((outcome, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <div className="flex items-center gap-3 mb-10">
              <TrendingUp className="w-6 h-6" />
              <h3 className="text-2xl font-bold">Typical Trajectory</h3>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {trajectory.map((phase, index) => (
                <div key={index} className="space-y-3 border-t-2 border-foreground pt-6">
                  <p className="text-sm font-medium text-muted-foreground">{phase.months}</p>
                  <p className="text-3xl font-bold">{phase.usage}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{phase.description}</p>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground text-sm mt-8">This consistently outperforms industry benchmarks where most organisations stall below 40%.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">GET STARTED</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8">
            Ready to Apply MOAT v2.0?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-2xl mx-auto">
            Start with a discovery call. 30 minutes to diagnose your AI adoption gaps and map the right path forward.
          </p>
          <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-foreground text-background font-medium px-10 group"
              data-testid="button-framework-book"
            >
              Book Your Discovery Call
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>
      </section>

      {/* The Principle */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-4 text-3xl md:text-4xl font-bold">
            <p>Technology gets deployed.</p>
            <p>Behaviour gets adopted.</p>
            <p>Community drives both.</p>
          </div>
          <p className="text-xl text-background/60 mt-12 max-w-3xl mx-auto leading-relaxed">
            The MOAT Framework v2.0 builds the human infrastructure that makes AI adoption work — and creates competitive advantage that compounds over time.
          </p>
          <p className="text-xl font-bold text-background mt-8">Build the infrastructure. Drive the behaviour. Build the moat.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
