import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check, X } from "lucide-react";

export default function StrategicAdvisory() {
  const whatYouGain = [
    {
      title: "Monthly Strategic Steering",
      description: "Direct access to cut through noise, refocus on what actually builds defensibility, and make high-stakes decisions with confidence."
    },
    {
      title: "Defensibility Scoring and Executive Reporting",
      description: "Quarterly measurement against the MOAT Framework with board-ready reporting that proves this isn't a cost centre. It's competitive infrastructure."
    },
    {
      title: "Identity Architecture Development",
      description: "The nuanced work that transforms customers into believers. The difference between retention and loyalty competitors cannot replicate."
    },
    {
      title: "Team Capability Building",
      description: "Your team learns to think strategically about defensibility, not tactically. They stop asking \"what should we post?\" and start asking \"what makes us irreplaceable?\""
    },
    {
      title: "On-Call Strategic Guidance",
      description: "When facing platform changes, pricing decisions, partnership opportunities, or competitive threats, you have someone who understands your defensive architecture in your corner."
    },
    {
      title: "Multi-Moat Assessment",
      description: "Ongoing evaluation of distribution, data, ecosystem, and workflow embedding opportunities to compound your position."
    }
  ];

  const forWhom = [
    "Past the \"let's try this\" phase",
    "Leadership who understands defensibility is strategic, not tactical",
    "Teams executing well but lacking strategic direction",
    "Building multiple moat types requiring ongoing guidance"
  ];

  const outcomes = [
    "Strategic clarity on how defensibility drives business outcomes",
    "Executive confidence in your competitive architecture",
    "Team evolution from tactical execution to strategic thinking",
    "Measurable defensibility that proves ROI in terms boards understand",
    "Switching costs that are emotional, not just financial"
  ];

  const notFor = [
    "Community management support",
    "Tactical execution help",
    "Content creation services",
    "Event planning assistance"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4" data-testid="text-advisory-headline">
              Strategic Advisory
            </h1>
            <p className="text-2xl md:text-3xl font-bold mb-4">
              Ongoing partnership for building and strengthening your moat
            </p>
            <p className="text-xl text-muted-foreground">
              £5,000-£15,000/month | Minimum 6 months
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-12">
            <Card className="border-l-4 border-l-foreground">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed">
                  Continuous strategic guidance to ensure your defensibility assets compound into genuine competitive moats, not vanity metrics or engagement theatre.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* The Challenge */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
            <p className="text-lg leading-relaxed mb-4">
              You've built defensibility foundations. Activity is happening. Leadership is satisfied.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              But you're not sure if you're building a moat or just an expensive distraction.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Your team tracks engagement metrics while competitors study your playbook. Differentiation erodes faster than your defensive position strengthens.
            </p>
            <p className="text-xl font-bold mb-4">Busy doesn't equal defensible.</p>
            <p className="text-lg leading-relaxed">
              Without strategic oversight, defensibility initiatives plateau. They become easy to replicate and impossible to justify at budget time.
            </p>
          </div>

          {/* What You Gain */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">What You Gain</h2>
            <div className="space-y-6">
              {whatYouGain.map((item, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-base leading-relaxed text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Who This Is For */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Best For</h2>
            <p className="text-lg leading-relaxed mb-6">Organisations with defensibility foundations already in place that need strategic partnership to compound their advantage:</p>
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
                  Your defensive assets stop being nice-to-have and become genuinely difficult to compete against.
                </p>
              </CardContent>
            </Card>
            <p className="text-lg leading-relaxed mb-6">Over 6-12 months:</p>
            <div className="space-y-3 mb-6">
              {outcomes.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-lg leading-relaxed">
              You'll have a position competitors study but cannot replicate, because it's not about features.
            </p>
          </div>

          {/* What This Isn't */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">What This Isn't</h2>
            <div className="space-y-3 mb-6">
              {notFor.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 mt-1 flex-shrink-0 text-muted-foreground" />
                  <p className="text-lg text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-lg font-bold">
              This is strategic oversight for organisations serious about defensibility as competitive advantage.
            </p>
          </div>

          {/* Investment Details */}
          <Card className="mb-12 bg-muted/30">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Investment</p>
                  <p className="text-2xl font-bold">£5,000-£15,000/month</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Commitment</p>
                  <p className="text-2xl font-bold">Ongoing</p>
                  <p className="text-sm text-muted-foreground mt-1">Minimum 6 months recommended</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Format</p>
                  <p className="text-2xl font-bold">Monthly + On-call</p>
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
                data-testid="button-advisory-cta"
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
