import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function BlueprintSection() {
  const outcomes = [
    "Whether community can be your moat",
    "What shape that community should take",
    "Where identity and loyalty are already forming",
    "How to activate it in the next 90 days",
  ];

  return (
    <section className="py-16 px-6 lg:px-12 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-blueprint-headline">
          The MOAT Blueprint Session
        </h2>
        
        <Card className="hover-elevate">
          <CardContent className="p-10 md:p-12">
            <p className="text-xl md:text-2xl font-semibold mb-8">
              £4,000 · 2 Weeks · Leadership-Aligned
            </p>
            
            <div className="mb-8">
              <p className="text-lg mb-6">A focused strategic engagement to determine:</p>
              <div className="grid md:grid-cols-2 gap-4">
                {outcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start gap-3" data-testid={`outcome-${index}`}>
                    <div className="w-1.5 h-1.5 bg-foreground rounded-full mt-2.5 flex-shrink-0"></div>
                    <p className="text-base">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8 pt-6 border-t border-foreground/10">
              <p className="text-base font-semibold mb-3">Outcome:</p>
              <p className="text-lg">
                A clear, confident, board-ready plan for building your competitive moat.
              </p>
            </div>

            <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="default" 
                className="rounded-full px-8 py-6 text-base group"
                data-testid="button-book-moat-call"
              >
                <span>Book a Moat Fit Call</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
