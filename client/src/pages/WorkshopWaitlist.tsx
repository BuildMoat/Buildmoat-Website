import { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function WorkshopWaitlist() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const waitlistRef = useRef<HTMLElement>(null);
  const observerRefs = useRef<(HTMLElement | null)[]>([]);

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observerRefs.current.forEach(el => {
      if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: HTMLElement | null, index: number) => {
    observerRefs.current[index] = el;
  };

  const problemCards = [
    { stat: "15%", title: "The Consumption Gap", description: "Enterprise AI investments often sit underused because teams default to familiar workflows, even when the tools are available." },
    { stat: "↓", title: "Middle Manager Freeze", description: "The human layer between exec mandate and frontline execution is the real bottleneck. Fear, unclear incentives, and change fatigue create passive resistance." },
    { stat: "⚠", title: "Shadow AI Risk", description: "While official tools gather dust, employees adopt consumer AI outside governance frameworks—creating compliance exposure and security vulnerabilities." },
    { stat: "∞", title: "Pilot Purgatory", description: "Innovation teams successfully demo AI in the lab, but can't transition from lab to line. Pilots multiply, production deployments don't." },
  ];

  const moatCards = [
    { letter: "M", title: "Mission Alignment", tagline: "\"People don't adopt tools. They adopt purpose.\"", description: "Align AI to meaningful outcomes for teams, not abstract transformation goals. When the \"why\" is clear, usage follows." },
    { letter: "O", title: "Organic Leadership", tagline: "\"Champions spread adoption faster than mandates.\"", description: "Develop credible peer champions who teach, model, and troubleshoot in the flow of work. Trust moves faster than policy." },
    { letter: "A", title: "Authentic Engagement", tagline: "\"Adoption happens through shared practice.\"", description: "Create spaces for people to share prompts, workflows, failures, and wins. Engagement becomes participation, not consumption." },
    { letter: "T", title: "Tribal Identity", tagline: "\"Identity is when adoption becomes culture.\"", description: "Build shared language, rituals, recognition, and status around responsible usage. AI stops being \"a tool\" and becomes \"our way of working\"." },
  ];

  const personas = [
    { icon: "AI", title: "Heads of AI", description: "Struggling with 'shelfware shame' and proving ROI to the board" },
    { icon: "Δ", title: "Directors of Change", description: "Fighting culture inertia and change fatigue across the organisation" },
    { icon: "⚙", title: "VP Operations", description: "Concerned about error liability, black box risks, and operational safety" },
    { icon: "◇", title: "Heads of Innovation", description: "Stuck in pilot purgatory, unable to scale from lab to line" },
    { icon: "⊘", title: "Risk Leads", description: "Navigating PII exposure fears and EU AI Act compliance ambiguity" },
  ];

  const outcomes = [
    { num: "01", title: "AI Adoption Diagnostic", description: "Understand exactly where your adoption is breaking down—technology, process, or people." },
    { num: "02", title: "MOAT Framework Application", description: "Map the framework to your specific context with hands-on exercises and peer discussion." },
    { num: "03", title: "Community Infrastructure Blueprint", description: "Design the human systems that will drive sustainable AI adoption in your organisation." },
    { num: "04", title: "90-Day Action Plan", description: "Leave with prioritised next steps and measurable milestones to begin immediately." },
    { num: "05", title: "Peer Network Access", description: "Connect with other financial services leaders navigating the same challenges." },
    { num: "06", title: "Ethics & Governance Framework", description: "Practical tools for responsible AI adoption and EU AI Act readiness." },
  ];

  return (
    <div 
      className="min-h-screen text-[#E2E8F0]"
      style={{ 
        fontFamily: "'Instrument Sans', sans-serif",
        background: '#0A1628',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Instrument+Sans:wght@400;500;600;700&display=swap');
        
        .font-serif-display {
          font-family: 'DM Serif Display', serif;
        }
        
        .noise-overlay::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          opacity: 0.03;
          pointer-events: none;
          z-index: 1000;
        }
      `}</style>

      <div className="noise-overlay">
        {/* Header */}
        <header 
          className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 lg:px-16 py-6"
          style={{ background: 'linear-gradient(to bottom, #0A1628 0%, transparent 100%)' }}
        >
          <Link href="/" data-testid="link-home">
            <span className="font-serif-display text-2xl text-[#F8F6F1] cursor-pointer tracking-tight">
              Build<span style={{ color: '#C9A227' }}>Moat</span>
            </span>
          </Link>
          <button 
            onClick={scrollToWaitlist}
            className="px-6 py-3 border font-semibold text-sm uppercase tracking-widest transition-all duration-300 hover:text-[#0A1628]"
            style={{ 
              borderColor: '#C9A227', 
              color: '#C9A227',
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#C9A227';
              e.currentTarget.style.color = '#0A1628';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#C9A227';
            }}
            data-testid="button-header-cta"
          >
            Join Waitlist
          </button>
        </header>

        {/* Hero Section */}
        <section 
          className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-32 pb-16 relative"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, #1A2F4A 0%, #0A1628 70%)' }}
        >
          <div 
            className="absolute bottom-0 left-0 right-0 h-48"
            style={{ background: 'linear-gradient(to bottom, transparent, #0A1628)' }}
          />
          
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-8"
            style={{ 
              background: 'rgba(201, 162, 39, 0.1)', 
              border: '1px solid rgba(201, 162, 39, 0.3)',
              color: '#C9A227' 
            }}
            data-testid="text-badge"
          >
            <span 
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: '#C9A227' }}
            />
            January 2026 — Limited Seats
          </div>

          <h1 
            className="font-serif-display text-4xl md:text-6xl lg:text-7xl font-normal leading-tight max-w-4xl mb-6 text-[#F8F6F1]"
            data-testid="text-hero-title"
          >
            Your AI tools are gathering <em style={{ color: '#C9A227' }}>digital dust.</em>
          </h1>

          <p 
            className="text-lg md:text-xl max-w-2xl mb-10"
            style={{ color: '#9CA3AF' }}
            data-testid="text-hero-subtitle"
          >
            Most organisations invest in AI, then watch adoption stall. The BuildMoat Workshop shows you how to build internal communities, champions, and rituals that make AI usage stick and scale safely.
          </p>

          <div className="flex flex-col items-center gap-4">
            <button 
              onClick={scrollToWaitlist}
              className="px-10 py-5 font-bold text-base uppercase tracking-widest transition-all duration-300 relative overflow-hidden group"
              style={{ background: '#C9A227', color: '#0A1628' }}
              data-testid="button-hero-cta"
            >
              <span className="relative z-10">Join the Waiting List</span>
            </button>
            <span className="text-sm" style={{ color: '#9CA3AF' }}>Be first to access the January cohort</span>
          </div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-widest" style={{ color: '#9CA3AF' }}>
            <span>Scroll</span>
            <div 
              className="w-px h-10"
              style={{ background: 'linear-gradient(to bottom, #C9A227, transparent)' }}
            />
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-24 md:py-32 px-6 lg:px-16" style={{ background: '#0A1628' }}>
          <span 
            className="text-xs font-semibold uppercase tracking-widest mb-6 block"
            style={{ color: '#C9A227' }}
          >
            The Problem
          </span>
          <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-[#F8F6F1] max-w-3xl mb-16 leading-tight">
            You invested in AI. Your people didn't.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl">
            {problemCards.map((card, i) => (
              <div 
                key={i}
                ref={(el) => addToRefs(el, i)}
                className="p-8 relative transition-all duration-400 group"
                style={{ 
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                  border: '1px solid rgba(255,255,255,0.06)'
                }}
                data-testid={`problem-card-${i}`}
              >
                <div 
                  className="absolute top-0 left-0 w-1 h-0 group-hover:h-full transition-all duration-400"
                  style={{ background: '#C9A227' }}
                />
                <div className="font-serif-display text-5xl mb-2" style={{ color: '#C9A227' }}>{card.stat}</div>
                <h3 className="text-lg font-semibold text-[#F8F6F1] mb-3">{card.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#9CA3AF' }}>{card.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Solution Section */}
        <section 
          className="py-24 md:py-32 px-6 lg:px-16"
          style={{ background: 'linear-gradient(180deg, #0A1628 0%, #132238 100%)' }}
        >
          <div className="max-w-6xl mx-auto">
            <span 
              className="text-xs font-semibold uppercase tracking-widest mb-6 block"
              style={{ color: '#C9A227' }}
            >
              The Solution
            </span>
            <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-[#F8F6F1] max-w-3xl mb-6 leading-tight">
              Technology won't create adoption. Internal community will.
            </h2>
            <p className="text-lg mb-16 max-w-2xl" style={{ color: '#9CA3AF' }}>
              AI adoption is a behaviour change problem. The winners build peer-led learning systems inside the organisation: trusted champions, shared practice, and clear governance.
            </p>

            <div 
              className="flex flex-wrap items-center justify-center gap-6 p-8 md:p-12 mb-16"
              style={{ background: 'rgba(201, 162, 39, 0.05)', border: '1px solid rgba(201, 162, 39, 0.15)' }}
            >
              <span className="font-serif-display text-xl md:text-2xl text-[#F8F6F1]">AI Adoption at Scale</span>
              <span className="text-2xl hidden md:block" style={{ color: '#9CA3AF' }}>=</span>
              <span className="font-serif-display text-xl md:text-2xl text-[#F8F6F1]">Technology</span>
              <span className="text-2xl hidden md:block" style={{ color: '#9CA3AF' }}>+</span>
              <span className="font-serif-display text-xl md:text-2xl text-[#F8F6F1]">Operating Model</span>
              <span className="text-2xl hidden md:block" style={{ color: '#9CA3AF' }}>+</span>
              <span className="font-serif-display text-xl md:text-2xl italic" style={{ color: '#C9A227' }}>Internal Community Infrastructure</span>
            </div>
          </div>
        </section>

        {/* MOAT Framework Section */}
        <section className="py-24 md:py-32 px-6 lg:px-16" style={{ background: '#132238' }}>
          <div className="max-w-6xl mx-auto">
            <span 
              className="text-xs font-semibold uppercase tracking-widest mb-6 block"
              style={{ color: '#C9A227' }}
            >
              The Framework
            </span>
            <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-[#F8F6F1] mb-4">
              The MOAT Framework
            </h2>
            <p className="text-lg mb-12 max-w-2xl" style={{ color: '#9CA3AF' }}>
              Four pillars of community-driven competitive advantage that compounds over time.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {moatCards.map((card, i) => (
                <div 
                  key={i}
                  ref={(el) => addToRefs(el, i + 4)}
                  className="p-8 relative overflow-hidden transition-all duration-400"
                  style={{ background: '#0A1628', border: '1px solid rgba(255,255,255,0.06)' }}
                  data-testid={`moat-card-${i}`}
                >
                  <div 
                    className="absolute top-0 right-0 w-24 h-24"
                    style={{ background: 'radial-gradient(circle at top right, rgba(201, 162, 39, 0.1), transparent 70%)' }}
                  />
                  <div className="font-serif-display text-6xl leading-none mb-2" style={{ color: '#C9A227', opacity: 0.9 }}>{card.letter}</div>
                  <h3 className="text-xl font-semibold text-[#F8F6F1] mb-2">{card.title}</h3>
                  <p className="font-serif-display italic text-base mb-4" style={{ color: '#E8C547', opacity: 0.9 }}>{card.tagline}</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#9CA3AF' }}>{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who Section */}
        <section className="py-24 md:py-32 px-6 lg:px-16" style={{ background: '#0A1628' }}>
          <div className="max-w-4xl mx-auto">
            <span 
              className="text-xs font-semibold uppercase tracking-widest mb-6 block"
              style={{ color: '#C9A227' }}
            >
              Who This Is For
            </span>
            <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-[#F8F6F1] mb-12 leading-tight">
              Financial services leaders who are tired of AI theatre.
            </h2>

            <div className="flex flex-col gap-4">
              {personas.map((persona, i) => (
                <div 
                  key={i}
                  ref={(el) => addToRefs(el, i + 8)}
                  className="flex items-start gap-6 p-6 transition-all duration-300 hover:border-l-2"
                  style={{ 
                    background: 'rgba(255,255,255,0.02)',
                    borderLeft: '2px solid transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(201, 162, 39, 0.05)';
                    e.currentTarget.style.borderLeftColor = '#C9A227';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                    e.currentTarget.style.borderLeftColor = 'transparent';
                  }}
                  data-testid={`persona-${i}`}
                >
                  <div 
                    className="w-12 h-12 flex items-center justify-center flex-shrink-0 font-serif-display text-xl"
                    style={{ background: 'rgba(201, 162, 39, 0.1)', color: '#C9A227' }}
                  >
                    {persona.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#F8F6F1] mb-1">{persona.title}</h3>
                    <p className="text-base" style={{ color: '#9CA3AF' }}>{persona.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes Section */}
        <section 
          className="py-24 md:py-32 px-6 lg:px-16"
          style={{ background: 'linear-gradient(180deg, #0A1628 0%, #132238 50%, #0A1628 100%)' }}
        >
          <div className="max-w-4xl mx-auto">
            <span 
              className="text-xs font-semibold uppercase tracking-widest mb-6 block"
              style={{ color: '#C9A227' }}
            >
              What You'll Walk Away With
            </span>
            <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-[#F8F6F1] mb-12 leading-tight">
              Clarity, frameworks, and a 90-day plan.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {outcomes.map((outcome, i) => (
                <div 
                  key={i}
                  ref={(el) => addToRefs(el, i + 13)}
                  className="flex gap-5"
                  data-testid={`outcome-${i}`}
                >
                  <div className="font-serif-display text-3xl" style={{ color: '#C9A227', opacity: 0.7 }}>{outcome.num}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#F8F6F1] mb-2">{outcome.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#9CA3AF' }}>{outcome.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section 
          ref={waitlistRef}
          id="waitlist"
          className="py-24 md:py-32 px-6 lg:px-16 text-center relative overflow-hidden"
          style={{ background: '#0A1628' }}
        >
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(201, 162, 39, 0.08) 0%, transparent 60%)' }}
          />
          
          <div className="relative max-w-2xl mx-auto">
            <span 
              className="text-xs font-semibold uppercase tracking-widest mb-6 block"
              style={{ color: '#C9A227' }}
            >
              January 2026
            </span>
            <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-[#F8F6F1] mb-6 leading-tight">
              Stop shipping tools. Start building <em style={{ color: '#C9A227' }}>tribes.</em>
            </h2>
            <p className="text-lg mb-10" style={{ color: '#9CA3AF' }}>
              Join the waiting list for the first BuildMoat Workshop cohort. Limited to 15 participants to ensure depth and peer connection.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center gap-4" data-testid="success-message">
                <CheckCircle2 className="h-16 w-16" style={{ color: '#C9A227' }} />
                <h3 className="text-2xl font-bold text-[#F8F6F1]">You're on the list</h3>
                <p style={{ color: '#9CA3AF' }}>
                  Check your email for confirmation. We'll be in touch with details about the January workshop.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto mb-6" data-testid="form-waitlist">
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-6 py-5 text-base transition-all duration-300 focus:outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#F8F6F1',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#C9A227';
                    e.currentTarget.style.background = 'rgba(201, 162, 39, 0.05)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }}
                  data-testid="input-name"
                />
                <input
                  type="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-6 py-5 text-base transition-all duration-300 focus:outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#F8F6F1',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#C9A227';
                    e.currentTarget.style.background = 'rgba(201, 162, 39, 0.05)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }}
                  data-testid="input-email"
                />
                <input
                  type="text"
                  placeholder="Your role (e.g., Head of AI)"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-6 py-5 text-base transition-all duration-300 focus:outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#F8F6F1',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#C9A227';
                    e.currentTarget.style.background = 'rgba(201, 162, 39, 0.05)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }}
                  data-testid="input-role"
                />
                <button
                  type="submit"
                  disabled={waitlistMutation.isPending || !email}
                  className="w-full px-8 py-5 font-bold text-base uppercase tracking-widest transition-all duration-300 disabled:opacity-50"
                  style={{ background: '#C9A227', color: '#0A1628' }}
                  data-testid="button-submit"
                >
                  {waitlistMutation.isPending ? (
                    <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                  ) : (
                    "Reserve My Seat"
                  )}
                </button>
              </form>
            )}
            
            {!submitted && (
              <p className="text-sm" style={{ color: '#9CA3AF' }}>
                £997 investment · No payment required to join waitlist
              </p>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer 
          className="py-16 px-6 text-center"
          style={{ background: '#0A1628', borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="font-serif-display text-2xl text-[#F8F6F1] mb-4">
            Build<span style={{ color: '#C9A227' }}>Moat</span>
          </div>
          <p className="text-base mb-8" style={{ color: '#9CA3AF' }}>
            Building community-powered competitive advantage in the AI era.
          </p>
          <div className="flex justify-center gap-8 mb-8 flex-wrap">
            <Link href="/">
              <span className="text-sm transition-colors duration-300 cursor-pointer hover:text-[#C9A227]" style={{ color: '#9CA3AF' }}>Home</span>
            </Link>
            <Link href="/services">
              <span className="text-sm transition-colors duration-300 cursor-pointer hover:text-[#C9A227]" style={{ color: '#9CA3AF' }}>Services</span>
            </Link>
            <a 
              href="https://www.linkedin.com/company/buildmoat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm transition-colors duration-300 hover:text-[#C9A227]"
              style={{ color: '#9CA3AF' }}
            >
              LinkedIn
            </a>
          </div>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © 2026 BuildMoat. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
