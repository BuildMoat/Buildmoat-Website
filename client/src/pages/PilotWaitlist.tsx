import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Loader2, Check, X } from "lucide-react";
import { Link } from "wouter";
import { SiLinkedin } from "react-icons/si";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';
import founderImage from '@assets/Emeka.profile_1764187932394.png';
import heroBgImage from '@assets/pexels-giuseppe-didio-64079575-8168570_1768089385084.jpg';

function SectionCTA({ variant = "default", scrollToWaitlist }: { variant?: "default" | "outline"; scrollToWaitlist: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 mt-12">
      <Button 
        onClick={scrollToWaitlist}
        variant={variant}
        size="lg"
        className="px-8"
        data-testid="button-section-cta"
      >
        Join the Waitlist
      </Button>
      <span className={variant === "outline" ? "text-sm text-white/60" : "text-sm text-gray-500"}>
        Limited to 5 pilot organisations this quarter
      </span>
    </div>
  );
}

export default function PilotWaitlist() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const waitlistRef = useRef<HTMLElement>(null);

  const waitlistMutation = useMutation({
    mutationFn: async (data: { email: string; name?: string; role?: string; source: string }) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      setName("");
      setEmail("");
      setCompany("");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to join waitlist. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    waitlistMutation.mutate({ 
      email, 
      name: name || undefined, 
      role: company || undefined,
      source: "30-day-pilot-jan-2026" 
    });
  };

  const scrollToWaitlist = () => {
    waitlistRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const realityItems = [
    "Champions exist but aren't identified, connected, or leveraged as your first line of oversight",
    "Wins happen but they're invisible to leadership and can't be replicated across teams",
    "Failures happen but nobody learns from them — the same mistakes repeat in every department",
    "Shadow AI spreads because official tools feel harder than consumer alternatives",
    "Usage metrics exist but they measure logins, not behaviour change or workflow impact",
  ];

  const pillars = [
    { icon: "◎", title: "Auditable", description: "Every adoption signal is captured: who's using what, which workflows are sticking, where resistance clusters, how knowledge spreads. You get the behavioural telemetry that compliance and operations require — not surveillance, but visibility." },
    { icon: "◈", title: "Governed", description: "Champions become your first line of oversight. Peer learning creates natural accountability. Shadow AI surfaces because official channels become easier and more trusted. Adoption happens inside your governance frameworks, not around them." },
    { icon: "◇", title: "Measurable", description: "Clear metrics that show real movement — not logins, but behaviour change. Use cases documented. Workflow completion rates. Time-to-competency. A baseline you can defend in budget reviews and build on for scale." },
  ];

  const comparisons = [
    { old: "Training sessions", new: "Peer learning loops with documented outcomes" },
    { old: "Usage dashboards", new: "Adoption intelligence (behaviour, not logins)" },
    { old: "IT-led rollout", new: "Champion-led adoption with governance signals" },
    { old: "Measure logins", new: "Measure workflow impact and time-to-competency" },
    { old: "One-off event", new: "30-day system that scales" },
    { old: "Top-down mandate", new: "Bottom-up momentum with leadership visibility" },
    { old: "No compliance visibility", new: "Shadow AI surfacing and compliant adoption paths" },
  ];

  const timeline = [
    { 
      week: "Week 0: Baseline", 
      title: "Before we begin", 
      description: "Adoption diagnostic across four dimensions. Identify 3-5 pilot teams. Select 2-3 champions per team. Define success metrics tied to your specific workflows — compliance automation, finance AI, operational agents, or other priority use cases.", 
      tags: ["Baseline diagnostic", "Team selection", "Champion identification", "Success metrics defined"] 
    },
    { 
      week: "Week 1: Visibility", 
      title: "Make adoption auditable", 
      description: "Launch adoption tracking that captures behaviour, not just logins. Daily prompts surface what's working. First team showcase creates cross-team visibility. Champions trained to identify wins, blockers, and early signs of shadow AI.", 
      tags: ["Adoption tracking live", "First showcase", "Champion training", "Blocker identification"] 
    },
    { 
      week: "Week 2: Governance", 
      title: "Build human-layer oversight", 
      description: "Peer pairing matches experienced users with emerging adopters. First failure forum normalises learning from mistakes inside official channels. Cross-team sharing begins. Champions start functioning as first-line governance — surfacing issues before they become compliance problems.", 
      tags: ["Peer pairing active", "Failure forum", "Cross-team sharing", "Governance signals flowing"] 
    },
    { 
      week: "Week 3: Momentum", 
      title: "Accelerate what's working", 
      description: "Team challenges create friendly competition around priority workflows. \"Teach one thing\" sessions turn users into knowledge multipliers. Organic leaders emerge and get identified for your ongoing champion network. Shadow AI usage decreases as official channels prove easier.", 
      tags: ["Team challenges", "Teach sessions", "Leader identification", "Shadow AI reduction tracked"] 
    },
    { 
      week: "Week 4: Handoff", 
      title: "Measure, document, scale", 
      description: "Final diagnostic compared to baseline — hard numbers on adoption velocity, behaviour change, and workflow impact. Document what worked in your context. Champion network formalised with clear roles. Scaling playbook for extending to other teams and workflows.", 
      tags: ["Final diagnostic", "ROI documentation", "Champion network live", "Scaling playbook delivered"] 
    },
  ];

  const outcomes = [
    { title: "Before/After Adoption Diagnostic", description: "Quantified measurement across four dimensions: adoption velocity, behaviour change, workflow impact, and governance compliance. Numbers you can put in a budget review." },
    { title: "Champion Network Infrastructure", description: "Identified leaders, defined roles, templates, prompts, and rituals your internal champions use as ongoing first-line governance — not just adoption cheerleaders." },
    { title: "Documented Use Cases with ROI Signals", description: "Real examples from your teams, in your context, with time savings and workflow improvements quantified. Not generic training materials." },
    { title: "Scaling Playbook", description: "What worked, what didn't, which workflows to prioritise next, and how to extend to other teams. Built for your next budget conversation." },
    { title: "Weekly Facilitation", description: "Four BuildMoat-led sessions (60-90 mins each) that drive the process and train your team to run it independently." },
    { title: "Async Support + Adoption Intelligence", description: "Slack or Teams channel access throughout. Weekly adoption signals summarised so you see what's moving in real time." },
  ];

  const cfoQuestions = [
    { question: "Does this show measurable ROI?", answer: "Before/after diagnostic with quantified behaviour change" },
    { question: "Does this reduce risk or create headaches?", answer: "Human-layer governance that surfaces shadow AI and creates oversight" },
    { question: "Can this scale without adding vendors?", answer: "Champion infrastructure that extends to any team or workflow" },
    { question: "Is this audit-ready?", answer: "Documented adoption signals that satisfy compliance requirements" },
  ];

  const audiencePositive = [
    "AI tools are already deployed — you've made the investment, now you need adoption to follow",
    "Adoption is below expectations — usage metrics aren't moving, or you don't trust the metrics you have",
    "You can identify 3-5 pilot teams — enough scale to prove the model, contained enough to move fast",
    "Leadership needs ROI evidence by Q2 — you're under pressure to show this investment is paying off",
    "Shadow AI is a concern — you suspect employees are using consumer AI outside governance frameworks",
    "You want a system, not an event — you need infrastructure that scales, not a one-time training push",
  ];

  const audienceNegative = [
    "You haven't deployed AI tools yet — this is adoption infrastructure, not implementation",
    "You want to monitor employee usage — this creates visibility through trust, not surveillance",
    "You need a quick fix — this builds lasting infrastructure, not a temporary bump",
    "Leadership won't champion the change — this accelerates willing organisations, it doesn't fix resistant ones",
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="py-6 px-6 lg:px-12 flex justify-between items-center border-b border-gray-100">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center gap-3 cursor-pointer">
            <img 
              src={logoImage} 
              alt="Build Moat" 
              className="h-8 w-auto"
              data-testid="image-logo"
            />
            <span className="text-2xl font-bold tracking-tight">
              Build Moat
            </span>
          </div>
        </Link>
        <Button 
          onClick={scrollToWaitlist}
          variant="outline"
          className="hidden sm:flex"
          data-testid="button-header-cta"
        >
          Join Waitlist
        </Button>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section 
          className="px-4 py-20 md:py-28 text-white relative"
          style={{
            backgroundImage: `url(${heroBgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <p className="text-sm uppercase tracking-[0.2em] text-white/60 mb-6" data-testid="text-badge">
              JANUARY 2026 PILOTS
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight" data-testid="text-hero-title">
              Prove AI adoption ROI before your <em className="not-italic text-gray-400">Q2 budget review.</em>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
              Your AI tools are deployed. Adoption metrics aren't moving. CFOs are reviewing every AI investment that can't show outcomes by mid-year. In 30 days, we'll give you the adoption velocity data, governance signals, and scaling playbook you need to survive the cut.
            </p>

            <p className="text-base text-white/60 mb-12 max-w-xl mx-auto">
              No new tools. No employee surveillance. Just the human-layer infrastructure that makes AI usage visible, governed, and defensible.
            </p>

            <div className="flex flex-col items-center gap-4">
              <Button 
                onClick={scrollToWaitlist}
                size="lg"
                className="px-8 py-6 text-base font-semibold"
                data-testid="button-hero-cta"
              >
                Join the Waitlist
              </Button>
              <span className="text-sm text-white/60">Limited to 5 pilot organisations this quarter</span>
            </div>
          </div>
        </section>

        {/* Reality Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              The Reality
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-6 leading-tight">
              Adoption is invisible. That's why it's vulnerable.
            </h2>
            <p className="text-lg text-gray-600 text-center mb-4 max-w-2xl mx-auto">
              Most teams are experimenting in isolation. Leadership sees deployment dashboards, but nobody sees behaviour change. People learn alone, fail alone, and quietly give up alone — while shadow AI proliferates outside your governance frameworks.
            </p>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto font-medium">
              The problem isn't your tools. It's that you have no adoption infrastructure — no way to see what's working, who's leading, where resistance sits, or whether usage is compliant.
            </p>

            <div className="max-w-2xl mx-auto space-y-3">
              {realityItems.map((item, i) => (
                <div 
                  key={i}
                  className="flex items-start gap-4 p-4 bg-white border-l-2 border-gray-300"
                  data-testid={`reality-item-${i}`}
                >
                  <span className="text-gray-400 font-bold">→</span>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <SectionCTA scrollToWaitlist={scrollToWaitlist} />
          </div>
        </section>

        {/* The Shift Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              The Shift
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 leading-tight">
              From fragile adoption to governed scale.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              The enterprises scaling AI in 2026 aren't just tracking usage — they're building human-layer governance: the champion networks, learning loops, and behavioural signals that make adoption visible, auditable, and defensible.
            </p>
            <p className="text-xl text-black font-semibold">
              This pilot builds that infrastructure in 30 days.
            </p>

            <SectionCTA scrollToWaitlist={scrollToWaitlist} />
          </div>
        </section>

        {/* Three Pillars Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              The Approach
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12 leading-tight">
              Three shifts that create adoption intelligence.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map((pillar, i) => (
                <div 
                  key={i}
                  className="bg-white p-8 border-t-4 border-black"
                  data-testid={`pillar-card-${i}`}
                >
                  <div className="text-4xl mb-4">{pillar.icon}</div>
                  <h3 className="text-2xl font-bold text-black mb-4">{pillar.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>

            <SectionCTA scrollToWaitlist={scrollToWaitlist} />
          </div>
        </section>

        {/* What's Different Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-black text-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60 mb-4 text-center">
              What's Different
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 leading-tight">
              This isn't training. It's adoption infrastructure.
            </h2>

            <div className="border border-white/20 overflow-hidden">
              <div className="grid grid-cols-2">
                <div className="bg-white/5 p-4 text-center font-semibold uppercase tracking-wider text-sm text-white/60 border-b border-white/20">
                  Traditional Approach
                </div>
                <div className="bg-white/10 p-4 text-center font-semibold uppercase tracking-wider text-sm text-white border-b border-white/20">
                  30-Day Pilot
                </div>
              </div>
              {comparisons.map((row, i) => (
                <div key={i} className="grid grid-cols-2" data-testid={`comparison-row-${i}`}>
                  <div className="p-4 text-white/60 border-b border-white/10 bg-white/5">{row.old}</div>
                  <div className="p-4 text-white border-b border-white/10 bg-white/10">{row.new}</div>
                </div>
              ))}
            </div>

            <SectionCTA variant="outline" scrollToWaitlist={scrollToWaitlist} />
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              How It Works
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-4 leading-tight">
              Four weeks. Measurable outcomes. Scaling playbook.
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12">
              Each week builds on the last. You'll have facilitated sessions plus async support throughout. By Week 4, you'll have the data and infrastructure to justify continued investment.
            </p>

            <div className="relative pl-8 border-l-2 border-black space-y-8">
              {timeline.map((item, i) => (
                <div key={i} className="relative" data-testid={`timeline-item-${i}`}>
                  <div className="absolute -left-[41px] top-2 w-4 h-4 bg-black rounded-full border-4 border-white" />
                  <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-2">{item.week}</p>
                  <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, j) => (
                      <span key={j} className="px-3 py-1 bg-gray-100 border border-gray-200 text-sm text-gray-600">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <SectionCTA scrollToWaitlist={scrollToWaitlist} />
          </div>
        </section>

        {/* What You Get Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              What You Get
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12 leading-tight">
              Deliverables built for CFO scrutiny.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {outcomes.map((outcome, i) => (
                <div 
                  key={i}
                  className="flex gap-4 p-6 bg-white border-l-4 border-black"
                  data-testid={`outcome-card-${i}`}
                >
                  <span className="text-black text-xl flex-shrink-0">◆</span>
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-2">{outcome.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{outcome.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <SectionCTA scrollToWaitlist={scrollToWaitlist} />
          </div>
        </section>

        {/* The Outcome Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              The Outcome
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-6 leading-tight">
              From pilot to production case in 30 days.
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12">
              The question every AI initiative faces in 2026:
            </p>

            <div className="border border-gray-200 overflow-hidden mb-12">
              <div className="grid grid-cols-2">
                <div className="bg-gray-100 p-4 font-semibold text-sm uppercase tracking-wider text-gray-600 border-b border-gray-200">
                  Question CFOs Are Asking
                </div>
                <div className="bg-black p-4 font-semibold text-sm uppercase tracking-wider text-white border-b border-gray-200">
                  What This Pilot Delivers
                </div>
              </div>
              {cfoQuestions.map((row, i) => (
                <div key={i} className="grid grid-cols-2" data-testid={`cfo-row-${i}`}>
                  <div className="p-4 text-gray-700 border-b border-gray-100 bg-white">{row.question}</div>
                  <div className="p-4 text-white border-b border-gray-800 bg-gray-900">{row.answer}</div>
                </div>
              ))}
            </div>

            <p className="text-lg text-gray-700 text-center font-medium">
              You're not proving a tool works. You're proving your organisation can adopt AI at scale, safely, with measurable outcomes.
            </p>

            <SectionCTA scrollToWaitlist={scrollToWaitlist} />
          </div>
        </section>

        {/* Facilitator Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-black text-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60 mb-4 text-center">
              Your Facilitator
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 leading-tight">
              Built by someone who's lived the adoption gap.
            </h2>

            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="flex-shrink-0">
                <img 
                  src={founderImage} 
                  alt="Emeka Ogbonnaya" 
                  className="w-40 h-40 md:w-48 md:h-48 object-cover grayscale"
                  data-testid="image-founder"
                />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2">Emeka Ogbonnaya</h3>
                <p className="text-white/60 mb-4">Founder of BuildMoat · Creator of the MOAT Framework</p>
                <p className="text-white/80 leading-relaxed mb-4">
                  15+ years leading technology transformation across Accenture, Mastercard, BMO Capital Markets, MUFG, and the Bank of England. I've watched adoption fail inside organisations with unlimited budgets — and succeed inside teams with nothing but shared purpose.
                </p>
                <p className="text-white/80 leading-relaxed mb-6">
                  I built two local communities that outlasted every formal initiative around them. That experience crystallised a conviction: sustainable advantage comes from human infrastructure, not just technology investment.
                </p>
                <a 
                  href="https://www.linkedin.com/in/emeka-ogbonnaya/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors"
                  data-testid="link-founder-linkedin"
                >
                  <SiLinkedin className="w-5 h-5" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>

            <SectionCTA variant="outline" scrollToWaitlist={scrollToWaitlist} />
          </div>
        </section>

        {/* Is This For You Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              Is This For You?
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12 leading-tight">
              The pilot works best when...
            </h2>

            <div className="space-y-3 mb-8">
              {audiencePositive.map((item, i) => (
                <div 
                  key={i}
                  className="flex items-start gap-3 p-4 bg-green-50 border-l-2 border-green-500"
                  data-testid={`audience-positive-${i}`}
                >
                  <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
            
            <div className="space-y-3">
              {audienceNegative.map((item, i) => (
                <div 
                  key={i}
                  className="flex items-start gap-3 p-4 bg-red-50 border-l-2 border-red-400"
                  data-testid={`audience-negative-${i}`}
                >
                  <X className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <SectionCTA scrollToWaitlist={scrollToWaitlist} />
          </div>
        </section>

        {/* CTA Section */}
        <section 
          ref={waitlistRef}
          id="waitlist"
          className="py-20 md:py-28 px-6 lg:px-12 bg-black text-white"
        >
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60 mb-4">
              January 2026
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Prove adoption ROI before the <em className="not-italic text-gray-400">budget axe falls.</em>
            </h2>
            <p className="text-lg text-white/70 mb-10">
              We're running five 30-day pilots this quarter with financial services organisations facing Q2 pressure. Join the waitlist to secure your slot.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center gap-4" data-testid="success-message">
                <CheckCircle2 className="h-16 w-16 text-white" />
                <h3 className="text-2xl font-bold">You're on the list</h3>
                <p className="text-white/70">
                  We'll be in touch within 48 hours to discuss fit.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto mb-6" data-testid="form-waitlist">
                <Input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-14"
                  data-testid="input-name"
                />
                <Input
                  type="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-14"
                  data-testid="input-email"
                />
                <Input
                  type="text"
                  placeholder="Organisation"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-14"
                  data-testid="input-company"
                />
                <Button
                  type="submit"
                  disabled={waitlistMutation.isPending || !email}
                  size="lg"
                  className="w-full h-14 text-base font-semibold"
                  data-testid="button-submit"
                >
                  {waitlistMutation.isPending ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    "Join the Waitlist"
                  )}
                </Button>
              </form>
            )}
            
            {!submitted && (
              <>
                <p className="text-sm text-white/60 mb-4">
                  30-day pilot · Pricing released to waitlist first
                </p>
                <p className="text-sm text-white/50 italic">
                  "If it cannot survive a basic unit economics review, it will be cut, regardless of hype." — The CFO mandate defining 2026 AI investment.
                </p>
              </>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img 
              src={logoImage} 
              alt="Build Moat" 
              className="h-6 w-auto"
            />
            <span className="text-xl font-bold">Build Moat</span>
          </div>
          <p className="text-gray-600 mb-6">
            Building community-powered competitive advantage in the AI era.
          </p>
          <div className="flex justify-center gap-8 flex-wrap">
            <Link href="/">
              <span className="text-sm text-gray-500 hover:text-black transition-colors cursor-pointer">Home</span>
            </Link>
            <Link href="/services">
              <span className="text-sm text-gray-500 hover:text-black transition-colors cursor-pointer">Services</span>
            </Link>
            <a 
              href="https://www.linkedin.com/company/buildmoat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-black transition-colors"
            >
              LinkedIn
            </a>
            <Link href="/contact">
              <span className="text-sm text-gray-500 hover:text-black transition-colors cursor-pointer">Contact</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
