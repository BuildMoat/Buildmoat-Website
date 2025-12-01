import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export default function FoundationBuild() {
  const included = [
    {
      title: "Defensibility Positioning and Purpose Design",
      description: "The foundational work that determines everything else: who this community is for, what identity they share, and why they'll show up without being paid to."
    },
    {
      title: "Founding Member Identification and Outreach Strategy",
      description: "The specific people who will seed your community: the precise approach to invite them in a way that feels like selection, not desperation."
    },
    {
      title: "Platform Selection and Setup",
      description: "The right infrastructure for your community (not what's trendy). Configured properly from day one to support growth without requiring migration later."
    },
    {
      title: "Rituals, Programming, and Activation Architecture",
      description: "The recurring touchpoints, content rhythms, and engagement loops that make your community feel alive and keep members coming back without constant manual effort."
    },
    {
      title: "First 90 Days of Launch Execution",
      description: "Active guidance through the critical launch window: member onboarding, early programming, momentum building, and course correction as you learn what works."
    }
  ];

  const forWhom = [
    "Made the strategic decision to build community-enabled defensibility",
    "Secured internal buy-in and budget",
    "Committed leadership bandwidth for launch",
    "Zero tolerance for \"let's just try stuff and see what happens\""
  ];

  const outcomes = [
    "Active members who engage regularly because they want to, not because you're begging them to",
    "Organic growth through member-driven referrals and word-of-mouth",
    "Established rituals that run with minimal intervention",
    "Proof of concept that justifies expanded investment"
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
              You've decided community is your strategy. Now comes the hard part: actually building it.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Most community launches fail in the first 90 days. Not from lack of effort, but from launching with the wrong positioning, recruiting the wrong people, or building rituals that feel forced rather than authentic.
            </p>
            <p className="text-lg leading-relaxed">
              You can't afford to get this wrong. A failed community launch doesn't just waste time and money: it burns trust with the exact people you need most.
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
            <p className="text-lg leading-relaxed mb-6">Established businesses ready to build community-enabled defensibility from the ground up. Organisations that have:</p>
            <div className="space-y-3 mb-6">
              {forWhom.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-lg font-bold">
              This is for businesses treating community as essential infrastructure, not a marketing experiment.
            </p>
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
            <p className="text-lg leading-relaxed">
              More importantly, you've built something competitors can't copy by throwing money at it.
            </p>
          </div>

          {/* What Happens Next */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">What Happens Next</h2>
            <p className="text-lg leading-relaxed mb-4">
              Your community foundation is built. Members are engaged. Growth is happening organically.
            </p>
            <p className="text-lg leading-relaxed mb-4">Now you're ready to either:</p>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                <p className="text-lg">Scale independently with your internal team, or</p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                <p className="text-lg">Accelerate with the Defensibility Transformation Programme to turn your community into a full competitive moat</p>
              </div>
            </div>
            <p className="text-xl font-bold">Either way, you've built something real.</p>
          </div>

          {/* Investment Details */}
          <Card className="mb-12 bg-muted/30">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-6 mb-6">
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
              <p className="text-base leading-relaxed text-muted-foreground">
                If community reduces your CAC by 30% and increases retention by 20%, it pays for itself quickly. This isn't cost: it's strategic investment in defensible competitive advantage.
              </p>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="default" 
                className="rounded-full px-10 py-6 text-lg group"
                data-testid="button-foundation-cta"
              >
                <span>Book Discovery Call</span>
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
