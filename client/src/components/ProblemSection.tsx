import { Check } from "lucide-react";

export default function ProblemSection() {
  const playbook = [
    "Deploy AI tools",
    "Train employees",
    "Set policies",
  ];

  return (
    <section className="py-20 px-6 lg:px-12 bg-background">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground mb-4" data-testid="text-problem-label">
          THE PROBLEM
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12" data-testid="text-problem-headline">
          The AI Adoption Gap
        </h2>
        
        <div className="space-y-8">
          <p className="text-xl md:text-2xl font-medium" data-testid="text-problem-intro">
            Most enterprises follow the same playbook:
          </p>
          
          <div className="space-y-3">
            {playbook.map((item, index) => (
              <div key={index} className="flex items-center gap-3" data-testid={`problem-playbook-${index}`}>
                <Check className="w-5 h-5 text-foreground flex-shrink-0" />
                <span className="text-lg md:text-xl">{item}</span>
              </div>
            ))}
          </div>
          
          <p className="text-xl md:text-2xl font-medium pt-4" data-testid="text-problem-wonder">
            Then wonder why only 15-20% of people use them.
          </p>
          
          <div className="pt-8 border-t border-foreground/10">
            <p className="text-2xl md:text-3xl font-bold mb-6" data-testid="text-problem-missing">
              The missing piece: human infrastructure.
            </p>
            
            <div className="space-y-4 text-lg md:text-xl">
              <p data-testid="text-problem-committees">
                Your organization has committees for technology and risk.
              </p>
              <p className="font-semibold" data-testid="text-problem-question">
                Who owns behavior change at scale?
              </p>
              <p className="text-2xl font-bold pt-4" data-testid="text-problem-answer">
                That's what we build.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
