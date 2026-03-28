import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroImage from '@assets/hero-home-optimized.webp';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">
      <div
        className="absolute inset-0 bg-cover bg-center grayscale"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/65"></div>
      </div>

      <div className="relative z-10 flex-1 flex items-center w-full px-8 md:px-16 lg:px-20 py-32">
        <div className="max-w-5xl mx-auto text-center w-full">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-8" data-testid="text-hero-headline">
            AI Compliance, With Named Accountability Built In
          </h1>
          <p className="text-xl md:text-2xl text-white/75 leading-relaxed mb-12 max-w-2xl mx-auto" data-testid="text-hero-description">
            Every AI-driven decision is assigned, reviewed, and signed off by a named individual, with a documented audit trail that holds under FCA scrutiny.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-white text-black font-medium px-8 group"
                data-testid="button-hero-book"
              >
                Book Accountability Review
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-px bg-white/10 max-w-2xl mx-auto">
            <div className="bg-black/40 backdrop-blur-sm px-6 py-5 text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">SM&CR</p>
              <p className="text-xs text-white/50 mt-1 tracking-wide">Named accountability built in</p>
            </div>
            <div className="bg-black/40 backdrop-blur-sm px-6 py-5 text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">90 days</p>
              <p className="text-xs text-white/50 mt-1 tracking-wide">Pilot exit, no penalty</p>
            </div>
            <div className="bg-black/40 backdrop-blur-sm px-6 py-5 text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">100%</p>
              <p className="text-xs text-white/50 mt-1 tracking-wide">Every decision assigned and documented</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex justify-center pb-8">
        <ChevronDown className="w-5 h-5 text-white/30 animate-bounce" />
      </div>
    </section>
  );
}
