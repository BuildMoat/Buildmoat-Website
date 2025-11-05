import { Card, CardContent } from "@/components/ui/card";

export default function DefensiveAdvantageNew() {
  return (
    <section className="py-16 px-6 lg:px-12 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-advantage-headline">
          The Defensive Advantage
        </h2>
        
        <Card className="hover-elevate">
          <CardContent className="p-10 md:p-12">
            <div className="space-y-6">
              <p className="text-xl">There is one advantage AI cannot replicate:</p>
              <p className="text-4xl md:text-5xl font-bold">Belonging.</p>
              
              <div className="pt-6 space-y-4 text-lg">
                <p>Brands that create identity, community, and meaning<br />
                build defensible positions competitors cannot invade.</p>
                <p>Customers don't just buy from them —<br />
                they belong to them.</p>
                <p className="font-bold text-2xl pt-4">This is a moat.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
