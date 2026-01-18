import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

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
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              HOW WE WORK
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-howwework-headline">
              The MOAT Framework
            </h2>
          </div>
          <div className="lg:pt-8">
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed" data-testid="text-howwework-intro">
              Every engagement uses The MOAT Framework—our methodology for community-driven AI transformation.
            </p>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {framework.map((item, index) => (
            <div 
              key={index} 
              className="group p-8 border border-foreground/10 hover-elevate transition-all duration-300"
              data-testid={`howwework-framework-${index}`}
            >
              <span className="text-5xl md:text-6xl font-bold text-foreground/10 group-hover:text-foreground/20 transition-colors">{item.letter}</span>
              <h3 className="text-xl font-semibold mt-4 mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 pt-12 border-t border-foreground/10">
          <p className="text-2xl md:text-3xl font-bold" data-testid="text-howwework-result">
            Result: 15% → 75% daily usage in 90-180 days.
          </p>
          
          <Link href="/framework">
            <Button 
              variant="outline" 
              size="lg"
              className="font-medium group"
              data-testid="button-download-framework"
            >
              Download Framework
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
