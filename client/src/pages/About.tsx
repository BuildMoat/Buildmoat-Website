import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Shield, Target, Users, Sparkles, Clock } from "lucide-react";
import communityImage from '@assets/stock_images/community_people_con_39b674f3.jpg';

export default function About() {
  const frameworkData = [
    { 
      pillar: "M: Mission Alignment", 
      function: "Shared belief that competitors cannot manufacture." 
    },
    { 
      pillar: "O: Organic Leadership and Ownership Architecture", 
      function: "Advocacy and co-ownership that money cannot buy." 
    },
    { 
      pillar: "A: Authentic Engagement and Audience Activation", 
      function: "Human connection that compounds into switching costs." 
    },
    { 
      pillar: "T: Tribal Identity and Trust Transformations", 
      function: "Identity-level loyalty that makes leaving feel like loss." 
    }
  ];

  const comparisonData = [
    { typical: "Optimises engagement metrics", buildmoat: "Builds competitive defensibility" },
    { typical: "Treats community as marketing", buildmoat: "Treats community as strategic infrastructure" },
    { typical: "Starts with platforms and content", buildmoat: "Starts with identity and belonging" },
    { typical: "Speaks engagement language", buildmoat: "Speaks acquisition cost, lifetime value and survival" },
    { typical: "Separate from AI strategy", buildmoat: "Completes AI strategy" }
  ];

  const whoWeWorkWith = [
    "Founders who understand that capabilities alone will not protect them",
    "Executives responsible for AI transformation who need a defensibility layer",
    "Product leaders watching their features become commoditised",
    "Boards asking serious questions about sustainable advantage in the age of AI"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="mb-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-about-headline">
              About BuildMoat
            </h1>
            <p className="text-3xl md:text-4xl font-bold mb-8">
              We Build What AI Cannot Copy
            </p>
          </div>

          {/* The Gap */}
          <section className="mb-16">
            <Card className="border-l-4 border-l-foreground">
              <CardContent className="p-8 md:p-10">
                <p className="text-xl font-medium mb-6 leading-relaxed">
                  AI transformation has a hidden gap.
                </p>
                <p className="text-lg opacity-80 leading-relaxed mb-4">
                  Every organisation is investing in capabilities. So are their competitors. The technology gap is shrinking, not expanding. AI is accelerating parity, not preventing it.
                </p>
                <p className="text-lg opacity-80 leading-relaxed">
                  BuildMoat fills the strategic gap most AI programmes overlook. We build the defensibility layer that sustains competitive advantage when capabilities reach parity. That layer is human. It is cultural. It is structural. It is the part of your business AI cannot copy.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* The Problem We Exist To Solve */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">The Problem We Exist To Solve</h2>
            
            <div className="space-y-6 mb-8">
              <p className="text-2xl font-bold">AI is collapsing differentiation across every sector.</p>
              
              <div className="space-y-3 text-lg opacity-80">
                <p>Features that once took years to replicate can now be cloned in weeks.</p>
                <p>Efficiency gains that once created cost advantages spread instantly.</p>
                <p>The capabilities you build today are the capabilities your competitors will match tomorrow.</p>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-8">
                <p className="text-xl opacity-80 leading-relaxed mb-4">
                  Most AI transformation focuses on adoption.
                </p>
                <p className="text-xl font-bold leading-relaxed mb-4">
                  Almost none focuses on what happens next.
                </p>
                <p className="text-lg opacity-80 leading-relaxed">
                  That next stage is when the market compresses, products converge and competition becomes brutal.
                </p>
              </CardContent>
            </Card>
            
            <p className="text-xl font-medium mt-8 leading-relaxed">
              BuildMoat exists to solve that problem. We design the competitive architecture that keeps you ahead when AI has made everything else equal.
            </p>
          </section>

          {/* Our Perspective */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Perspective</h2>
            
            <div className="grid md:grid-cols-2 gap-8 items-start mb-8">
              <div>
                <p className="text-lg opacity-80 leading-relaxed mb-6">
                  After 15 years in product, payments and strategy across Accenture, Mastercard, BMO Capital Markets, MUFG and the Bank of England, Emeka saw the same pattern everywhere. Features become commodities, and AI accelerates the erosion.
                </p>
                <p className="text-lg opacity-80 leading-relaxed mb-6">
                  High performing companies with superior technology are being copied and undercut.
                </p>
                <p className="text-lg font-medium leading-relaxed">
                  The organisations that remain resilient are not the ones with better features. They are the ones with assets competitors cannot replicate.
                </p>
              </div>
              <div>
                <img 
                  src={communityImage} 
                  alt="Community collaboration" 
                  className="w-full h-auto object-cover"
                  data-testid="image-community"
                />
              </div>
            </div>
            
            <Card className="bg-foreground text-background">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed mb-4">
                  The conclusion became unavoidable.
                </p>
                <p className="text-2xl font-bold leading-relaxed mb-4">
                  Technology can be copied. Identity, trust, belonging and human connection cannot.
                </p>
                <p className="text-lg opacity-90 leading-relaxed">
                  BuildMoat was created to turn this insight into a structured competitive methodology.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* The MOAT Framework */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The MOAT Framework™</h2>
            <p className="text-xl opacity-80 mb-8 leading-relaxed">
              The MOAT Framework is our structured system for building AI-proof competitive moats.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {frameworkData.map((item, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-2">{item.pillar}</h3>
                    <p className="text-base opacity-80">{item.function}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="space-y-4 text-lg opacity-80 leading-relaxed">
              <p>
                Community-enabled defensibility is one powerful moat.
              </p>
              <p>
                We also integrate distribution strength, proprietary behavioural data, workflow embedding and ecosystem control. Every organisation needs a different combination. We help you identify and build the mix that protects your business from AI-driven parity.
              </p>
            </div>
          </section>

          {/* How We Are Different */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">How We Are Different</h2>
            
            <Card className="mb-8">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-foreground/10 bg-muted/20">
                        <th className="text-left p-4 font-semibold text-sm">Typical Approach</th>
                        <th className="text-left p-4 font-semibold text-sm">BuildMoat Approach</th>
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
            
            <div className="space-y-4">
              <p className="text-xl font-bold">This is not community management.</p>
              <p className="text-xl font-bold">This is AI defensibility strategy.</p>
              <p className="text-lg opacity-80">It is the missing layer that makes your AI investment sustainable.</p>
            </div>
          </section>

          {/* Who We Work With */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Who We Work With</h2>
            
            <div className="space-y-4 mb-8">
              {whoWeWorkWith.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <Shield className="w-5 h-5 mt-1 flex-shrink-0 opacity-70" />
                  <p className="text-lg opacity-80">{item}</p>
                </div>
              ))}
            </div>
            
            <p className="text-xl font-medium leading-relaxed">
              If you see the parity curve coming, we are the partner who helps you stay ahead of it.
            </p>
          </section>

          {/* The Window */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">The Window</h2>
            
            <Card className="border-l-4 border-l-foreground mb-8">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <Clock className="w-8 h-8 flex-shrink-0 opacity-70" />
                  <div>
                    <p className="text-xl font-bold mb-4">There is a timing advantage.</p>
                    <p className="text-lg opacity-80 leading-relaxed mb-4">
                      Businesses that start building defensibility now will hold positions competitors cannot replicate within 18 to 24 months.
                    </p>
                    <p className="text-lg opacity-80 leading-relaxed">
                      Those who delay will end up competing on capabilities that everyone shares.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <p className="text-2xl font-bold">
              Moats compound. The earlier they are built, the wider the gap becomes.
            </p>
          </section>

          {/* Final CTA */}
          <section>
            <Card className="bg-foreground text-background">
              <CardContent className="p-10 md:p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">
                  Ready to build an AI-proof competitive moat?
                </h2>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/assessment">
                    <Button 
                      variant="outline" 
                      className="px-8 py-6 text-lg bg-background text-foreground border-background hover:bg-background/90"
                      data-testid="button-about-assessment"
                    >
                      Take the AI Defensibility Assessment
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
                    <Button 
                      variant="outline" 
                      className="px-8 py-6 text-lg border-background/50 text-background hover:bg-background/10"
                      data-testid="button-about-diagnostic"
                    >
                      Book Your Diagnostic
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
