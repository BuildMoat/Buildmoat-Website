import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function OurApproachNew() {
  const frameworkPillars = [
    { 
      title: "Mission Alignment", 
      description: "A cause worth belonging to. Positioning that creates believers, not just customers." 
    },
    { 
      title: "Organic Leadership + Ownership Architecture", 
      description: "The founder leads naturally while the community feels co-owned. Warmth and structure that competitors cannot manufacture." 
    },
    { 
      title: "Authentic Engagement + Audience Activation", 
      description: "Real human connection meets smart participation engineering. Interaction that compounds into switching costs." 
    },
    { 
      title: "Tribal Identity + Trust Transformations", 
      description: "Shared identity combined with emotional transformation. This is where defensibility is born, and where AI cannot follow." 
    },
  ];

  const moatTypes = [
    "Community-enabled defensibility",
    "Distribution moats",
    "Ecosystem control",
    "Workflow embedding",
    "Proprietary data"
  ];

  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-approach-headline">
          Our Approach: The MOAT Framework<sup>™</sup>
        </h2>
        
        <div className="space-y-8">
          <Card className="hover-elevate">
            <CardContent className="p-8">
              <div className="space-y-4">
                <p className="text-lg">We don't help you adopt AI.</p>
                <p className="font-bold text-xl">We build what happens after: the defensibility layer your AI transformation is missing.</p>
                <p className="text-lg leading-relaxed">
                  While your competitors race to implement the same AI capabilities, we design the competitive architecture they cannot copy: the moats that sustain advantage when everyone has the same technology.
                </p>
              </div>
            </CardContent>
          </Card>

          <div>
            <h3 className="text-2xl font-bold mb-6">The MOAT Framework<sup>™</sup> identifies and activates four defensibility pillars:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {frameworkPillars.map((item, index) => (
                <Card key={index} className="hover-elevate" data-testid={`framework-item-${index}`}>
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                    <p className="text-base text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <Card className="hover-elevate bg-foreground text-background">
            <CardContent className="p-8">
              <div className="space-y-4">
                <div>
                  <p className="font-bold text-lg mb-1">This is not community management.</p>
                  <p className="font-bold text-lg mb-1">This is not AI implementation.</p>
                </div>
                <p className="text-lg">
                  This is AI defensibility strategy: building the assets that protect your business when features become commodities.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardContent className="p-8">
              <div className="space-y-4">
                <p className="text-lg">
                  Community-enabled defensibility is one powerful moat. Distribution, ecosystem control, workflow embedding, and proprietary data are others. We help you determine which combination creates lasting advantage for your specific business.
                </p>
                <div className="pt-4 space-y-2">
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-3">Defensibility Types</p>
                  <div className="grid md:grid-cols-2 gap-3">
                    {moatTypes.map((moat, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <p className="text-sm capitalize">{moat}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
