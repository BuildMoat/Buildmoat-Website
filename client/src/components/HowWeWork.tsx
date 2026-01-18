import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HowWeWork() {
  const framework = [
    {
      letter: "M",
      title: "Mission Alignment",
      description: "Connect AI to purpose, not just efficiency"
    },
    {
      letter: "O",
      title: "Organic Leadership",
      description: "Empower champions, not mandates"
    },
    {
      letter: "A",
      title: "Authentic Engagement",
      description: "Share real stories, wins and failures"
    },
    {
      letter: "T",
      title: "Tribal Identity",
      description: "Build \"how we work\" culture"
    }
  ];

  return (
    <section className="py-20 px-6 lg:px-12 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-howwework-headline">
          How We Work
        </h2>
        <p className="text-xl md:text-2xl mb-12" data-testid="text-howwework-intro">
          Every engagement uses The MOAT Framework—our methodology for community-driven AI transformation:
        </p>
        
        <div className="space-y-6 mb-12">
          {framework.map((item, index) => (
            <div key={index} className="flex items-start gap-4" data-testid={`howwework-framework-${index}`}>
              <span className="text-2xl md:text-3xl font-bold w-8 flex-shrink-0">{item.letter}</span>
              <div>
                <span className="text-lg md:text-xl font-semibold">{item.title}</span>
                <span className="text-lg md:text-xl"> — {item.description}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="pt-8 border-t border-foreground/10">
          <p className="text-2xl md:text-3xl font-bold mb-8" data-testid="text-howwework-result">
            Result: 15% → 75% daily usage in 90-180 days.
          </p>
          
          <Link href="/framework">
            <Button 
              variant="outline" 
              size="lg"
              className="font-semibold"
              data-testid="button-download-framework"
            >
              Download Framework →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
