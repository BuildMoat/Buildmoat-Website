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

      <div className="relative z-10 flex-1 flex items-start w-full px-8 md:px-16 lg:px-20 pt-[38vh] pb-8">
        <div className="max-w-4xl w-full">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-8" data-testid="text-hero-headline">
            AI accountability is becoming a board-level obligation.
          </h1>
          <div className="space-y-4 text-lg md:text-xl text-white/75 leading-relaxed mb-12 max-w-2xl" data-testid="text-hero-description">
            <p>AI is already influencing decisions inside regulated financial services firms.</p>
            <p className="text-white/60">
              Customer outcomes. Operational processes. Risk assessments. Internal workflows.
            </p>
            <p>The technology moved faster than the accountability structures around it.</p>
            <p>Now regulators are closing the gap.</p>
            <p>Their question is not whether firms use AI. It is whether a named individual can evidence oversight of it.</p>
            <p className="text-white font-semibold">That changes everything.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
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
        </div>
      </div>

      <div className="relative z-10 flex justify-center pb-8">
        <ChevronDown className="w-5 h-5 text-white/30 animate-bounce" />
      </div>
    </section>
  );
}
