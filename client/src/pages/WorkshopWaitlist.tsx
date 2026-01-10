import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { SiLinkedin } from "react-icons/si";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';
import founderImage from '@assets/Emeka.profile_1764187932394.png';
import heroBgImage from '@assets/pexels-giuseppe-didio-64079575-8168570_1768089385084.jpg';

export default function WorkshopWaitlist() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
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
      setRole("");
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
      role: role || undefined,
      source: "workshop-jan-2026" 
    });
  };

  const scrollToWaitlist = () => {
    waitlistRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const SectionCTA = ({ variant = "default" }: { variant?: "default" | "outline" }) => (
    <div className="flex justify-center mt-12">
      <Button 
        onClick={scrollToWaitlist}
        variant={variant}
        size="lg"
        className="px-8"
        data-testid="button-section-cta"
      >
        Join the Waitlist
      </Button>
    </div>
  );

  const problemCards = [
    { stat: "15%", title: "The Consumption Gap", description: "Enterprise AI sits underused because teams default to familiar workflows. Meanwhile, CFOs are applying unit economics reviews to every AI investment. If adoption metrics don't move by Q2, your initiative gets cut." },
    { stat: "↓", title: "Middle Manager Freeze", description: "The human layer between exec mandate and frontline execution is where AI dies. Fear, unclear incentives, and change fatigue create passive resistance that no technology upgrade can fix." },
    { stat: "⚠", title: "Shadow AI Risk", description: "While official tools gather dust, employees adopt consumer AI outside your governance frameworks. You're exposed on compliance, security, and auditability — and regulators are watching." },
    { stat: "∞", title: "Pilot Purgatory", description: "Innovation teams demo AI successfully in the lab. But 2026 is the year pilots either scale into production or get killed. \"Experimentation budgets\" are being cut across the industry." },
  ];

  const moatCards = [
    { letter: "M", title: "Mission Alignment", tagline: "\"People don't adopt tools. They adopt purpose.\"", description: "Align AI to measurable outcomes for teams, not abstract transformation goals. When the \"why\" connects to workflow ROI, usage follows — and you can measure it." },
    { letter: "O", title: "Organic Leadership", tagline: "\"Champions spread adoption faster than mandates — and create natural oversight.\"", description: "Develop credible peer champions who teach, model, and troubleshoot in the flow of work. Champions aren't just adoption accelerators; they're your first line of governance." },
    { letter: "A", title: "Authentic Engagement", tagline: "\"Adoption happens through shared practice. Shared practice creates visibility.\"", description: "Create spaces for people to share prompts, workflows, failures, and wins. Every interaction generates adoption intelligence — what's working, what's stuck, where shadow AI is emerging." },
    { letter: "T", title: "Tribal Identity", tagline: "\"When AI becomes 'how we work,' governance becomes culture.\"", description: "Build shared language, rituals, recognition, and accountability around responsible usage. Compliance stops being enforcement and becomes identity." },
  ];

  const personas = [
    { icon: "AI", title: "Heads of AI", description: "Facing board pressure to show ROI on AI investments by Q2. Need adoption velocity metrics, not just deployment metrics." },
    { icon: "Δ", title: "Directors of Change", description: "Fighting culture inertia with shrinking \"experimentation\" budgets. Need to prove adoption impact before the next budget review." },
    { icon: "⚙", title: "VP Operations", description: "Concerned about error liability, black box risks, and scaling AI agents without losing operational control. Need human-layer oversight that doesn't slow deployment." },
    { icon: "◇", title: "Heads of Innovation", description: "Stuck in pilot purgatory while the organisation consolidates to fewer vendors. Need to prove your pilots deserve production investment." },
    { icon: "⊘", title: "Risk Leads", description: "Navigating EU AI Act compliance, PII exposure, and shadow AI proliferation. Need adoption infrastructure that creates auditability, not just engagement." },
  ];

  const outcomes = [
    { num: "01", title: "Adoption Bottleneck Diagnostic", description: "Pinpoint exactly where adoption breaks: incentives, trust, workflow friction, governance gaps, or capability. Leave with a scored assessment you can present to leadership." },
    { num: "02", title: "MOAT Framework Applied to Your Context", description: "Hands-on exercises to translate each pillar into your organisation's specific workflows — compliance automation, finance AI, or operational agents." },
    { num: "03", title: "Human-Layer Governance Blueprint", description: "Design your champions model, escalation pathways, and community signals that create the audit trails and oversight your Risk and Compliance teams require." },
    { num: "04", title: "90-Day Adoption Plan with ROI Milestones", description: "Prioritised implementation steps with specific metrics: adoption velocity, time-to-competency, shadow AI reduction, workflow completion rates. Built for CFO scrutiny." },
    { num: "05", title: "Peer Network of Leaders in Financial Services", description: "A working cohort dealing with the same adoption, governance, and budget pressures. Cross-organisation learning that continues after the workshop." },
    { num: "06", title: "Responsible AI Usage Toolkit", description: "Practical templates for policy, permissions, and monitoring that reduce compliance exposure and make adoption defensible to regulators." },
  ];

  const cfoQuestions = [
    { question: "Does this show ROI by Q2/Q3?", answer: "90-day plan with measurable adoption milestones" },
    { question: "Does this reduce risk or create new headaches?", answer: "Human-layer governance that enables scale" },
    { question: "Does this fit our \"fewer vendors\" strategy?", answer: "Adoption layer for your existing AI investments" },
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
              JANUARY 2026 — LIMITED SEATS
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight" data-testid="text-hero-title">
              If your AI adoption metrics don't move by Q2, your budget and credibility are at risk.
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
              68% of CEOs are increasing AI budgets in 2026. But CFOs are cutting every initiative that can't show measurable outcomes by Q2. The BuildMoat Workshop gives you the adoption infrastructure that turns AI shelfware into auditable, governed, scalable usage.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white/40 rounded-full"></span>
                3-hour workshop
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white/40 rounded-full"></span>
                15 financial services leaders
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white/40 rounded-full"></span>
                Pricing released to waitlist first
              </span>
            </div>

            <div className="flex flex-col items-center gap-4">
              <Button 
                onClick={scrollToWaitlist}
                size="lg"
                className="px-8 py-6 text-base font-semibold"
                data-testid="button-hero-cta"
              >
                Join the Waitlist
              </Button>
              <span className="text-sm text-white/60">Be first to access the January cohort</span>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              The Problem
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-12 leading-tight">
              You funded the technology. Nobody funded the adoption layer.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {problemCards.map((card, i) => (
                <div 
                  key={i}
                  className="bg-white p-8 border border-gray-200 hover:border-gray-400 transition-colors"
                  data-testid={`problem-card-${i}`}
                >
                  <div className="text-4xl font-bold text-black mb-2">{card.stat}</div>
                  <h3 className="text-lg font-semibold text-black mb-3">{card.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{card.description}</p>
                </div>
              ))}
            </div>

            <SectionCTA />
          </div>
        </section>

        {/* The Shift Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              The Shift
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-6 leading-tight">
              2026 changed the rules. Adoption is now a governance problem.
            </h2>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl">
              Enterprises can no longer scale AI agents without tracing every action, managing permissions, and ensuring auditability. The missing layer isn't technology — it's the human infrastructure that makes AI usage visible, governed, and defensible.
            </p>

            <div className="bg-gray-50 border border-gray-200 p-8 md:p-12 mb-8">
              <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-center">
                <span className="text-xl md:text-2xl font-bold text-black">AI at Scale</span>
                <span className="text-2xl text-gray-400">=</span>
                <span className="text-xl md:text-2xl font-bold text-black">Technology</span>
                <span className="text-2xl text-gray-400">+</span>
                <span className="text-xl md:text-2xl font-bold text-black">Operating Model</span>
                <span className="text-2xl text-gray-400">+</span>
                <span className="text-xl md:text-2xl font-bold text-gray-500 italic">Human-Layer Governance</span>
              </div>
            </div>

            <p className="text-base text-gray-600 max-w-3xl mx-auto text-center">
              Community-driven adoption isn't soft. It's how you create the audit trails, champion networks, and behavioural telemetry that compliance and operations require.
            </p>

            <SectionCTA />
          </div>
        </section>

        {/* MOAT Framework Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-black text-white">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60 mb-4">
              The Framework
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              The MOAT Framework
            </h2>
            <p className="text-lg text-white/70 mb-12 max-w-2xl">
              Four pillars that turn scattered AI usage into governed, scalable adoption.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {moatCards.map((card, i) => (
                <div 
                  key={i}
                  className="bg-white/5 p-8 border border-white/10 hover:border-white/30 transition-colors"
                  data-testid={`moat-card-${i}`}
                >
                  <div className="text-5xl font-bold text-white/30 mb-2">{card.letter}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">{card.title}</h3>
                  <p className="text-sm italic text-white/70 mb-4">{card.tagline}</p>
                  <p className="text-sm text-white/60 leading-relaxed">{card.description}</p>
                </div>
              ))}
            </div>

            <SectionCTA variant="outline" />
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              Your Facilitator
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-12 leading-tight text-center">
              Built by someone who's seen competitive advantage erode.
            </h2>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 mx-auto md:mx-0">
                <img 
                  src={founderImage} 
                  alt="Emeka Ogbonnaya" 
                  className="w-48 h-48 object-cover grayscale"
                  data-testid="image-founder"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-black mb-2">Emeka Ogbonnaya</h3>
                <p className="text-gray-500 mb-4">Founder of BuildMoat · Creator of the MOAT Framework</p>
                
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    With over 15 years of experience across product, payments, and strategy at Accenture, Mastercard, BMO Capital Markets, MUFG, and the Bank of England, Emeka has seen first-hand how competitive advantage erodes. Features become commodities. AI accelerates the decline.
                  </p>
                  <p>
                    Alongside his corporate career, Emeka has built and led two local communities in England. This shaped a core conviction: sustainable advantage is not engineered top-down, it is built through trust, authenticity, and consistent human connection.
                  </p>
                  <p>
                    Today, his work focuses on helping enterprises protect and extend their AI investments by designing the human layer of transformation. He positions community not as an engagement tactic, but as operating infrastructure for scaling AI adoption and building durable competitive moats.
                  </p>
                </div>

                <a 
                  href="https://www.linkedin.com/in/emeka-ogbonnaya/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-6 text-black hover:text-gray-600 transition-colors font-medium"
                  data-testid="link-founder-linkedin"
                >
                  <SiLinkedin className="w-5 h-5" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            <SectionCTA />
          </div>
        </section>

        {/* Who Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              Who This Is For
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-12 leading-tight">
              Financial services leaders with AI budgets on the line.
            </h2>

            <div className="flex flex-col gap-4">
              {personas.map((persona, i) => (
                <div 
                  key={i}
                  className="flex items-start gap-6 p-6 bg-white border border-gray-200 hover:border-gray-400 transition-colors"
                  data-testid={`persona-${i}`}
                >
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0 bg-black text-white font-bold text-lg">
                    {persona.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-1">{persona.title}</h3>
                    <p className="text-base text-gray-600">{persona.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <SectionCTA />
          </div>
        </section>

        {/* Outcomes Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              What You'll Walk Away With
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-12 leading-tight">
              Measurable adoption infrastructure you can implement in 90 days.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {outcomes.map((outcome, i) => (
                <div 
                  key={i}
                  className="flex gap-5"
                  data-testid={`outcome-${i}`}
                >
                  <div className="text-3xl font-bold text-gray-300">{outcome.num}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-2">{outcome.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{outcome.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <SectionCTA />
          </div>
        </section>

        {/* The Outcome Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              The Outcome
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6 leading-tight">
              From shelfware to governed scale in one quarter.
            </h2>
            <p className="text-lg text-gray-600 mb-12">
              The enterprises getting AI funded in 2026 are answering three questions:
            </p>

            <div className="border border-gray-200 overflow-hidden mb-12">
              <div className="grid grid-cols-2">
                <div className="bg-gray-100 p-4 font-semibold text-sm uppercase tracking-wider text-gray-600 border-b border-gray-200">
                  Question CFOs Are Asking
                </div>
                <div className="bg-black p-4 font-semibold text-sm uppercase tracking-wider text-white border-b border-gray-200">
                  What BuildMoat Delivers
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
              You're not adding another tool. You're building the infrastructure that makes your current tools pay off.
            </p>

            <SectionCTA />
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
              Stop funding tools. Start funding <em className="not-italic text-gray-400">adoption infrastructure.</em>
            </h2>
            <p className="text-lg text-white/70 mb-4">
              Join the waitlist for the first BuildMoat Workshop cohort. Limited to 15 financial services leaders to ensure implementation depth and peer accountability.
            </p>
            <p className="text-base text-white/50 mb-10">
              3-hour workshop · Pricing released to waitlist first
            </p>

            {submitted ? (
              <div className="flex flex-col items-center gap-4" data-testid="success-message">
                <CheckCircle2 className="h-16 w-16 text-white" />
                <h3 className="text-2xl font-bold">You're on the list</h3>
                <p className="text-white/70">
                  Check your email for confirmation. We'll be in touch with details about the January workshop.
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
                  placeholder="Your role (e.g., Head of AI)"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-14"
                  data-testid="input-role"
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
              <p className="text-sm text-white/50 italic">
                "Tools without trained users = shelfware." — The consensus from every 2026 enterprise AI forecast.
              </p>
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
