import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Loader2, Check, X } from "lucide-react";
import { Link } from "wouter";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';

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
    "Champions exist but aren't recognised or connected",
    "Wins happen but nobody outside the team knows",
    "Failures happen but nobody learns from them",
    "Usage metrics exist but don't show behaviour change",
  ];

  const pillars = [
    { icon: "◎", title: "Visible", description: "Everyone sees progress, not just leadership. Wins are shared. Momentum becomes tangible. Teams know they're part of something moving." },
    { icon: "◈", title: "Social", description: "Teams learn together, not in isolation. Peer champions emerge. Knowledge spreads through trust. Failure becomes safe to share." },
    { icon: "◇", title: "Measurable", description: "Clear metrics that show real movement. Not just logins. Behaviour change. Use cases documented. A baseline you can build on." },
  ];

  const comparisons = [
    { old: "Training sessions", new: "Peer learning loops" },
    { old: "Usage dashboards", new: "Wins boards (celebration, not surveillance)" },
    { old: "IT-led rollout", new: "Champion-led adoption" },
    { old: "Measure logins", new: "Measure behaviour change" },
    { old: "One-off event", new: "30-day system" },
    { old: "Top-down mandate", new: "Bottom-up momentum" },
  ];

  const timeline = [
    { week: "Week 0: Setup", title: "Before we begin", description: "Baseline diagnostic. Identify 3-5 pilot teams. Select 2-3 champions per team. Define what \"adoption\" looks like for your tools.", tags: ["Diagnostic", "Team selection", "Champion identification"] },
    { week: "Week 1: Visibility", title: "Make progress visible", description: "Launch a simple wins board. Daily prompts surface what's working. First team showcase. Champions trained to spot and amplify wins.", tags: ["Wins board", "First showcase", "Champion training"] },
    { week: "Week 2: Social Learning", title: "Connect the dots", description: "Peer pairing matches experienced users with curious ones. First failure forum normalises learning from mistakes. Cross-team sharing begins.", tags: ["Peer pairing", "Failure forum", "Cross-team sharing"] },
    { week: "Week 3: Momentum", title: "Build on what's working", description: "Team challenges create friendly competition. \"Teach one thing\" sessions turn users into teachers. Organic leaders emerge.", tags: ["Team challenges", "Teach sessions", "Leader identification"] },
    { week: "Week 4: Handoff", title: "Measure and scale", description: "Final diagnostic compared to baseline. Document what worked. Champion network formalised. Playbook for scaling to other teams.", tags: ["Final diagnostic", "Playbook", "Scale planning"] },
  ];

  const outcomes = [
    { title: "Before/After Diagnostic", description: "Clear measurement across four dimensions so you can see what moved and by how much." },
    { title: "Champion Toolkit", description: "Templates, prompts, and rituals your internal champions can use long after the pilot ends." },
    { title: "Documented Use Cases", description: "Real examples from your teams, in your context. Not generic training materials." },
    { title: "Scaling Playbook", description: "What worked, what didn't, and how to roll it out to other teams." },
    { title: "Weekly Facilitation", description: "Four BuildMoat-led sessions (60-90 mins each) to drive the process." },
    { title: "Async Support", description: "Slack or Teams channel access throughout for questions and troubleshooting." },
  ];

  const audiencePositive = [
    "AI tools are already deployed",
    "Adoption is below expectations",
    "You can identify 3-5 pilot teams",
    "Leadership supports peer-driven approach",
  ];

  const audienceNegative = [
    "You haven't deployed AI tools yet",
    "You want to monitor employee usage",
    "You need a quick fix, not a system",
    "Leadership won't champion the change",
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
        <section className="px-4 py-20 md:py-28 bg-black text-white">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-white/60 mb-6" data-testid="text-badge">
              JANUARY 2026 PILOTS
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight" data-testid="text-hero-title">
              Make AI adoption <em className="not-italic text-gray-400">visible, social, and measurable.</em>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
              Your AI tools are deployed. Adoption is still fragile. In 30 days, we'll change that. No new tools. No employee monitoring.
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
              If AI is already live but adoption still feels fragile, that's normal.
            </h2>
            <p className="text-lg text-gray-600 text-center mb-4 max-w-2xl mx-auto">
              Most teams are experimenting in isolation. Leadership sees dashboards, but nobody sees progress. People learn alone, fail alone, and quietly give up alone.
            </p>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              The problem isn't your tools. It's that adoption is invisible, isolated, and unmeasured in ways that matter.
            </p>

            <div className="max-w-xl mx-auto space-y-3">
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
          </div>
        </section>

        {/* Three Pillars Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              The Approach
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12 leading-tight">
              Three shifts in 30 days.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map((pillar, i) => (
                <div 
                  key={i}
                  className="bg-gray-50 p-8 border-t-4 border-black text-center"
                  data-testid={`pillar-card-${i}`}
                >
                  <div className="text-4xl mb-4">{pillar.icon}</div>
                  <h3 className="text-2xl font-bold text-black mb-4">{pillar.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's Different Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-black text-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60 mb-4 text-center">
              What's Different
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 leading-tight">
              This isn't training. It's a system.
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
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              How It Works
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-4 leading-tight">
              Four weeks. Clear structure. Real movement.
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12">
              Each week builds on the last. You'll have facilitated sessions plus async support throughout.
            </p>

            <div className="relative pl-8 border-l-2 border-black space-y-8">
              {timeline.map((item, i) => (
                <div key={i} className="relative" data-testid={`timeline-item-${i}`}>
                  <div className="absolute -left-[41px] top-2 w-4 h-4 bg-black rounded-full border-4 border-gray-50" />
                  <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-2">{item.week}</p>
                  <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, j) => (
                      <span key={j} className="px-3 py-1 bg-white border border-gray-200 text-sm text-gray-600">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What You Get Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">
              What You Get
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12 leading-tight">
              Deliverables and outcomes.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {outcomes.map((outcome, i) => (
                <div 
                  key={i}
                  className="flex gap-4 p-6 bg-gray-50 border-l-4 border-black"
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {audiencePositive.map((item, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-3 p-4 bg-green-50 border-l-2 border-green-500"
                  data-testid={`audience-positive-${i}`}
                >
                  <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
              {audienceNegative.map((item, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-3 p-4 bg-red-50 border-l-2 border-red-400"
                  data-testid={`audience-negative-${i}`}
                >
                  <X className="h-5 w-5 text-red-500 flex-shrink-0" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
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
              Ready to make AI adoption <em className="not-italic text-gray-400">stick?</em>
            </h2>
            <p className="text-lg text-white/70 mb-10">
              We're running a small number of 30-day pilots this quarter. Join the waitlist to be first in line.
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
                  required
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
                  disabled={waitlistMutation.isPending || !email || !name}
                  size="lg"
                  className="w-full h-14 text-base font-semibold"
                  data-testid="button-submit"
                >
                  {waitlistMutation.isPending ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    "Join Waitlist"
                  )}
                </Button>
              </form>
            )}
            
            {!submitted && (
              <p className="text-sm text-white/50 mb-8">
                We'll be in touch within 48 hours to discuss fit.
              </p>
            )}

            <div className="flex justify-center gap-8 pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">30</div>
                <div className="text-sm text-white/50 uppercase tracking-wider">Days</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">4</div>
                <div className="text-sm text-white/50 uppercase tracking-wider">Sessions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">5</div>
                <div className="text-sm text-white/50 uppercase tracking-wider">Pilots This Quarter</div>
              </div>
            </div>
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
          <p className="text-gray-600 mb-4">
            Community-powered competitive advantage in the AI era.
          </p>
          <p className="text-sm text-gray-400">
            © 2026 BuildMoat. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
