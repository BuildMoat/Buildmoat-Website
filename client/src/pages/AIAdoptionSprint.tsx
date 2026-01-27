import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Loader2, Users, Clock, MessageSquare, Zap } from "lucide-react";
import { Link } from "wouter";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';

export default function AIAdoptionSprint() {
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
        description: error.message || "Failed to register. Please try again.",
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
      source: "ai-adoption-sprint" 
    });
  };

  const scrollToWaitlist = () => {
    waitlistRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const personas = [
    "Change and transformation managers",
    "HR and people leaders",
    "Programme and delivery managers",
    "Operations leaders",
    "Internal or ex-consultants",
  ];

  const outcomes = [
    "Diagnose why AI adoption stalls in real organisations",
    "Identify champions, operators, and blockers",
    "Redesign one real workflow to be AI-native",
    "Design a credible 30-day AI adoption pilot",
    "Explain AI adoption challenges clearly to senior leaders",
  ];

  const sessions = [
    { num: "1", title: "Why AI Adoption Fails", description: "AI Consumption Gap, Middle Manager Freeze, Pilot Purgatory, and the patterns seen in almost every organisation." },
    { num: "2", title: "Champions & Workflow Design", description: "How to identify real champions, apply the Champion / Operator / Mentor model, and redesign one live workflow." },
    { num: "3", title: "Governance & Measurement", description: "Risk tiers, error-tolerant governance, and how to measure adoption, not vanity ROI." },
    { num: "4", title: "Exec Communication & Pilot Design", description: "How to talk to leaders without hype and present a defensible 30-day pilot." },
  ];

  const formatDetails = [
    { icon: Clock, text: "10 days total" },
    { icon: MessageSquare, text: "4 live sessions (90 mins each)" },
    { icon: Zap, text: "Structured async work between sessions" },
    { icon: Users, text: "Small, selective cohort (8–12 people)" },
  ];

  const notList = [
    "Not a technical AI course",
    "Not a prompt-engineering workshop",
    "Not a certification programme",
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="py-6 px-6 lg:px-12 flex justify-between items-center border-b border-gray-100">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center gap-3 cursor-pointer">
            <img 
              src={logoImage} 
              alt="BuildMoat" 
              className="h-8 w-auto"
              data-testid="image-logo"
            />
            <span className="text-2xl font-bold tracking-tight">
              BuildMoat
            </span>
          </div>
        </Link>
        <Button 
          onClick={scrollToWaitlist}
          variant="outline"
          className="hidden sm:flex"
          data-testid="button-header-cta"
        >
          Register Interest
        </Button>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-4 py-20 md:py-28 text-white bg-black">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-white/60 mb-6" data-testid="text-badge">
              Limited Places Available
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight" data-testid="text-hero-title">
              AI Adoption Sprint
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
              A 10-day practitioner sprint for experienced professionals
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg"
                  variant="outline"
                  className="px-8 py-6 text-base font-semibold border-white text-white hover:bg-white hover:text-black"
                  data-testid="button-discovery-call"
                >
                  Book a Call
                </Button>
              </a>
              <Button 
                onClick={scrollToWaitlist}
                size="lg"
                className="px-8 py-6 text-base font-semibold bg-white text-black hover:bg-gray-200"
                data-testid="button-hero-cta"
              >
                Register Interest
              </Button>
            </div>
          </div>
        </section>

        {/* What This Is Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              What This Is
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-8 leading-tight">
              Real organisational behaviour, not tools.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed max-w-3xl">
              The AI Adoption Sprint is a short, intensive programme designed for experienced professionals who want to operate credibly in AI transformation and adoption, without learning to code or becoming "the AI person".
            </p>
          </div>
        </section>

        {/* Who It's For Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              Who It's For
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-6 leading-tight">
              For people who understand how organisations work.
            </h2>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl">
              If you already understand how organisations work and want to apply that experience to AI adoption, this is for you.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {personas.map((persona, i) => (
                <div 
                  key={i}
                  className="p-6 border border-gray-200 bg-gray-50"
                  data-testid={`persona-card-${i}`}
                >
                  <p className="text-lg font-medium text-black">{persona}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-gray-500 italic">
              This is not for beginners, prompt hobbyists, or people looking for a certificate.
            </p>
          </div>
        </section>

        {/* What You'll Be Able To Do Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              After 10 Days
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-12 leading-tight">
              What you'll be able to do
            </h2>

            <div className="space-y-4">
              {outcomes.map((outcome, i) => (
                <div 
                  key={i}
                  className="flex items-start gap-4 p-6 bg-white border border-gray-200"
                  data-testid={`outcome-card-${i}`}
                >
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-black text-white font-bold text-sm">
                    {i + 1}
                  </div>
                  <p className="text-lg text-black">{outcome}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-lg text-gray-700 font-medium">
              You leave with confidence, language, and a practical framework you can reuse.
            </p>

            <div className="flex justify-center mt-12">
              <Button 
                onClick={scrollToWaitlist}
                size="lg"
                className="px-8"
                data-testid="button-section-cta-1"
              >
                Register Interest
              </Button>
            </div>
          </div>
        </section>

        {/* Format Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              Format
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-12 leading-tight">
              Practitioner-led, discussion-heavy
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {formatDetails.map((item, i) => (
                <div 
                  key={i}
                  className="p-6 border border-gray-200 bg-gray-50 text-center"
                  data-testid={`format-card-${i}`}
                >
                  <item.icon className="w-8 h-8 mx-auto mb-4 text-black" />
                  <p className="text-black font-medium">{item.text}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-lg text-gray-600">
              Total live time: ~6 hours
            </p>
          </div>
        </section>

        {/* Live Session Topics Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              Live Sessions
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-12 leading-tight">
              Four sessions. Real frameworks.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sessions.map((session, i) => (
                <div 
                  key={i}
                  className="p-8 bg-white border border-gray-200"
                  data-testid={`session-card-${i}`}
                >
                  <div className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-2">
                    Session {session.num}
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3">{session.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{session.description}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-12">
              <Button 
                onClick={scrollToWaitlist}
                size="lg"
                className="px-8"
                data-testid="button-section-cta-2"
              >
                Register Interest
              </Button>
            </div>
          </div>
        </section>

        {/* What This Is Not Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              What This Is Not
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-8 leading-tight">
              Operating credibility, not credentials.
            </h2>

            <div className="space-y-4 mb-8">
              {notList.map((item, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200"
                  data-testid={`not-item-${i}`}
                >
                  <div className="w-6 h-6 flex items-center justify-center text-gray-400 font-bold">
                    ✕
                  </div>
                  <p className="text-lg text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <p className="text-lg text-black font-medium">
              This is about operating credibility, not credentials.
            </p>
          </div>
        </section>

        {/* Investment Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              Investment
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
              £750–£1,000
            </h2>
            <p className="text-xl text-gray-600 mb-2">per participant</p>
            <p className="text-gray-500 mb-8">
              Limited places • Paid, selective cohort
            </p>
            <Button 
              onClick={scrollToWaitlist}
              size="lg"
              className="px-8 py-6 text-base"
              data-testid="button-investment-cta"
            >
              Register Interest
            </Button>
          </div>
        </section>

        {/* Registration Section */}
        <section 
          ref={waitlistRef}
          className="py-20 md:py-28 px-6 lg:px-12 bg-black text-white"
        >
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-register-title">
              Register Your Interest
            </h2>
            <p className="text-white/70 mb-8" data-testid="text-register-subtitle">
              Places are limited. Register now to be notified when the next cohort opens.
            </p>
            
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-8" data-testid="success-message">
                <CheckCircle2 className="h-16 w-16 text-green-400" />
                <h3 className="text-2xl font-semibold">You're registered!</h3>
                <p className="text-white/70">We'll be in touch with next steps.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-register">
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
                  placeholder="Company"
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
                    "Register Interest"
                  )}
                </Button>
              </form>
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
              alt="BuildMoat" 
              className="h-6 w-auto"
            />
            <span className="text-xl font-bold">BuildMoat</span>
          </div>
          <p className="text-gray-600 mb-6">
            Human infrastructure for AI adoption.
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
