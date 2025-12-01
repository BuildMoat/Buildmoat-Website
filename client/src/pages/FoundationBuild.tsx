import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export default function FoundationBuild() {
  const included = [
    {
      title: "Defensibility Positioning and Purpose Design",
      description: "Who this is for, what identity they share, and why they'll show up without being paid to."
    },
    {
      title: "Founding Member Identification and Outreach",
      description: "The specific people who will seed your community and the approach that feels like selection, not desperation."
    },
    {
      title: "Platform Selection and Setup",
      description: "The right infrastructure configured properly from day one, not what's trendy."
    },
    {
      title: "Rituals and Activation Architecture",
      description: "Recurring touchpoints and engagement loops that keep members returning without constant manual effort."
    },
    {
      title: "First 90 Days Launch Execution",
      description: "Active guidance through the critical window: onboarding, programming, momentum building, and course correction."
    }
  ];

  const forWhom = [
    "Made the strategic decision to build this moat",
    "Secured internal buy-in and budget",
    "Committed leadership bandwidth for launch",
    "Treating community as infrastructure, not experiment"
  ];

  const outcomes = [
    "Active members who engage because they want to",
    "Organic growth through referrals and word-of-mouth",
    "Established rituals running with minimal intervention",
    "Proof of concept justifying expanded investment"
  ];

  const nextSteps = [
    "Scale independently with your internal team, or",
    "Accelerate with the Transformation Programme to build a full competitive moat"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4" data-testid="text-foundation-headline">
              Defensibility Foundation Programme
            </h1>
            <p className="text-2xl md:text-3xl font-bold mb-4">
              From zero to functioning moat in 90 days
            </p>
            <p className="text-xl text-muted-foreground">
              £15,000-£50,000 | 3-6 Months
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-12">
            <Card className="border-l-4 border-l-foreground">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed">
                  We guide you through designing, launching, and activating your first community-enabled defensive asset: an identity-led network that generates growth without paid acquisition.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* The Challenge */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
            <p className="text-lg leading-relaxed mb-4">
              You've decided to build community-enabled defensibility. Now comes the hard part.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Most launches fail in the first 90 days. Not from lack of effort, but from wrong positioning, wrong people, or rituals that feel forced rather than authentic.
            </p>
            <p className="text-lg leading-relaxed">
              You can't afford to get this wrong. A failed launch doesn't just waste resources. It burns trust with the exact people you need most.
            </p>
          </div>

          {/* What's Included */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">What's Included</h2>
            <div className="space-y-6">
              {included.map((item, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3">{index + 1}. {item.title}</h3>
                    <p className="text-base leading-relaxed text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Who This Is For */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Best For</h2>
            <p className="text-lg leading-relaxed mb-6">Established businesses ready to build community-enabled defensibility from the ground up:</p>
            <div className="space-y-3 mb-6">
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
                  A functioning community that generates its own energy, growth, and loyalty: your first layer of defensibility against AI commoditisation.
                </p>
              </CardContent>
            </Card>
            <p className="text-lg leading-relaxed mb-6">You'll have:</p>
            <div className="space-y-3 mb-6">
              {outcomes.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-lg leading-relaxed font-bold">
              More importantly: something competitors can't copy by throwing money at it.
            </p>
          </div>

          {/* What Happens Next */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">What Happens Next</h2>
            <p className="text-lg leading-relaxed mb-4">
              Your foundation is built. Members are engaged. Growth is organic.
            </p>
            <p className="text-lg leading-relaxed mb-4">Now you're ready to either:</p>
            <div className="space-y-3 mb-6">
              {nextSteps.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-xl font-bold">Either way, you've built something real.</p>
          </div>

          {/* Investment Details */}
          <Card className="mb-12 bg-muted/30">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Investment</p>
                  <p className="text-2xl font-bold">£15,000-£50,000</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Timeline</p>
                  <p className="text-2xl font-bold">3-6 months</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Format</p>
                  <p className="text-2xl font-bold">Weekly + Support</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="default" 
                className="rounded-full px-10 py-6 text-lg group"
                data-testid="button-foundation-cta"
              >
                <span>Book discovery call</span>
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
