import { Card, CardContent } from "@/components/ui/card";

export default function WhoWeWorkWith() {
  const criteria = [
    "Are experiencing increasing competitive pressure",
    "Are founder-led or leadership-driven",
    "Understand that product advantage is no longer enough",
    "Want to build long-term defensibility, not short-term engagement",
  ];

  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-who-headline">
          Who We Work With
        </h2>
        
        <Card className="hover-elevate">
          <CardContent className="p-10 md:p-12">
            <p className="text-lg mb-8">We work with businesses who:</p>
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {criteria.map((item, index) => (
                <div key={index} className="flex items-start gap-4" data-testid={`criteria-item-${index}`}>
                  <div className="w-2 h-2 bg-foreground rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-base">{item}</p>
                </div>
              ))}
            </div>

            <p className="text-xl md:text-2xl font-bold pt-6 border-t border-foreground/10">
              If that's you, we should talk.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
