import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const scrollToHow = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.2em] text-background/35 uppercase mb-10">
          Ready When You Need It
        </p>

        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight mb-8 max-w-2xl"
          data-testid="text-finalcta-headline"
        >
          Don't wait for an incident, audit or regulatory request to start
          reconstructing your AI decisions.
        </h2>

        <p className="text-background/55 text-lg leading-relaxed mb-2">
          With BuildMoat, evidence is captured continuously.
        </p>
        <p className="text-background/55 text-lg leading-relaxed mb-8">
          So when someone asks:
        </p>

        <blockquote className="border-l-2 border-background/25 pl-6 mb-10">
          <p className="text-background text-xl font-medium leading-relaxed" data-testid="text-finalcta-description">
            "Who was accountable, what happened and how do you know the AI was
            under control?"
          </p>
        </blockquote>

        <p className="text-background font-semibold text-lg mb-12">
          You can answer immediately.
        </p>

        <Button
          size="lg"
          className="bg-background text-foreground font-medium px-8 group"
          onClick={scrollToHow}
          data-testid="button-book-assessment"
        >
          See How It Works
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </section>
  );
}
