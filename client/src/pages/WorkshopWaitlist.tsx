import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Link } from "wouter";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';

export default function WorkshopWaitlist() {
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
    waitlistMutation.mutate({ email: heroEmail, source: "workshop-jan-2026" });
  };

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    footerWaitlistMutation.mutate({ email, source: "workshop-jan-2026" });
  };

  const audienceItems = [
    {
      title: "A business losing customers faster than you can replace them",
      description: "You want a retention engine that works even when competitors undercut your product or pricing."
    },
    {
      title: "A company where onboarding feels strong but loyalty is weak",
      description: "You need a structured way to keep customers engaged, connected and progressing after the initial purchase."
    },
    {
      title: "A founder who cannot afford ongoing churn",
      description: "You want a moat that protects your business long term and stops revenue slipping out the back door."
    }
  ];

  const learningItems = [
    {
      title: "How to design a community customers do not want to leave",
      description: "You build loyalty that survives price drops, new competitors and feature parity."
    },
    {
      title: "How to embed community into your customer journey",
      description: "You turn weak touchpoints into retention anchors that keep customers committed."
    },
    {
      title: "How to use identity, progression and status to create stickiness",
      description: "Customers stay when leaving feels like losing something valuable."
    },
    {
      title: "How to build a retention network around your best customers",
      description: "They become advocates, supporters and stabilisers for your entire customer base."
    },
    {
      title: "How to make your business anti commoditisation",
      description: "A strong community keeps customers even when your competitors match everything else."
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
              JANUARY 2026
            </p>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight" data-testid="text-title">
              Fix Your Churn Before It Kills Your Growth
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed" data-testid="text-subheadline">
              Learn how to build a community-powered retention engine that competitors cannot clone.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-4" data-testid="success-message">
                <CheckCircle2 className="h-12 w-12 text-white" />
                <h3 className="text-xl font-bold">You're on the list</h3>
                <p className="text-white/80">
                  Check your email for confirmation. We'll notify you when the workshop opens.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row gap-4">
                  <Link href="/moat-framework">
                    <Button 
                      variant="outline" 
                      className="rounded-none border-2 border-white text-white bg-transparent hover:bg-white hover:text-black"
                      data-testid="link-framework"
                    >
                      Explore the MOAT Framework
                    </Button>
                  </Link>
                  <a 
                    href="https://buildmoat.beehiiv.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button 
                      variant="outline" 
                      className="rounded-none border-2 border-white text-white bg-transparent hover:bg-white hover:text-black"
                      data-testid="link-newsletter"
                    >
                      Subscribe to Newsletter
                    </Button>
                  </a>
                </div>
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

        {/* Workshop Details Section */}
        <section className="px-4 py-20 md:py-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 text-center" data-testid="text-details-title">
              Workshop Details
            </h2>
            <div className="text-lg text-black/70 leading-relaxed space-y-6" data-testid="text-details-content">
              <p>
                AI is accelerating commoditisation. New competitors appear overnight. Products look the same. Pricing collapses. Features get copied. Your customers have more alternatives than ever before.
              </p>
              <p className="font-semibold text-black text-xl">
                If your retention engine is weak, you will bleed revenue every month.
              </p>
              <p>
                The only thing your competitors cannot clone is the community that keeps your customers loyal.
              </p>
              <p>
                The Retention Moat Workshop is a practical, strategic deep dive into building a community-driven retention engine. This is not theory. You will leave with a blueprint that reduces churn and increases lifetime value.
              </p>
            </div>

            {/* Format & Waitlist Benefits */}
            <div className="mt-12 grid md:grid-cols-2 gap-8">
              <div className="bg-black/[0.02] p-6" data-testid="format-details">
                <h3 className="font-bold text-black text-lg mb-4">Format</h3>
                <ul className="space-y-3 text-black/70">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 flex-shrink-0"></span>
                    Half-day virtual workshop
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 flex-shrink-0"></span>
                    Small cohort, maximum 12 businesses
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 flex-shrink-0"></span>
                    Interactive and practical. You build your retention system inside the session.
                  </li>
                </ul>
              </div>
              <div className="bg-black/[0.02] p-6" data-testid="waitlist-benefits">
                <h3 className="font-bold text-black text-lg mb-4">Waitlist Members Get</h3>
                <ul className="space-y-3 text-black/70">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 flex-shrink-0"></span>
                    48 hour early access before general registration
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 flex-shrink-0"></span>
                    Early bird pricing
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 flex-shrink-0"></span>
                    Priority selection if the cohort fills quickly
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* The Methodology Section */}
        <section className="px-4 py-20 md:py-24 bg-black/[0.02]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 text-center" data-testid="text-methodology-title">
              The Methodology
            </h2>
            <p className="text-lg text-black/70 text-center mb-10">
              The workshop uses the MOAT Framework, applied specifically to retention. You will use four pillars to build a defensible customer base that stays and advocates:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="bg-black text-white p-6" data-testid="pillar-mission">
                <p className="text-lg font-bold mb-2">Mission Alignment</p>
                <p className="text-white/70 text-sm">Your customers need to feel connected to something larger than the transaction.</p>
              </div>
              <div className="bg-black text-white p-6" data-testid="pillar-organic">
                <p className="text-lg font-bold mb-2">Organic Leadership</p>
                <p className="text-white/70 text-sm">Your most loyal customers become the voices that shape the community and reduce churn.</p>
              </div>
              <div className="bg-black text-white p-6" data-testid="pillar-authentic">
                <p className="text-lg font-bold mb-2">Authentic Engagement</p>
                <p className="text-white/70 text-sm">You stop pushing content. You create interactions that strengthen commitment and reduce drop-off.</p>
              </div>
              <div className="bg-black text-white p-6" data-testid="pillar-tribal">
                <p className="text-lg font-bold mb-2">Tribal Identity</p>
                <p className="text-white/70 text-sm">Your customers develop belonging and status inside the ecosystem, which makes leaving expensive for them emotionally and socially.</p>
              </div>
            </div>
            <p className="text-lg text-black/70 text-center">
              You will diagnose your leaks, design the retention architecture, and leave with a plan you can deploy in 90 days.
            </p>
          </div>
        </section>

        {/* This Workshop is for You Section */}
        <section className="px-4 py-20 md:py-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-12 text-center" data-testid="text-audience-title">
              This Workshop Is for You If You Are
            </h2>
            <div className="space-y-8">
              {audienceItems.map((item, index) => (
                <div key={index} className="flex gap-5" data-testid={`audience-item-${index}`}>
                  <div className="w-10 h-10 bg-black text-white flex items-center justify-center flex-shrink-0 text-base font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-black text-lg mb-2">{item.title}</h3>
                    <p className="text-black/70 text-base">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What You'll Learn Section */}
        <section className="px-4 py-20 md:py-24 bg-black/[0.02]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-12 text-center" data-testid="text-learn-title">
              What You'll Learn
            </h2>
            <div className="space-y-8">
              {learningItems.map((item, index) => (
                <div key={index} className="flex gap-5" data-testid={`learn-item-${index}`}>
                  <div className="w-10 h-10 bg-black text-white flex items-center justify-center flex-shrink-0 text-base font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-black text-lg mb-2">{item.title}</h3>
                    <p className="text-black/70 text-base">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Assessment CTA */}
            <div className="mt-16 pt-12 border-t border-black/10 text-center" data-testid="assessment-cta">
              <h3 className="text-2xl font-bold text-black mb-4">
                Not sure where you stand?
              </h3>
              <p className="text-lg text-black/70 mb-6 max-w-xl mx-auto">
                Take the free AI Commoditisation Risk Assessment before the workshop. Your score will shape your workshop experience.
              </p>
              <a href="https://buildmoat.co.uk/assessment">
                <Button 
                  className="h-14 px-8 bg-black text-white rounded-none font-semibold text-lg hover:bg-black/90"
                  data-testid="link-assessment"
                >
                  Take the Assessment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* CTA Footer */}
      <footer className="bg-black text-white py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-footer-cta-title">
            Join the Waitlist
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Get early access to dates, pricing, bonuses and priority registration before the workshop is announced publicly.
          </p>

          {footerSubmitted || submitted ? (
            <div className="flex flex-col items-center gap-4" data-testid="footer-success-message">
              <CheckCircle2 className="h-12 w-12 text-white" />
              <h3 className="text-xl font-bold">You're on the list</h3>
              <p className="text-white/80">
                Check your email for confirmation. We'll notify you when the workshop opens.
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
