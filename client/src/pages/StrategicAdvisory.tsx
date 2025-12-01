import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check, X } from "lucide-react";

export default function StrategicAdvisory() {
  const whatYouGain = [
    {
      title: "Monthly Strategic Steering Sessions",
      description: "Direct access to cut through the noise, refocus on what actually builds defensibility, and make high-stakes decisions with confidence."
    },
    {
      title: "Defensibility Scoring and Executive Reporting",
      description: "Quarterly measurement against the MOAT framework with board-ready reporting that proves community isn't a cost center: it's your competitive advantage."
    },
    {
      title: "Identity Architecture and Belonging Development",
      description: "The nuanced work that transforms \"people who bought from us\" into \"people who belong with us\": the difference between retention and religion."
    },
    {
      title: "Team Coaching on MOAT Methodology",
      description: "Your internal team learns to think strategically about community, not just tactically. They stop asking \"what content should we post?\" and start asking \"what makes us irreplaceable?\""
    },
    {
      title: "On-Call Guidance for Strategic Decisions",
      description: "When you're facing platform migrations, pricing changes, partnership opportunities, or competitive threats: you have someone who understands your community strategy in your corner."
    },
    {
      title: "Assessment of Additional Moat Opportunities",
      description: "Evaluation of distribution, data, ecosystem and workflow embedding opportunities to compound your defensive position."
    }
  ];

  const forWhom = [
    "Defensibility foundations already in place (not starting from zero)",
    "Moved past the \"let's just try community\" phase",
    "Leadership who understands community is strategic, not tactical",
    "A team executing well but lacking strategic direction",
    "Realised engagement metrics don't equal competitive advantage",
    "Building multiple moat types who need ongoing guidance"
  ];

  const outcomes = [
    "Strategic clarity on how community drives business outcomes beyond \"engagement\"",
    "Executive confidence in community as a defendable competitive advantage",
    "Team maturity from community managers to strategic community builders",
    "Measurable defensibility that proves ROI in terms that matter to the board",
    "Cultural depth that makes switching costs emotional, not just financial"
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
              £5,000-£15,000/month | Ongoing Strategic Partnership
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-12">
            <Card className="border-l-4 border-l-foreground">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed">
                  Continuous strategic guidance to ensure your defensibility assets evolve into true competitive moats: not vanity metrics or engagement theatre.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* The Challenge */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
            <p className="text-lg leading-relaxed mb-4">
              You've built a community. It's active. Members are engaged. Leadership is happy.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              But here's the problem: you're not sure if you're building a moat or just a really expensive marketing channel.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Your team is focused on engagement metrics, event attendance, and content calendars. Meanwhile, your competitors are studying your playbook and your differentiation is eroding faster than your community is growing.
            </p>
            <p className="text-xl font-bold mb-4">Busy doesn't equal defensible.</p>
            <p className="text-lg leading-relaxed">
              Without strategic oversight, communities plateau. They become glorified email lists with Slack channels: easy to replicate, impossible to justify at budget time.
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
            <p className="text-lg leading-relaxed mb-6">Businesses with defensibility foundations that need strategic partnership to compound their advantage over time. Businesses that have:</p>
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
                  Your community stops being a nice-to-have and becomes genuinely difficult to compete against.
                </p>
              </CardContent>
            </Card>
            <p className="text-lg leading-relaxed mb-6">Over 6-12 months, you'll see:</p>
            <div className="space-y-3 mb-6">
              {outcomes.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-lg leading-relaxed">
              You'll have a community that competitors study but can't replicate: because it's not about features, it's about belonging.
            </p>
          </div>

          {/* What This Isn't */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">What This Isn't</h2>
            <p className="text-lg leading-relaxed mb-6">This is not:</p>
            <div className="space-y-3 mb-6">
              {notFor.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 mt-1 flex-shrink-0 text-muted-foreground" />
                  <p className="text-lg text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-lg font-bold">
              This is strategic oversight for organisations serious about making community their unfair advantage.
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
            <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="default" 
                className="rounded-full px-10 py-6 text-lg group"
                data-testid="button-advisory-cta"
              >
                <span>Book Consultation</span>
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
