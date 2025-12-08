import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter";

export default function WorkshopWaitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const waitlistMutation = useMutation({
    mutationFn: async (data: { email: string; source: string }) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response.json();
    },
    onSuccess: () => {
      setSubmitted(true);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    waitlistMutation.mutate({ email, source: "workshop-jan-2026" });
  };

  const audienceItems = [
    {
      title: "A business facing external pressure from AI-driven competition",
      description: "You need a way to retain customers even when competitors match your product."
    },
    {
      title: "An enterprise leading AI transformation",
      description: "You need internal communities that drive adoption, shared learning and behavioural change."
    },
    {
      title: "A founder looking for a reliable defensibility strategy",
      description: "You can't afford churn. You need a moat built on relationships, not features."
    }
  ];

  const learningItems = [
    {
      title: "How to design a community that customers don't want to leave",
      description: "Build a behavioural engine, not another engagement channel."
    },
    {
      title: "How to embed community into your product, service and customer journey",
      description: "Make community a value driver, not an afterthought."
    },
    {
      title: "How to use identity, status and progression to create real stickiness",
      description: "Move beyond gimmicks. Build belonging."
    },
    {
      title: "How to turn internal teams into an AI transformation community",
      description: "Reduce resistance. Increase adoption. Build internal champions."
    },
    {
      title: "How to make your business anti-commoditisation",
      description: "Develop a moat no competitor can clone."
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        <section className="px-4 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-black/60 mb-6" data-testid="text-label">
              BUILDMOAT WORKSHOP - JANUARY 2026
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-8 leading-tight tracking-tight" data-testid="text-title">
              Build a community-powered competitive advantage that competitors can't copy.
            </h1>
            
            <div className="text-lg md:text-xl text-black/70 mb-12 max-w-2xl mx-auto leading-relaxed space-y-6" data-testid="text-description">
              <p>
                The market is shifting fast. AI is commoditising products at scale. New competitors appear overnight. Features can be cloned, pricing can be undercut, and even your "collectibles" or loyalty perks can be replicated.
              </p>
              <p className="font-semibold text-black">
                What can't be copied is the community you build around your business.
              </p>
              <p>
                The BuildMoat Workshop is a practical, strategic deep dive into creating a community-based moat that drives loyalty, retention, advocacy and long-term defensibility. This is not theory. It's a blueprint.
              </p>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 bg-black/[0.02]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-8 text-center" data-testid="text-audience-title">
              This workshop is for you if you are:
            </h2>
            <div className="space-y-6">
              {audienceItems.map((item, index) => (
                <div key={index} className="flex gap-4" data-testid={`audience-item-${index}`}>
                  <div className="w-8 h-8 bg-black text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-black mb-1">{item.title}</h3>
                    <p className="text-black/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-8 text-center" data-testid="text-learn-title">
              What You'll Learn
            </h2>
            <div className="space-y-6">
              {learningItems.map((item, index) => (
                <div key={index} className="flex gap-4" data-testid={`learn-item-${index}`}>
                  <div className="w-8 h-8 bg-black text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-black mb-1">{item.title}</h3>
                    <p className="text-black/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 bg-black/[0.02]">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-4" data-testid="text-why-title">
              Why January?
            </h2>
            <p className="text-lg text-black/70 mb-2">
              We're fully booked for the rest of the year.
            </p>
            <p className="text-lg text-black/70">
              January 2026 is the first and only cohort we're opening to the public.
            </p>
          </div>
        </section>

        <section className="px-4 py-20 bg-black text-white">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-cta-title">
              Join the Waitlist
            </h2>
            <p className="text-lg text-white/80 mb-4">
              Get early access to dates, pricing, bonuses and priority registration before the workshop is announced publicly.
            </p>
            <p className="text-lg font-semibold text-white mb-8">
              Spots will be limited.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-8" data-testid="success-message">
                <CheckCircle2 className="h-16 w-16 text-white" />
                <h3 className="text-2xl font-bold">You're on the list</h3>
                <p className="text-white/80">
                  Check your email for confirmation. We'll notify you when the workshop opens.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-4">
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
              <div>
                <p className="text-white/80 mb-6">
                  Join the waitlist now and be first in line.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" data-testid="form-waitlist">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 h-14 px-6 rounded-none border-2 border-white bg-transparent text-white placeholder:text-white/50 text-lg focus:ring-0 focus:ring-offset-0 focus-visible:ring-0"
                    data-testid="input-email"
                  />
                  <Button
                    type="submit"
                    disabled={waitlistMutation.isPending || !email}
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
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
