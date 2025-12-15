import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle2, Loader2, Eye, Users, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';

export default function PilotWaitlist() {
  const [email, setEmail] = useState("");
  const [heroEmail, setHeroEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [footerSubmitted, setFooterSubmitted] = useState(false);
  const { toast } = useToast();

  const waitlistMutation = useMutation({
    mutationFn: async (data: { email: string; source: string }) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      setHeroEmail("");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to join waitlist. Please try again.",
        variant: "destructive",
      });
    },
  });

  const footerWaitlistMutation = useMutation({
    mutationFn: async (data: { email: string; source: string }) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response.json();
    },
    onSuccess: () => {
      setFooterSubmitted(true);
      setEmail("");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to join waitlist. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroEmail) return;
    waitlistMutation.mutate({ email: heroEmail, source: "30-day-pilot-jan-2026" });
  };

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    footerWaitlistMutation.mutate({ email, source: "30-day-pilot-jan-2026" });
  };

  const benefits = [
    {
      icon: Eye,
      title: "Visible",
      description: "Everyone sees progress, not just leadership."
    },
    {
      icon: Users,
      title: "Social",
      description: "Teams learn together, not in isolation."
    },
    {
      icon: BarChart3,
      title: "Measurable",
      description: "Clear metrics that show real movement."
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Minimal Header with Logo */}
      <header className="py-6 px-6 lg:px-12">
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
      </header>
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-4 py-20 md:py-28 bg-black text-white">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-white/60 mb-6" data-testid="text-label">
              JANUARY 2026 — LIMITED AVAILABILITY
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight" data-testid="text-title">
              30-Day AI Adoption Pilot
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed" data-testid="text-subheadline">
              Make AI adoption visible, social, and measurable — without new tools or employee monitoring.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-4" data-testid="success-message">
                <CheckCircle2 className="h-12 w-12 text-white" />
                <h3 className="text-xl font-bold">You're on the list</h3>
                <p className="text-white/80">
                  Check your email for confirmation. We'll be in touch about the January pilot.
                </p>
              </div>
            ) : (
              <form onSubmit={handleHeroSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" data-testid="form-waitlist">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={heroEmail}
                  onChange={(e) => setHeroEmail(e.target.value)}
                  required
                  className="flex-1 h-14 px-6 rounded-none border-2 border-white bg-transparent text-white placeholder:text-white/50 text-lg focus:ring-0 focus:ring-offset-0 focus-visible:ring-0"
                  data-testid="input-email"
                />
                <Button
                  type="submit"
                  disabled={waitlistMutation.isPending || !heroEmail}
                  className="h-14 px-8 bg-white text-black rounded-none font-semibold text-lg hover:bg-white/90"
                  data-testid="button-submit"
                >
                  {waitlistMutation.isPending ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      Join Waitlist
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </section>

        {/* Problem Statement Section */}
        <section className="px-4 py-20 md:py-24">
          <div className="max-w-3xl mx-auto">
            <div className="text-lg text-black/70 leading-relaxed space-y-6" data-testid="text-problem-content">
              <p className="text-2xl md:text-3xl font-bold text-black leading-snug">
                If AI is already live in your organisation but adoption still feels fragile, that's normal.
              </p>
              <p className="text-xl text-black/80">
                Most teams are experimenting in isolation.
              </p>
            </div>
          </div>
        </section>

        {/* What We Do Section */}
        <section className="px-4 py-20 md:py-24 bg-black/[0.02]">
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-black/70 mb-8 text-center">
              In January, we're running a small number of 30-day pilots to make AI adoption:
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-black text-white p-8 text-center" data-testid={`benefit-${index}`}>
                  <benefit.icon className="h-10 w-10 mx-auto mb-4 text-white/80" />
                  <p className="text-2xl font-bold mb-2">{benefit.title}</p>
                  <p className="text-white/70 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center space-y-4">
              <p className="text-lg text-black/70">
                No new tools. No employee monitoring.
              </p>
              <p className="text-xl font-bold text-black">
                Clear movement in 30 days.
              </p>
            </div>
          </div>
        </section>

        {/* Social Proof / Trust Section */}
        <section className="px-4 py-16 md:py-20">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-lg text-black/60 italic">
              "Perfect for organisations where AI tools have been deployed but behavioural change hasn't followed."
            </p>
          </div>
        </section>
      </main>

      {/* CTA Footer */}
      <footer className="bg-black text-white py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-footer-cta-title">
            Interested in the January Pilot?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            We're running a small number of pilots as the year resets. Get in touch to secure your spot.
          </p>

          {footerSubmitted || submitted ? (
            <div className="flex flex-col items-center gap-4" data-testid="footer-success-message">
              <CheckCircle2 className="h-12 w-12 text-white" />
              <h3 className="text-xl font-bold">You're on the list</h3>
              <p className="text-white/80">
                We'll be in touch about the January pilot.
              </p>
            </div>
          ) : (
            <form onSubmit={handleFooterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" data-testid="form-footer-waitlist">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 h-14 px-6 rounded-none border-2 border-white bg-transparent text-white placeholder:text-white/50 text-lg focus:ring-0 focus:ring-offset-0 focus-visible:ring-0"
                data-testid="input-footer-email"
              />
              <Button
                type="submit"
                disabled={footerWaitlistMutation.isPending || !email}
                className="h-14 px-8 bg-white text-black rounded-none font-semibold text-lg hover:bg-white/90"
                data-testid="button-footer-submit"
              >
                {footerWaitlistMutation.isPending ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    Join Waitlist
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </footer>
    </div>
  );
}
