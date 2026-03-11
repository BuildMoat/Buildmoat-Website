import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";

export default function AIComplianceCopilot() {
  useEffect(() => {
    document.title = "AI Compliance Co-Pilot | BuildMoat";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "AI Compliance Co-Pilot by BuildMoat. Human infrastructure for responsible AI adoption that meets regulatory requirements without blocking progress."
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="relative min-h-[70vh] flex items-center justify-center bg-foreground text-background">
        <div className="w-full px-8 md:px-16 lg:px-20 py-40 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-medium tracking-[0.3em] text-background/40 mb-8 uppercase">
              New Service
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-8">
              AI Compliance Co-Pilot
            </h1>
            <p className="text-xl md:text-2xl text-background/60 leading-relaxed max-w-2xl mx-auto mb-12">
              Full details coming soon. In the meantime, book a discovery call to learn how we help organisations meet AI regulatory requirements without blocking adoption.
            </p>
            <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-background text-foreground font-medium px-10 group"
                data-testid="button-compliance-book"
              >
                Book a Discovery Call
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
