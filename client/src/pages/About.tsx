import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import communityImage from '@assets/stock_images/community_people_con_39b674f3.jpg';

export default function About() {
  const frameworkData = [
    { 
      pillar: "M - Mission Alignment", 
      function: "Define the belief that binds the community." 
    },
    { 
      pillar: "O - Organic Leadership", 
      function: "Structure growth without centralized control." 
    },
    { 
      pillar: "A - Authentic Engagement", 
      function: "Create belonging, not manufactured interaction." 
    },
    { 
      pillar: "T - Tribal Identity", 
      function: "Forge identity strong enough to create advocacy." 
    }
  ];

  const comparisonData = [
    { typical: "Optimises engagement metrics", buildmoat: "Builds competitive defensibility" },
    { typical: "Uses community management language", buildmoat: "Speaks CAC, LTV, margin, and survival" },
    { typical: "Starts with platforms and content", buildmoat: "Starts with identity and belonging" },
    { typical: "Treats community as marketing", buildmoat: "Treats community as moat" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-about-headline">
              We Help Businesses Build Moats That AI Cannot Replicate.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              The future belongs to businesses that create belonging, not just products.
            </p>
          </div>

          {/* The Shift */}
          <Card className="hover-elevate mb-12">
            <CardContent className="p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">The Shift</h2>
              <div className="space-y-4 text-lg">
                <p>AI is collapsing differentiation faster than most businesses can respond.</p>
                <div className="space-y-2 text-muted-foreground">
                  <p>Features can be copied.</p>
                  <p>Pricing can be undercut.</p>
                  <p>Customer experience can be automated.</p>
                </div>
                <p className="pt-4 font-bold">But shared identity and belonging cannot be replicated.</p>
                <p className="text-xl font-bold pt-4">The only defensible strategic advantage left is community as moat.</p>
              </div>
            </CardContent>
          </Card>

          {/* Where This Began */}
          <Card className="hover-elevate mb-12 bg-muted/30">
            <CardContent className="p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Where This Began</h2>
              <div className="space-y-4 text-lg">
                <p>We didn't learn community from frameworks, conferences, or marketing theory.</p>
                <p className="font-semibold">We learned by building communities from scratch, with no budget, no platform, and no authority:</p>
                <div className="pl-6 space-y-2 text-muted-foreground">
                  <p>WhatsApp groups</p>
                  <p>Local business networks</p>
                  <p>Grassroots interest communities</p>
                </div>
                <div className="pt-6 space-y-3">
                  <p className="font-semibold">What we saw was consistent:</p>
                  <div className="pl-6 space-y-2">
                    <p>People will move mountains for shared identity.</p>
                    <p>Belonging produces loyalty that money cannot buy.</p>
                    <p>Communities can scale without central control when identity is strong.</p>
                  </div>
                </div>
                <p className="pt-6 font-bold">This insight became the foundation of our work.</p>
              </div>
            </CardContent>
          </Card>

          {/* Proof in Practice */}
          <Card className="hover-elevate mb-12">
            <CardContent className="p-8 md:p-10">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">Proof in Practice</h2>
                  <div className="space-y-4 text-lg">
                    <p>We applied these principles to create two hyperlocal communities:</p>
                    <div className="text-2xl font-bold my-6">
                      <p>BroxTown</p>
                      <p>HertsTown</p>
                    </div>
                    <div className="space-y-2">
                      <p>Both built without paid acquisition.</p>
                      <p>Both now serve as economic ecosystems of collaboration and support.</p>
                    </div>
                    <div className="pt-6">
                      <p className="font-semibold mb-4">Both demonstrate the predictable pattern:</p>
                      <p className="text-xl font-bold">When identity is clear, community grows itself.</p>
                    </div>
                    <p className="pt-6 font-bold">This is not theoretical.<br />
                    It is lived. It is repeatable. It is strategically weaponizable.</p>
                  </div>
                </div>
                <div>
                  <img 
                    src={communityImage} 
                    alt="Community collaboration" 
                    className="w-full h-auto object-cover rounded-sm"
                    data-testid="image-community"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* The MOAT Framework */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">The MOAT Framework<sup>™</sup></h2>
            <p className="text-lg mb-6">
              We developed The MOAT Framework<sup>™</sup> to help organizations build communities that serve as defensible business moats:
            </p>
            <Card className="hover-elevate">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-foreground/10 bg-muted/20">
                        <th className="text-left p-4 font-semibold text-sm">Pillar</th>
                        <th className="text-left p-4 font-semibold text-sm">Function</th>
                      </tr>
                    </thead>
                    <tbody>
                      {frameworkData.map((item, index) => (
                        <tr key={index} className="border-b border-foreground/10 last:border-b-0">
                          <td className="p-4 font-semibold text-sm">{item.pillar}</td>
                          <td className="p-4 text-sm">{item.function}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
            <p className="text-lg font-bold mt-6">
              This framework transforms community from communications into strategy.
            </p>
          </div>

          {/* Why BuildMoat Is Different */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Why BuildMoat Is Different</h2>
            <Card className="hover-elevate bg-muted/30">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-foreground/10">
                        <th className="text-left p-4 font-semibold text-sm">Typical Community Consulting</th>
                        <th className="text-left p-4 font-semibold text-sm">BuildMoat</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonData.map((item, index) => (
                        <tr key={index} className="border-b border-foreground/10 last:border-b-0">
                          <td className="p-4 text-sm text-muted-foreground">{item.typical}</td>
                          <td className="p-4 text-sm font-semibold">{item.buildmoat}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
            <p className="text-lg font-bold mt-6">
              This is not about hype.<br />
              This is about structural business survival in an AI-driven market.
            </p>
          </div>

          {/* Final CTA */}
          <Card className="hover-elevate bg-foreground text-background">
            <CardContent className="p-10 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                If Your Advantage Is Weakening - Now Is the Time
              </h2>
              <p className="text-lg mb-6 max-w-3xl mx-auto">
                The businesses building communities today will have impenetrable competitive moats in 24 months.
              </p>
              <p className="text-lg mb-10">
                Those who wait will compete on price and commoditization.
              </p>
              <p className="text-xl font-bold mb-8">Choose your side.</p>
              <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
                <Button 
                  variant="outline" 
                  className="rounded-full px-10 py-6 text-lg bg-background text-foreground border-background hover:bg-background/90 group"
                  data-testid="button-about-cta"
                >
                  <span>Book a Free Moat Assessment</span>
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
