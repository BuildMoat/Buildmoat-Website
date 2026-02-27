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
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 text-white/60 text-xs font-medium tracking-[0.2em] uppercase mb-10">
            Human Infrastructure for AI Adoption
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight text-white mb-8" data-testid="text-hero-headline">
            The Tech is Ready.
            <br />
            <span className="text-white/60">The Humans Are Not.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/75 leading-relaxed mb-12 max-w-2xl mx-auto" data-testid="text-hero-description">
            We build the human and community infrastructure required to make AI adoption stick.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-white text-black font-medium px-8 group"
                data-testid="button-hero-book"
              >
                Book Your Assessment
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <a href="/moat-framework" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="font-medium px-8 border-white/30 text-white bg-white/5 backdrop-blur-sm"
                data-testid="button-hero-framework"
              >
                Read Our Framework
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-px bg-white/10 max-w-2xl mx-auto">
            <div className="bg-black/40 backdrop-blur-sm px-6 py-5 text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">70%+</p>
              <p className="text-xs text-white/50 mt-1 tracking-wide">Daily AI Usage</p>
            </div>
            <div className="bg-black/40 backdrop-blur-sm px-6 py-5 text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">90</p>
              <p className="text-xs text-white/50 mt-1 tracking-wide">Days to Results</p>
            </div>
            <div className="bg-black/40 backdrop-blur-sm px-6 py-5 text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">MOAT</p>
              <p className="text-xs text-white/50 mt-1 tracking-wide">v2.0 Framework</p>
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
