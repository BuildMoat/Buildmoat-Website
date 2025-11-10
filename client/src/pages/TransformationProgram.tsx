import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export default function TransformationProgram() {
  const phases = [
    {
      title: "Phase 1: Strategic Foundation",
      duration: "Weeks 1-8",
      items: [
        "Business model redesign with community as the core engine",
        "Competitive moat analysis and defensibility mapping",
        "Identity architecture development",
        "Stakeholder alignment and internal buy-in"
      ]
    },
    {
      title: "Phase 2: Community Build",
      duration: "Weeks 9-20",
      items: [
        "Founding member strategy and recruitment",
        "Platform architecture and technical setup",
        "Ritual and programming design",
        "Cultural operating system development"
      ]
    },
    {
      title: "Phase 3: Activation & Evolution",
      duration: "Weeks 21-36",
      items: [
        "Launch execution and momentum building",
        "Team training and knowledge transfer",
        "Measurement framework and executive reporting",
        "Integration across business functions",
        "Organic growth engine development"
      ]
    }
  ];

  const forWhom = [
    "See community as existential strategy, not marketing tactics",
    "Have secured budget and leadership commitment",
    "Are willing to redesign how they create value",
    "Understand this is measured in years of defensibility, not months of engagement"
  ];

  const outcomes = [
    "Strategic defensibility that survives AI commoditisation",
    "Organic growth driven by member advocacy",
    "Pricing power because customers buy belonging, not features",
    "Cultural depth that makes you genuinely irreplaceable"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4" data-testid="text-transformation-headline">
              MOAT Transformation Program
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground mb-8">
              £40,000–£80,000 | 6–9 Months
            </p>
          </div>

          {/* The Challenge */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
            <p className="text-lg leading-relaxed mb-4">
              AI is commoditising your expertise. Competitors copy your features in months. Your customers can't tell you apart.
            </p>
            <p className="text-lg leading-relaxed">
              You don't need a community initiative. You need a moat—something so deeply embedded in your business that competitors can't replicate it even when they see exactly what you're doing.
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">What It Is</h2>
            <p className="text-xl leading-relaxed mb-4 font-bold">
              The complete program to transform community from a marketing experiment into your primary competitive advantage.
            </p>
            <p className="text-lg leading-relaxed">
              Over 6-9 months, we rebuild your business around community—shifting from transactional relationships to tribal belonging, from feature differentiation to identity alignment, from paid acquisition to organic advocacy.
            </p>
          </div>

          {/* What's Included */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">What's Included</h2>
            <div className="space-y-6">
              {phases.map((phase, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold">{phase.title}</h3>
                      <span className="text-sm font-semibold text-muted-foreground uppercase">{phase.duration}</span>
                    </div>
                    <div className="space-y-2">
                      {phase.items.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <p className="text-base">{item}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Service Tiers */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">Service Tiers</h2>
            <div className="space-y-6">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">Standard</h3>
                    <span className="text-2xl font-bold">£40,000–£60,000</span>
                  </div>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Complete transformation with strategic guidance, implementation support, and team training.
                  </p>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">Premium</h3>
                    <span className="text-2xl font-bold">£65,000–£80,000</span>
                  </div>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Everything in Standard, plus extensive stakeholder management for complex organizations navigating board dynamics, cross-functional dependencies, or significant internal resistance.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Who This Is For */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Who This Is For</h2>
            <p className="text-lg leading-relaxed mb-6">Organizations that:</p>
            <div className="space-y-3">
              {forWhom.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* The Outcome */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Outcome</h2>
            <p className="text-xl leading-relaxed mb-6 font-bold">
              A business model that competitors can't replicate:
            </p>
            <div className="space-y-3 mb-6">
              {outcomes.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
            <Card className="bg-muted/30 border-l-4 border-l-foreground">
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed mb-3">
                  You'll have answered: "Why would anyone choose us when AI can do this cheaper and faster?"
                </p>
                <p className="text-xl font-bold">
                  Because what you've built can't be automated, copied, or commoditised.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Investment Details */}
          <Card className="mb-12 bg-muted/30">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Investment</p>
                  <p className="text-xl font-bold mb-1">Standard: £40,000–£60,000</p>
                  <p className="text-xl font-bold">Premium: £65,000–£80,000</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Timeline</p>
                  <p className="text-2xl font-bold">6–9 months</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Format</p>
                  <p className="text-2xl font-bold">Weekly + Hands-on</p>
                </div>
              </div>
              <p className="text-base leading-relaxed text-muted-foreground">
                If community reduces your CAC by 30% and increases retention by 20%, it pays for itself quickly. This isn't cost—it's strategic investment in defensible competitive advantage.
              </p>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="default" 
                className="rounded-full px-10 py-6 text-lg group"
                data-testid="button-transformation-cta"
              >
                <span>Book Transformation Call</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
