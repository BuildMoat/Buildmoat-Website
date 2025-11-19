import { Card, CardContent } from "@/components/ui/card";

export default function StrategicThreatNew() {
  const threats = [
    "Features can be copied.",
    "Pricing can be undercut.",
    "Speed can be matched.",
    "Product advantages are temporary.",
  ];

  const results = [
    "Rising CAC",
    "Falling loyalty",
    "Increasing price pressure",
    "And a race to the bottom.",
  ];

  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-threat-headline">
          The Strategic Threat: AI Commoditization of Products
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="hover-elevate">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">Losing product differentiation to AI.</h3>
              <div className="space-y-3">
                {threats.map((threat, index) => (
                  <p key={index} className="text-base text-muted-foreground" data-testid={`threat-${index}`}>
                    {threat}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">The result:</h3>
              <div className="space-y-3 mb-8">
                {results.map((result, index) => (
                  <p key={index} className="text-base text-muted-foreground" data-testid={`result-${index}`}>
                    {result}
                  </p>
                ))}
              </div>
              <div className="pt-6 border-t border-foreground/10">
                <p className="text-base mb-3">Most businesses respond by trying to out-market the competition.</p>
                <p className="font-bold text-lg">This is a losing game.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
