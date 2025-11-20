import { Card, CardContent } from "@/components/ui/card";

export default function OurApproachNew() {
  const framework = [
    { title: "Identity & Purpose", description: "The reason to belong" },
    { title: "Cultural Signals & Rituals", description: "The glue of participation" },
    { title: "Participation Architecture", description: "How members contribute" },
    { title: "Value Stack", description: "Why they stay" },
    { title: "Stewardship & Evolution", description: "How the moat strengthens over time" },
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
              <div className="space-y-4 text-lg">
                <p>We don't "grow communities."</p>
                <p className="font-bold text-xl">We design AI-proof competitive moats around shared identity and belief using community-led product development.</p>
              </div>
            </CardContent>
          </Card>

          <div>
            <h3 className="text-xl font-semibold mb-6">The MOAT Framework<sup>™</sup> for community moat building focuses on:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {framework.map((item, index) => (
                <Card key={index} className="hover-elevate" data-testid={`framework-item-${index}`}>
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <Card className="hover-elevate bg-foreground text-background">
            <CardContent className="p-8">
              <div className="space-y-3 text-lg">
                <p>This is not community management.</p>
                <p className="font-bold text-xl">This is community-led growth strategy for defensible businesses in the age of AI.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
