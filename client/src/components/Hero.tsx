import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroImage from '@assets/hero-home-optimized.webp';
import { scrollToDemo } from "@/lib/scrollToDemo";
import { Link } from "wouter";

const trustItems = ["Authority", "Live controls", "Runtime oversight", "Containment", "Evidence"];

export default function Hero() {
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
        <p className="max-w-2xl border border-white/20 bg-white/[0.06] px-5 py-3 text-sm leading-relaxed text-white/85 backdrop-blur-sm md:text-base mb-8">
          For UK consumer lenders using AI in complaints, arrears and customer support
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
          <Link
            href="/smf-diagnostic"
            className="inline-flex min-h-11 items-center justify-center border border-white/25 bg-white/8 px-8 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/15"
          >
            Take Accountability Diagnostic
          </Link>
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
