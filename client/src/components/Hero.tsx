import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroImage from '@assets/hero-home-optimized.webp';

const trustItems = [
  "SM&CR",
  "Consumer Duty",
  "EU AI Act",
  "DORA",
  "FCA-ready evidence trails",
  "Human-reviewed governance",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">
      <div
        className="absolute inset-0 bg-cover bg-center grayscale"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/65"></div>
      </div>

      {/* Nav offset spacer */}
      <div className="h-20 flex-shrink-0" />

      {/* Centred headline content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 md:px-16 lg:px-20 text-center">
        <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/50 mb-6">
          Accountability infrastructure for AI
        </p>
        <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white mb-8" data-testid="text-hero-headline">
          Accountability for every<br /><em>AI decision.</em>
        </h1>
        <p className="text-lg md:text-xl text-white/75 leading-relaxed mb-12 max-w-2xl" data-testid="text-hero-description">
          Leading financial services firms use BuildMoat to evidence human oversight, governance, and regulatory accountability across AI operations.
        </p>
        <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
          <Button
            size="lg"
            className="bg-white text-black font-medium px-8 group"
            data-testid="button-hero-book"
          >
            Book a Mapping Review
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </a>
      </div>

      {/* Trust bar anchored to bottom */}
      <div className="relative z-10 px-8 md:px-16 lg:px-20 pb-4">
        <div className="flex flex-wrap gap-px bg-white/10 justify-center max-w-3xl mx-auto">
          {trustItems.map((item) => (
            <div key={item} className="bg-black/40 backdrop-blur-sm px-4 py-3">
              <p className="text-xs font-semibold text-white tracking-wide whitespace-nowrap">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex justify-center py-5">
        <ChevronDown className="w-5 h-5 text-white/30 animate-bounce" />
      </div>
    </section>
  );
}
