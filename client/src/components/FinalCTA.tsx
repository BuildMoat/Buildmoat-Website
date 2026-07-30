import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const scrollToForm = () => {
    document.getElementById("demo-form")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-background/40 mb-8">
            ONE QUESTION
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-normal leading-[1.3] tracking-tight mb-8" data-testid="text-finalcta-headline">
            If your regulator walked in tomorrow and asked for evidence of oversight across every AI-assisted decision made in the last ninety days, how long would it take your firm to produce that record?
          </h2>
          <div className="space-y-4 text-xl text-background/70 leading-relaxed mb-12 max-w-2xl" data-testid="text-finalcta-description">
            <p className="text-background/80 font-normal text-lg">
              Most firms cannot answer that confidently. BuildMoat makes sure yours can.
            </p>
          </div>

          <Button
            size="lg"
            className="bg-background text-foreground font-medium px-8 py-6 text-base group"
            onClick={scrollToForm}
            data-testid="button-book-assessment"
          >
            Book a Demo
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </section>
    </>
  );
}
