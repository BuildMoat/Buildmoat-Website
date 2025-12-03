import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqItems = [
    {
      question: "What is AI defensibility?",
      answer: "AI defensibility is the competitive advantage that remains when AI makes capabilities easy to copy. It is the set of assets competitors cannot replicate even with the same tools."
    },
    {
      question: "Why does AI commoditisation matter?",
      answer: "AI speeds up imitation. Features and efficiencies spread quickly, pushing businesses into price competition unless they have defensible advantages."
    },
    {
      question: "Is AI itself a competitive advantage?",
      answer: "Only briefly. AI is becoming infrastructure. The winners are those who build moats while adopting AI, not those who rely on AI alone."
    },
    {
      question: "What types of moats survive AI parity?",
      answer: "Community-enabled loyalty, owned distribution, proprietary data, workflow embedding, ecosystem control and trust-based brand strength."
    },
    {
      question: "What does BuildMoat actually do?",
      answer: "We identify where your business is vulnerable to AI commoditisation and help you build moats that protect revenue, retention and long-term advantage."
    },
    {
      question: "How is BuildMoat different from community agencies?",
      answer: "They optimise engagement. We build defensibility. Community is not marketing for us. It is strategic infrastructure tied to CAC, retention and LTV."
    },
    {
      question: "Who is BuildMoat for?",
      answer: "Founders, executives and product leaders who see AI parity coming and want a defensible position before the market compresses."
    },
    {
      question: "What is the MOAT Framework?",
      answer: "A defensibility methodology built around four pillars: Mission Alignment, Organic Leadership, Authentic Engagement and Tribal Identity."
    },
    {
      question: "Does the MOAT Framework only apply to community building?",
      answer: "No. Community is one moat. We also evaluate distribution, data, workflow embedding and ecosystem control. We recommend what fits your situation."
    },
    {
      question: "How long does it take to build a moat?",
      answer: "Expect early progress in 3 to 6 months and strong defensibility within 9 to 12 months. Moats strengthen over time."
    },
    {
      question: "What services do you offer?",
      answer: "Three levels: AI Defensibility Diagnostic, Defensibility Strategy Workshop, and Full Transformation Programme."
    },
    {
      question: "How do I choose the right service?",
      answer: "Diagnostic if you need clarity. Workshop if you need a plan. Transformation if you want full support and speed."
    },
    {
      question: "Can we implement the framework ourselves?",
      answer: "Yes. Diagnostic and Workshop deliverables are designed for internal execution. Full transformation is ideal for teams that want hands-on support."
    },
    {
      question: "Do you work internationally?",
      answer: "Yes. All services can be delivered virtually worldwide."
    },
    {
      question: "What results can I expect?",
      answer: "Typical outcomes within 9 to 12 months include a 30 to 50 percent drop in CAC, a 40 to 60 percent reduction in churn and a two to three times increase in LTV."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-faq-headline">
              FAQ
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Direct, honest answers about AI defensibility and how BuildMoat can help.
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="border border-foreground/10 px-6"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline py-6" data-testid={`question-${index}`}>
                  {index + 1}. {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground pb-6">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <p className="text-xl font-bold mb-6">Still have questions?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment">
                <Button 
                  variant="default" 
                  className="px-8"
                  data-testid="button-faq-assessment"
                >
                  Take the AI Defensibility Assessment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a href="https://calendly.com/emekaogb/ai-defensibility-diagnostic" target="_blank" rel="noopener noreferrer">
                <Button 
                  variant="outline" 
                  className="px-8"
                  data-testid="button-book-call"
                >
                  Book Diagnostic Call
                </Button>
              </a>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
