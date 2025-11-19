import { Card, CardContent } from "@/components/ui/card";

export default function DefensiveAdvantageNew() {
  return (
    <section className="py-16 px-6 lg:px-12 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-white" data-testid="text-advantage-headline">
          The Defensive Advantage: Community as a Moat
        </h2>
        
        <Card className="hover-elevate bg-black border-white/20">
          <CardContent className="p-10 md:p-12">
            <div className="space-y-6 text-white">
              <p className="text-xl text-white/90">There is one competitive advantage AI cannot replicate:</p>
              <p className="text-4xl md:text-5xl font-bold text-white">Belonging.</p>
              
              <div className="pt-6 space-y-4 text-lg">
                <p className="text-white/90">Brands that create identity, community, and meaning<br />
                build community-led competitive advantages competitors cannot invade.</p>
                <p className="text-white/90">Customers don't just buy from them -<br />
                they belong to them.</p>
                <p className="font-bold text-2xl pt-4 text-white">Community as a defensible advantage.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
