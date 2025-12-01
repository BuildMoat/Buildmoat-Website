import { Card, CardContent } from "@/components/ui/card";

export default function StrategicThreatNew() {
  const threats = [
    "Features can be copied.",
    "Pricing can be undercut.",
    "Speed can be matched.",
    "Expertise can be replicated.",
  ];

  const results = [
    "Rising acquisition costs.",
    "Falling loyalty.",
    "Increasing price pressure.",
    "A race to the bottom.",
  ];

  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-threat-headline">
            The Strategic Threat: AI Commoditisation
          </h2>
          <p className="text-xl md:text-2xl font-semibold">
            Your competitive advantages are eroding.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card className="hover-elevate">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {threats.map((threat, index) => (
                  <p key={index} className="text-base" data-testid={`threat-${index}`}>
                    {threat}
                  </p>
                ))}
              </div>
              <p className="text-lg font-semibold mt-4 pt-4 border-t border-foreground/10">
                What took years to build gets commoditised in months.
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardContent className="p-6">
              <p className="text-lg font-bold mb-3">The result:</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-4">
                {results.map((result, index) => (
                  <p key={index} className="text-base" data-testid={`result-${index}`}>
                    {result}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="hover-elevate">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-6 items-center">
              <div>
                <p className="text-base leading-relaxed">
                  Most businesses respond by building more capabilities. Shipping faster. Spending more on acquisition.
                </p>
              </div>
              <div>
                <p className="text-base leading-relaxed">
                  <span className="font-bold">This is a losing game.</span> Your competitors have the same AI tools. They're making the same improvements.
                </p>
              </div>
              <div>
                <p className="text-lg font-bold leading-relaxed">
                  The winners won't be the ones who adopt AI fastest. They'll be the ones who build what AI cannot copy.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
