import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const frameworkPillars = [
    {
      letter: "M",
      title: "Mission Alignment",
      description: "Define the belief that binds members together"
    },
    {
      letter: "O",
      title: "Organic Leadership",
      description: "Build community that scales without central control"
    },
    {
      letter: "A",
      title: "Authentic Engagement",
      description: "Create connection, not tactics"
    },
    {
      letter: "T",
      title: "Tribal Identity",
      description: "Turn customers into advocates and loyal defenders"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-40 pb-32 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-20" data-testid="text-services-headline">
            The MOAT Framework
          </h1>
          
          <div className="space-y-16 text-xl leading-relaxed">
            <section>
              <p className="text-2xl mb-12">A strategic system for building communities that create competitive advantage.</p>
              
              <div className="border border-foreground">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="font-semibold p-6 border-b md:border-b-0 md:border-r border-foreground bg-muted/20">
                    Pillar
                  </div>
                  <div className="font-semibold p-6 border-b md:border-b-0 border-foreground bg-muted/20">
                    What It Does
                  </div>
                </div>
                
                {frameworkPillars.map((pillar, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-2 border-t border-foreground" data-testid={`framework-pillar-${index}`}>
                    <div className="p-6 border-b md:border-b-0 md:border-r border-foreground">
                      <span className="font-semibold">{pillar.letter}</span> – {pillar.title}
                    </div>
                    <div className="p-6 border-b md:border-b-0 border-foreground">
                      {pillar.description}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="pt-16">
              <h2 className="text-4xl font-semibold mb-12">Proof</h2>
              <div className="space-y-6">
                <p>We used this framework to build two thriving communities in Hertfordshire:</p>
                <p className="text-2xl font-semibold">BroxTown & HertsTown</p>
                
                <div className="pl-6 space-y-3 pt-6">
                  <p>→ 95%+ retention</p>
                  <p>→ Zero CAC</p>
                  <p>→ Members generating business with each other</p>
                  <p>→ Built from scratch — no budget, no platform tricks</p>
                </div>
                
                <p className="pt-6 font-medium">If it works locally, it works globally — because it is human, not technology-dependent.</p>
              </div>
            </section>

            <section className="pt-16 border-t-2 border-foreground">
              <h2 className="text-4xl font-semibold mb-12">Start Here</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-3xl font-semibold mb-6">The MOAT Blueprint Session</h3>
                  <p className="text-2xl mb-6">£4,000 · 2 Weeks</p>
                  <p className="mb-8">A strategic diagnostic to determine whether community can become your defensible moat — and how to build it in the next 90 days.</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-6">
                  <Link href="/contact">
                    <Button 
                      variant="default" 
                      className="text-lg px-10 py-7"
                      data-testid="button-book-blueprint"
                    >
                      Book Your Blueprint Session
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button 
                      variant="outline" 
                      className="text-lg px-10 py-7"
                      data-testid="button-take-assessment"
                    >
                      Take the Free Moat Assessment
                    </Button>
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
