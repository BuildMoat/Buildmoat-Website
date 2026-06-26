import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useDemoModal } from "@/contexts/DemoModalContext";

const faqs = [
  {
    q: "What is the AI Accountability Mapping Review?",
    a: "A fixed-fee engagement that identifies every material AI workflow operating across your firm, maps accountability against existing SM&CR structures, and highlights governance gaps before regulators do.",
  },
  {
    q: "What does BuildMoat actually produce?",
    a: "A live accountability infrastructure layer: AI Activity Register, named ownership mapping, governance evidence trails, oversight workflows, reconciliation monitoring, and audit-ready documentation.",
  },
  {
    q: "How is this different from governance consulting?",
    a: "Consulting produces recommendations. BuildMoat operationalises accountability continuously.",
  },
  {
    q: "What makes the model defensible?",
    a: "Human review. Named oversight. Immutable evidence trails. Clear attribution of governance decisions.",
  },
  {
    q: "How long does onboarding take?",
    a: "Typically four weeks from initial mapping to live operation.",
  },
  {
    q: "Does BuildMoat replace compliance accountability?",
    a: "No. Accountability remains with the firm and its Senior Managers. BuildMoat provides the infrastructure required to evidence oversight properly.",
  },
];

export default function FinalCTA() {
  const { openDemoModal } = useDemoModal();
  return (
    <>
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold leading-[1.1] tracking-tight mb-16">
            Common questions.
          </h2>
          <div className="grid md:grid-cols-2 gap-px bg-foreground/10">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-background p-8 space-y-3" data-testid={`faq-item-${i}`}>
                <h3 className="text-base font-bold leading-snug">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-background/40 mb-8">
            ONE QUESTION
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8" data-testid="text-finalcta-headline">
            If your regulator walked in tomorrow and asked for evidence of oversight across every AI-assisted decision made in the last ninety days — how long would it take your firm to produce that record?
          </h2>
          <div className="space-y-4 text-xl text-background/70 leading-relaxed mb-12 max-w-2xl" data-testid="text-finalcta-description">
            <p className="text-background font-bold text-2xl">
              Most firms cannot answer that confidently. BuildMoat makes sure yours can.
            </p>
          </div>

          <Button
            size="lg"
            className="bg-background text-foreground font-medium px-8 py-6 text-base group"
            onClick={openDemoModal}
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
