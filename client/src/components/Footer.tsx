import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';
import { Linkedin } from "lucide-react";
import DisclaimerModal from "@/components/DisclaimerModal";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast({
        variant: "destructive",
        title: "Invalid email",
        description: "Please enter a valid email address"
      });
      return;
    }

    setIsSubscribing(true);
    
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include"
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: "Welcome to BuildMoat!",
          description: "You're successfully subscribed. Check your inbox for a confirmation email with your first insights on building AI-proof competitive moats."
        });
        setEmail("");
      } else {
        toast({
          variant: "destructive",
          title: "Subscription failed",
          description: data.error || "Something went wrong. Please try again."
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to subscribe. Please try again later."
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="border-t border-foreground/10">
      {disclaimerOpen && <DisclaimerModal onClose={() => setDisclaimerOpen(false)} />}
      {/* Newsletter Subscription Section - Black Background */}
      <div className="bg-black text-white py-20 px-6 lg:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Join The BuildMoat Newsletter
          </h3>
          <p className="text-white/70 mb-6">
            The AI adoption newsletter for enterprise leaders.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50"
              data-testid="input-newsletter-email"
              disabled={isSubscribing}
            />
            <Button
              type="submit"
              className="rounded-full px-8 bg-white text-black hover:bg-white/90"
              disabled={isSubscribing}
              data-testid="button-newsletter-subscribe"
            >
              {isSubscribing ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto py-20 px-6 lg:px-12">

        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logoImage} 
                alt="The Moat" 
                className="h-8 w-auto"
                data-testid="image-footer-logo"
              />
              <p className="text-3xl font-bold">BuildMoat</p>
            </div>
            <p className="text-xl font-semibold mb-6">
              Human infrastructure for AI adoption
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a 
                href="https://linkedin.com/company/buildmoat" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover-elevate p-2"
                data-testid="link-linkedin"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://x.com/emekaogb" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover-elevate p-2"
                data-testid="link-x"
                aria-label="X (Twitter)"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <p className="text-sm uppercase tracking-widest mb-6 font-medium">Navigation</p>
            <div className="space-y-3">
              <Link href="/about" data-testid="link-footer-about">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">About</p>
              </Link>
              <br />
              <Link href="/faq" data-testid="link-footer-faq">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">FAQ</p>
              </Link>
              <br />
              <Link href="/services" data-testid="link-footer-services">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">Services</p>
              </Link>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest mb-6 font-medium">Resources</p>
            <div className="space-y-3">
              <Link href="/ai-consumption-calculator" data-testid="link-footer-calculator">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">AI Consumption Calculator</p>
              </Link>
              <br />
              <Link href="/guides/ai-adoption-office" data-testid="link-footer-adoption-office">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">AI Adoption Office</p>
              </Link>
              <br />
              <a href="https://buildmoat.beehiiv.com" target="_blank" rel="noopener noreferrer" data-testid="link-footer-newsletter">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">BuildMoat Newsletter</p>
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest mb-6 font-medium">Contact</p>
            <div className="space-y-2 text-muted-foreground text-sm">
              <a 
                href="mailto:hello@buildmoat.co.uk"
                className="hover-elevate inline-block hover:text-foreground transition-colors"
                data-testid="link-footer-email"
              >
                hello@buildmoat.co.uk
              </a>
              <p>Hertfordshire, UK</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} BuildMoat. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" data-testid="link-footer-privacy">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  Privacy Policy
                </span>
              </Link>
              <Link href="/terms" data-testid="link-footer-terms">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  Terms and Conditions
                </span>
              </Link>
              <button
                onClick={() => setDisclaimerOpen(true)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="button-footer-disclaimer"
              >
                Disclaimer
              </button>
            </div>
                      </div>
        </div>
      </div>
    </footer>
  );
}
