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

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navigation />
      
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl w-full text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-black/60 mb-6" data-testid="text-label">
            COMING JANUARY 2026
          </p>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-black mb-8 leading-tight tracking-tight" data-testid="text-title">
            Community Moat-Building Workshop
          </h1>
          
          <p className="text-lg md:text-xl text-black/70 mb-12 max-w-xl mx-auto leading-relaxed" data-testid="text-description">
            Learn how to transform your business into a community-powered, AI-proof competitive advantage. 
            Be the first to know when we open the doors.
          </p>

          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-8" data-testid="success-message">
              <CheckCircle2 className="h-16 w-16 text-black" />
              <h2 className="text-2xl font-bold text-black">You're on the list</h2>
              <p className="text-black/70">
                Check your email for confirmation. We'll notify you when the workshop opens.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Link href="/moat-framework">
                  <Button 
                    variant="outline" 
                    className="rounded-none border-2 border-black text-black hover:bg-black hover:text-white"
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
                    className="rounded-none border-2 border-black text-black hover:bg-black hover:text-white"
                    data-testid="link-newsletter"
                  >
                    Subscribe to Newsletter
                  </Button>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" data-testid="form-waitlist">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 h-14 px-6 rounded-none border-2 border-black text-lg focus:ring-0 focus:ring-offset-0 focus-visible:ring-0"
                data-testid="input-email"
              />
              <Button
                type="submit"
                disabled={waitlistMutation.isPending || !email}
                className="h-14 px-8 bg-black text-white rounded-none font-semibold text-lg hover:bg-black/90"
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

          <div className="mt-16 pt-16 border-t border-black/10">
            <h3 className="text-lg font-semibold text-black mb-6" data-testid="text-workshop-includes">
              What You'll Learn
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-xl mx-auto">
              <div className="flex gap-3">
                <div className="w-6 h-6 bg-black text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
                <p className="text-black/70">How to apply the MOAT Framework to your business</p>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 bg-black text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
                <p className="text-black/70">Building community infrastructure that drives loyalty</p>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 bg-black text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
                <p className="text-black/70">Creating authentic engagement that AI cannot replicate</p>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 bg-black text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">4</div>
                <p className="text-black/70">Developing tribal identity for your customer base</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
