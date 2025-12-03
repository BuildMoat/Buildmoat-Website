import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export default function BlueprintSession() {
  const whatYouGain = [
    {
      title: "Clear Go/No-Go Decision on Community as Strategy",
      description: "Not every business should build community. You'll know definitively whether this is your path and have the evidence to justify it to stakeholders."
    },
    {
      title: "Identity-Based Community Positioning Statement",
      description: "The precise articulation of who your community serves, what tribal identity they share, and why they'll choose you over AI-generated alternatives."
    },
    {
      title: "90-Day Activation Roadmap",
      description: "A concrete, sequenced plan to launch your community strategy without disrupting current operations. No theory, just the specific actions, ownership, and milestones."
    },
    {
      title: "Leadership-Ready Strategic Narrative",
      description: "The board-level case for why community is your defensible moat, complete with competitive analysis, risk assessment, and expected outcomes."
    }
  ];

  const forWhom = [
    "Exploring community for the first time and need strategic clarity",
    "Struggling to justify the investment internally",
    "Uncertain if community fits their business model",
    "Looking for confidence before committing to full transformation"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4" data-testid="text-blueprint-headline">
              Defensibility Strategy Workshop
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground mb-8">
              £4,000 | 4-Hour Strategy Workshop
            </p>
          </div>

          {/* The Challenge */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
            <p className="text-lg leading-relaxed">
              You know AI is commoditising your industry. You've heard community might be the answer. But you're not sure if it actually makes sense for your business, or how to make it work without wasting six months and £50,000 finding out.
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">What It Is</h2>
            <p className="text-lg leading-relaxed mb-4">
              A focused 4-hour strategy workshop to determine if community can become your defensible moat, and how to activate it within 90 days.
            </p>
            <p className="text-lg leading-relaxed">
              In this intensive session, we'll dissect your business model, competitive landscape, and customer dynamics to answer one critical question: Can community become your AI-proof competitive advantage?
            </p>
          </div>

          {/* What You'll Gain */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">What You'll Gain</h2>
            <div className="space-y-8">
              {whatYouGain.map((item, index) => (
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
            <h2 className="text-3xl font-bold mb-6">Who This Is For</h2>
            <p className="text-lg leading-relaxed mb-6">Founders and business leaders who are:</p>
            <div className="space-y-3">
              {forWhom.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* The Process */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Workshop Process</h2>
            <div className="space-y-6">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Hour 1-2: Deep Diagnostic</h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Business model analysis, competitive assessment, MOAT Assessment review, customer dynamics mapping
                  </p>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Hour 3-4: Strategy Synthesis</h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Positioning development, 90-day roadmap creation, strategic narrative refinement, leadership presentation framework
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* What Happens Next */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">What Happens Next</h2>
            <p className="text-lg leading-relaxed mb-4">
              At the end of the workshop, you'll have everything you need to either:
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                <p className="text-lg">Move forward confidently with a proven roadmap, or</p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                <p className="text-lg">Walk away knowing community isn't your answer (and what is)</p>
              </div>
            </div>
            <p className="text-xl font-bold">Either way, you'll stop wondering and start knowing.</p>
          </div>

          {/* Investment Details */}
          <Card className="mb-12 bg-muted/30">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Investment</p>
                  <p className="text-2xl font-bold">£4,000</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Duration</p>
                  <p className="text-2xl font-bold">4 hours</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Format</p>
                  <p className="text-2xl font-bold">Virtual</p>
                </div>
              </div>
              <p className="text-base leading-relaxed text-muted-foreground">
                If community reduces your CAC by 30% and increases retention by 20%, it pays for itself quickly. This isn't cost. It's strategic investment in defensible competitive advantage.
              </p>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <a href="https://calendly.com/emekaogb/community-moat-blueprint" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="default" 
                className="rounded-full px-10 py-6 text-lg group"
                data-testid="button-blueprint-cta"
              >
                <span>Book Your Defensibility Strategy Workshop</span>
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
