import { Check } from "lucide-react";

export default function ProblemSection() {
  const playbook = [
    "Deploy AI tools",
    "Train employees",
    "Set policies",
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-background/60 mb-6" data-testid="text-problem-label">
              THE PROBLEM
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-problem-headline">
              The AI Adoption Gap
            </h2>
          </div>
          
          <div className="space-y-8 lg:pt-8">
            <p className="text-xl md:text-2xl font-medium leading-relaxed" data-testid="text-problem-intro">
              Most enterprises follow the same playbook:
            </p>
            
            <div className="space-y-4">
              {playbook.map((item, index) => (
                <div key={index} className="flex items-center gap-4" data-testid={`problem-playbook-${index}`}>
                  <div className="w-6 h-6 rounded-full border border-background/40 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-lg md:text-xl">{item}</span>
                </div>
              ))}
            </div>
            
            <p className="text-xl md:text-2xl font-medium leading-relaxed pt-4" data-testid="text-problem-wonder">
              Then wonder why only 15-20% of people use them.
            </p>
          </div>
        </div>
        
        <div className="mt-20 pt-16 border-t border-background/20">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-3xl md:text-4xl font-bold leading-tight" data-testid="text-problem-missing">
                The missing piece: human infrastructure.
              </p>
            </div>
            <div className="space-y-6 text-lg md:text-xl text-background/80">
              <p data-testid="text-problem-committees">
                Your organization has committees for technology and risk.
              </p>
              <p className="font-medium text-background" data-testid="text-problem-question">
                Who owns behavior change at scale?
              </p>
              <p className="text-2xl md:text-3xl font-bold text-background pt-4" data-testid="text-problem-answer">
                That's what we build.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
