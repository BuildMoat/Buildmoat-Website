import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import teamImage from '@assets/stock_images/diverse_professional_4ae33aa9.jpg';

export default function Services() {
  const services = [
    {
      category: "Where You Start",
      title: "MOAT Blueprint Session: Moat-Building Strategy Workshop",
      description: "A focused moat-building strategy workshop to determine if community can become your defensible moat - and how to activate it within 90 days.",
      benefits: [
        "Clear go/no-go decision on community as strategy",
        "An identity-based community positioning statement",
        "90-Day Activation Roadmap",
        "Leadership-ready strategic narrative"
      ],
      forWhom: "Businesses exploring community for the first time or struggling to justify the investment.",
      cta1: "Learn More",
      cta1Link: "/services/blueprint-session",
      cta2: "Book Session"
    },
    {
      category: "Build the Foundation",
      title: "MOAT Foundation Build: Community Strategy for AI-Native Startups",
      description: "Our AI-proof community design service guides you through designing, launching, and activating your community from zero into a functioning, identity-led network.",
      benefits: [
        "Community positioning & purpose design",
        "Founding member identification & outreach strategy",
        "Platform selection & setup",
        "Rituals, programming, and activation architecture",
        "First 90 days of launch execution"
      ],
      outcome: "Your community begins generating its own energy, growth, and loyalty - without reliance on paid acquisition.",
      cta1: "Learn More",
      cta1Link: "/services/foundation-build",
      cta2: "Book Discovery Call"
    },
    {
      category: "Transform Your Business",
      title: "MOAT Transformation Program",
      description: "We redesign your business model with community as your core competitive advantage—transforming how you create value, retain customers, and defend against AI commoditisation.",
      benefits: [
        "Business model redesign & competitive moat analysis",
        "Identity architecture & cultural operating system development",
        "Founding member recruitment & community launch execution",
        "Team training & MOAT methodology knowledge transfer",
        "Integration across sales, product, and customer success",
        "Measurement framework & executive defensibility reporting"
      ],
      outcome: "Your business becomes genuinely AI-proof—with pricing power, organic growth, and competitive positioning that can't be replicated, automated, or commoditised.",
      cta1: "Learn More",
      cta1Link: "/services/transformation-program",
      cta2: "Book Transformation Call"
    },
    {
      category: "Product Teams",
      title: "Product MOAT-Enhanced Agile Transformation",
      description: "A 12-week embedded programme that transforms product teams from shipping features to building defensible community moats. Integrated seamlessly into your existing Agile practices.",
      benefits: [
        "Strategic Clarity: Audit revealing which features AI will commoditize vs. what builds lasting moats",
        "Team Capability: Product Managers certified in the MOAT Framework with enhanced Agile playbook",
        "Measurable Impact: 15–25 community features shipped with live dashboard tracking",
        "Competitive Advantage: Network effects that scale with growth and tribal identity creating emotional switching costs"
      ],
      forWhom: "Product-led SaaS organizations (£5M+ ARR) with 3–15 product teams facing commoditization or price pressure.",
      cta1: "Learn More",
      cta1Link: "/services/product-transformation",
      cta2: "Book Discovery Call"
    },
    {
      category: "Strengthen & Scale",
      title: "MOAT Strategic Advisory: Community-Led Growth Advisory",
      description: "Our community-led growth advisory provides ongoing strategic partnership to ensure your community evolves into a true competitive moat, not a marketing channel.",
      benefits: [
        "Monthly strategic steering sessions",
        "Defensibility scoring & executive reporting",
        "Cultural identity & belonging development",
        "Team coaching on MOAT methodology",
        "On-call guidance for strategic decisions"
      ],
      forWhom: "Businesses with communities in place that need strategic elevation, not more 'engagement tactics.'",
      cta1: "Learn More",
      cta1Link: "/services/strategic-advisory",
      cta2: "Book Consultation"
    }
  ];

  const pathFinder = [
    { situation: "You're exploring community", startHere: "MOAT Blueprint Session" },
    { situation: "You're ready to build from scratch", startHere: "MOAT Foundation Build" },
    { situation: "You need complete business model transformation", startHere: "MOAT Transformation Program" },
    { situation: "You already have a community", startHere: "MOAT Strategic Advisory" }
  ];

  const proofPoints = [
    "95%+ retention",
    "Members recruit members",
    "Value exchanges happen inside the community",
    "CAC effectively drops to zero"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="mb-16 max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-services-headline">
              Community Consulting for Startups: AI-Proof Community Design Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">
              We help founder-led businesses and AI-native startups build a community moat for your product through community strategy, moat-building strategy workshops, and community-led growth advisory that make price competition irrelevant.
            </p>
            <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="default" 
                className="rounded-full px-8 py-6 text-base group"
                data-testid="button-services-cta"
              >
                <span>Book a Moat Fit Call</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>

          {/* Services Grid */}
          <div className="space-y-12 mb-20">
            {services.map((service, index) => (
              <Card key={index} className="hover-elevate" data-testid={`service-card-${index}`}>
                <CardContent className="p-8 md:p-10">
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      {service.category}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{service.title}</h2>
                    <p className="text-lg mb-6">{service.description}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-4">
                      {service.outcome ? 'Includes:' : service.forWhom ? 'You Gain:' : 'You Receive:'}
                    </h3>
                    <div className="space-y-3">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-foreground" />
                          <p className="text-base">{benefit}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {service.outcome && (
                    <div className="mb-6 pt-6 border-t border-foreground/10">
                      <p className="text-base font-semibold mb-2">Outcome:</p>
                      <p className="text-base">{service.outcome}</p>
                    </div>
                  )}

                  {service.forWhom && (
                    <div className="mb-6 pt-6 border-t border-foreground/10">
                      <p className="text-base font-semibold mb-2">Who This Is For:</p>
                      <p className="text-base">{service.forWhom}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-4 pt-6">
                    <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
                      <Button 
                        variant="default" 
                        className="rounded-full px-6 py-3"
                        data-testid={`button-${service.cta2.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {service.cta2}
                      </Button>
                    </a>
                    <Link href={service.cta1Link}>
                      <Button 
                        variant="outline" 
                        className="rounded-full px-6 py-3"
                        data-testid={`button-${service.cta1.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {service.cta1}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Which Path Is Right for You */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Which Path Is Right for You?</h2>
            <Card className="hover-elevate">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-foreground/10">
                        <th className="text-left p-6 font-semibold">Your Situation</th>
                        <th className="text-left p-6 font-semibold">Start Here</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pathFinder.map((path, index) => (
                        <tr key={index} className="border-b border-foreground/10 last:border-b-0">
                          <td className="p-6">{path.situation}</td>
                          <td className="p-6 font-semibold">{path.startHere}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Proof Section */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Proof</h2>
            <Card className="hover-elevate bg-muted/30">
              <CardContent className="p-8 md:p-10">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <p className="text-lg mb-6">
                      We built <span className="font-bold">BroxTown</span> and <span className="font-bold">HertsTown</span> from zero - without paid acquisition - using the same framework:
                    </p>
                    <div className="space-y-3 mb-8">
                      {proofPoints.map((point, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <p className="text-base">{point}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-xl font-bold pt-6 border-t border-foreground/10">
                      Community is not a marketing tactic.<br />
                      It is strategic defense.
                    </p>
                  </div>
                  <div>
                    <img 
                      src={teamImage} 
                      alt="Professional team collaboration" 
                      className="w-full h-auto object-cover rounded-sm"
                      data-testid="image-team"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Final CTA */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Build a moat before you need one.
            </h2>
            <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
              <Button 
                variant="default" 
                className="rounded-full px-10 py-6 text-lg group"
                data-testid="button-services-final-cta"
              >
                <span>Book a Moat Fit Call</span>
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
