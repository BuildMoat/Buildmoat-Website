import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function DefensiveAdvantageNew() {
  const defensibilityTypes = [
    {
      title: "Community-Enabled Defensibility",
      description: "Identity, belonging, and human connection competitors can't copy"
    },
    {
      title: "Distribution Moats",
      description: "Owned audiences and attention AI can't access"
    },
    {
      title: "Ecosystem Control",
      description: "Platforms and dependencies that create lock-in"
    },
    {
      title: "Workflow Embedding",
      description: "Operational integration that makes switching painful"
    },
    {
      title: "Proprietary Data",
      description: "Unique datasets that compound your advantage"
    }
  ];

  return (
    <section className="dark-grid-surface py-16 px-6 lg:px-12 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-white" data-testid="text-advantage-headline">
          The Defensibility Layer Your AI Strategy Is Missing
        </h2>
        
        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-white">We identify and build the moats AI cannot replicate:</h3>
          
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {defensibilityTypes.map((item, index) => (
              <Card key={index} className="bg-white/5 border-white/20 hover-elevate">
                <CardContent className="p-6">
                  <div className="flex gap-3">
                    <Check className="w-5 h-5 mt-1 flex-shrink-0 text-white" />
                    <div>
                      <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                      <p className="text-white/80">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-white/5 border-white/20">
            <CardContent className="p-8">
              <p className="text-lg text-white/90">
                <span className="font-bold">Not every business needs community.</span> Every business needs defensibility. We help you find yours.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 text-white">
          <h3 className="text-2xl font-bold">The Problem</h3>
          
          <div className="space-y-4">
            <p className="text-lg text-white/90">
              <span className="font-bold">Every AI capability you're building, your competitors are building too.</span>
            </p>
            <p className="text-lg text-white/90">
              Within 18 months, AI-powered features become table stakes, not differentiators. The businesses that survive won't be the ones with superior AI. They'll be the ones that built what AI cannot replicate.
            </p>
            <p className="text-lg text-white/90">
              Most AI transformation programmes focus on adoption. Almost none focus on what happens after, when everyone has the same capabilities.
            </p>
            <p className="text-xl font-bold text-white pt-4">
              That's the gap BuildMoat fills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
