import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroImage from '@assets/hero-home-optimized.webp';
import { scrollToDemo } from "@/lib/scrollToDemo";
import { Link } from "wouter";

const trustItems = ["Authority", "Live controls", "Runtime oversight", "Containment", "Evidence"];

export default function Hero() {
  const scrollToHow = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col">
      <div
        className="absolute inset-0 bg-cover bg-center grayscale"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/65" />
      </div>

      <div className="h-20 flex-shrink-0" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 md:px-16 lg:px-20 text-center">
        <p className="font-mono text-[10px] tracking-[0.25em] text-white/45 uppercase mb-8">
          Runtime control for autonomous AI
        </p>

        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] text-white mb-6 max-w-5xl"
          data-testid="text-hero-headline"
        >
          Govern every AI agent. Prove every decision
        </h1>

        <p
          className="text-base md:text-lg text-white/65 leading-relaxed mb-12 max-w-3xl"
          data-testid="text-hero-description"
        >
          BuildMoat is the control layer between AI agents and the models, tools, data and systems they use. It defines and enforces what each agent is authorised to do, contains failures as they happen, and captures the evidence your Senior Managers, auditors and regulators need.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            size="lg"
            variant="outline"
            className="border-white/25 text-white bg-white/8 hover:bg-white/15 backdrop-blur-sm font-medium px-8"
            onClick={scrollToHow}
          >
            See How It Works
          </Button>
          <Button
            size="lg"
            className="bg-white text-black font-medium px-8 group"
            onClick={scrollToDemo}
            data-testid="button-hero-book"
          >
            Request a Demo
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        <div className="mt-5">
          <Link href="/smf-diagnostic">
            <span className="text-white/50 text-sm hover:text-white/80 transition-colors cursor-pointer underline underline-offset-4 decoration-white/25 hover:decoration-white/60">
              SMF16/17 holder? Take the free accountability diagnostic →
            </span>
          </Link>
        </div>
      </div>

      {/* Regulatory trust rail */}
      <div className="relative z-10 px-8 md:px-16 lg:px-20 pb-4">
        <div className="flex flex-wrap gap-px bg-white/[0.07] justify-center max-w-3xl mx-auto">
          {trustItems.map((item) => (
            <div key={item} className="bg-black/55 backdrop-blur-sm px-5 py-3">
              <p className="font-mono text-[10px] text-white/45 tracking-[0.15em] whitespace-nowrap">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex justify-center py-5">
        <ChevronDown className="w-5 h-5 text-white/20 animate-bounce" />
      </div>
    </section>
  );
}
