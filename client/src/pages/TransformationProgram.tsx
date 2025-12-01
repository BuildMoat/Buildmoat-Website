import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export default function TransformationProgram() {
  const included = [
    "Business model redesign and competitive moat analysis",
    "Identity architecture and cultural operating system development",
    "Founding member recruitment and community launch execution",
    "Team training and MOAT methodology knowledge transfer",
    "Integration across sales, product, and customer success",
    "Measurement framework and executive defensibility reporting"
  ];

  const moatTypes = [
    {
      title: "Community-Enabled Defensibility",
      description: "The primary mechanism: identity, belonging, and human connection that compounds into switching costs."
    },
    {
      title: "Distribution Moats",
      description: "Owned audiences and attention that AI cannot access."
    },
    {
      title: "Proprietary Data",
      description: "Behavioural insights and patterns competitors cannot replicate."
    },
    {
      title: "Ecosystem Control",
      description: "Platforms and dependencies that create structural lock-in."
    },
    {
      title: "Workflow Embedding",
      description: "Operational integration that makes switching painful."
    }
  ];

  const forWhom = [
    "See defensibility as existential strategy, not marketing tactics",
    "Have secured budget and leadership commitment",
    "Are willing to redesign how they create value",
    "Understand this is measured in years of defensibility, not months of engagement"
  ];

  const outcomes = [
    "Pricing power because customers buy belonging, not features",
    "Organic growth driven by member advocacy",
    "Competitive positioning that cannot be replicated, automated, or commoditised",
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
              Defensibility Transformation Programme
            </h1>
            <p className="text-2xl md:text-3xl font-bold mb-4">
              Rebuild your business around what AI can't copy
            </p>
            <p className="text-xl text-muted-foreground">
              From £180,000 | 9-12 Months
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-12">
            <Card className="border-l-4 border-l-foreground">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed">
                  We redesign your competitive architecture with defensibility at the core: transforming how you create value, retain customers, and protect against commoditisation.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* The Challenge */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
            <p className="text-lg leading-relaxed mb-4">
              AI is commoditising your expertise. Competitors copy your features in months. Your customers can't tell you apart.
            </p>
            <p className="text-lg leading-relaxed">
              You don't need a community initiative. You need a moat: something so deeply embedded in your business that competitors can't replicate it even when they see exactly what you're doing.
            </p>
          </div>

          {/* Moat Types */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Multiple Moat Integration</h2>
            <p className="text-lg leading-relaxed mb-6">
              Community-enabled defensibility is the primary mechanism, but we assess and integrate other moats where relevant:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {moatTypes.map((moat, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-2">{moat.title}</h3>
                    <p className="text-base text-muted-foreground">{moat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* What's Included */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">What's Included</h2>
            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="space-y-3">
                  {included.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Who This Is For */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Best For</h2>
            <p className="text-lg leading-relaxed mb-6">£1M-£50M businesses ready for comprehensive defensibility transformation. Organisations that:</p>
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
            <Card className="bg-foreground text-background mb-6">
              <CardContent className="p-8">
                <p className="text-xl leading-relaxed font-bold">
                  A business with genuine defensibility: pricing power, organic growth, and competitive positioning that cannot be replicated, automated, or commoditised.
                </p>
              </CardContent>
            </Card>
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
                  <p className="text-2xl font-bold">From £180,000</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Timeline</p>
                  <p className="text-2xl font-bold">9-12 months</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Format</p>
                  <p className="text-2xl font-bold">Weekly + Hands-on</p>
                </div>
              </div>
              <p className="text-base leading-relaxed text-muted-foreground">
                For businesses where AI commoditisation represents an existential threat, and defensibility is the strategic priority. The ROI is measured in sustainable competitive advantage, not marketing metrics.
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
