import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Loader2 } from "lucide-react";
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

  const SectionCTA = ({ variant = "default" }: { variant?: "default" | "outline" }) => (
    <div className="flex justify-center mt-12">
      <Button 
        onClick={scrollToWaitlist}
        variant={variant}
        size="lg"
        className="px-8"
        data-testid="button-section-cta"
      >
        Register Now
      </Button>
    </div>
  );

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
          Register
        </Button>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-4 py-20 md:py-28 text-white bg-black">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-white/60 mb-6" data-testid="text-badge">
              [BADGE TEXT - e.g., "Limited Spots" or "Starting Soon"]
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight" data-testid="text-hero-title">
              AI Adoption Sprint
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
              [Hero subheadline - describe what the sprint is and who it's for]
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
                Register for Sprint
              </Button>
            </div>
          </div>
        </section>

        {/* Problem/Context Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              [Section Label]
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-12 leading-tight">
              [Problem or context headline]
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div 
                  key={i}
                  className="bg-white p-8 border border-gray-200 hover:border-gray-400 transition-colors"
                  data-testid={`feature-card-${i}`}
                >
                  <div className="text-4xl font-bold text-black mb-2">0{i}</div>
                  <h3 className="text-lg font-semibold text-black mb-3">[Feature/Benefit Title]</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">[Description of this feature or benefit]</p>
                </div>
              ))}
            </div>

            <SectionCTA />
          </div>
        </section>

        {/* What You Get Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              What You Get
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-12 leading-tight">
              [Deliverables headline]
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div 
                  key={i}
                  className="p-8 border border-gray-200 hover:border-gray-400 transition-colors"
                  data-testid={`deliverable-card-${i}`}
                >
                  <div className="text-2xl font-bold text-black mb-2">0{i}</div>
                  <h3 className="text-xl font-semibold text-black mb-3">[Deliverable Title]</h3>
                  <p className="text-gray-600 leading-relaxed">[Description of what they receive]</p>
                </div>
              ))}
            </div>

            <SectionCTA />
          </div>
        </section>

        {/* Who It's For Section */}
        <section className="py-20 md:py-28 px-6 lg:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
              Who It's For
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-3xl mb-12 leading-tight">
              [Target audience headline]
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div 
                  key={i}
                  className="bg-white p-8 border border-gray-200"
                  data-testid={`persona-card-${i}`}
                >
                  <h3 className="text-lg font-semibold text-black mb-3">[Role/Persona Title]</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">[Description of this persona and their challenges]</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Registration Section */}
        <section 
          ref={waitlistRef}
          className="py-20 md:py-28 px-6 lg:px-12 bg-black text-white"
        >
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-register-title">
              Register for AI Adoption Sprint
            </h2>
            <p className="text-white/70 mb-8" data-testid="text-register-subtitle">
              [Call to action description]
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
                    "Register Now"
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
