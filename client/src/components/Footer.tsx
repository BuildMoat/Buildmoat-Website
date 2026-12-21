import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';
import DisclaimerModal from "@/components/DisclaimerModal";
import { openCookieSettings } from "@/lib/cookie-consent";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      toast({ variant: "destructive", title: "Invalid email", description: "Please enter a valid email address" });
      return;
    }

    setIsSubscribing(true);

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: { "Content-Type": "application/json" },
        credentials: "include"
      });

      const data = await response.json();

      if (response.ok) {
        toast({ title: "You're subscribed", description: "You'll receive our next update at this address." });
        setEmail("");
      } else {
        toast({ variant: "destructive", title: "Subscription failed", description: data.error || "Something went wrong. Please try again." });
      }
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Failed to subscribe. Please try again later." });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="dark border-t border-white/10 bg-[#090909] text-white">
      {disclaimerOpen && <DisclaimerModal onClose={() => setDisclaimerOpen(false)} />}

      {/* Newsletter strip */}
      <div className="dark-grid-surface bg-black text-white py-16 px-8 md:px-16 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <h3 className="text-xl font-bold mb-1">Newsletter</h3>
            <p className="text-white/60 text-sm">AI adoption, value and accountability in financial services.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md w-full">
            <Input
              type="email"
              placeholder="your@firm.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/40"
              data-testid="input-newsletter-email"
              disabled={isSubscribing}
            />
            <Button
              type="submit"
              className="bg-white text-black px-6 shrink-0"
              disabled={isSubscribing}
              data-testid="button-newsletter-subscribe"
            >
              {isSubscribing ? "..." : "Subscribe"}
            </Button>
          </form>
        </div>
      </div>

      {/* Main footer row */}
      <div className="max-w-7xl mx-auto py-14 px-8 md:px-16 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12">

          {/* Left: logo + slogan */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src={logoImage}
                alt=""
                aria-hidden="true"
                className="h-7 w-auto invert"
                data-testid="image-footer-logo"
              />
              <span className="text-2xl font-bold">BuildMoat</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Delegate authority. Unlock value. Retain accountability.
            </p>
          </div>

          {/* Right: nav links */}
          <nav className="flex flex-wrap gap-x-10 gap-y-3 md:justify-end text-sm">
            <Link href="/about" data-testid="link-footer-about">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">About</span>
            </Link>
            <Link href="/contact" data-testid="link-footer-contact">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Contact</span>
            </Link>
            <Link href="/resources" data-testid="link-footer-resources">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Resources</span>
            </Link>
            <Link href="/integrations" data-testid="link-footer-integrations">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Integrations</span>
            </Link>
            <a
              href="https://buildmoat.beehiiv.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-footer-newsletter"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Newsletter
            </a>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} BuildMoat Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" data-testid="link-footer-privacy">
              <span className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Privacy Policy</span>
            </Link>
            <Link href="/terms" data-testid="link-footer-terms">
              <span className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Terms and Conditions</span>
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              data-testid="button-footer-cookie-settings"
            >
              Cookie settings
            </button>
            <button
              onClick={() => setDisclaimerOpen(true)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              data-testid="button-footer-disclaimer"
            >
              Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
