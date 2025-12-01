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
      category: "Strengthen Your Community",
      title: "AI Defensibility Diagnostic",
      description: "A 60-minute session to identify where your business is exposed to AI commoditisation and what defensibility layers you need to build. Leave with a personalised Moat Roadmap.",
      benefits: [
        "Strategic strength assessment of your current community",
        "Hidden advocates and weak points identification",
        "Gaps between activity and business outcomes analysis",
        "Mission Alignment, Organic Leadership, Authentic Engagement and Tribal Identity review",
        "Executive-grade community metrics: Advocate identification rate, Community defence score, Organic referral percentage",
        "Personalised Moat Roadmap for defensibility building"
      ],
      outcome: "Your existing community becomes a catalyst for organic growth, a retention engine, a source of identity-based loyalty, and a defensible moat AI cannot copy.",
      cta1: "Learn More",
      cta1Link: "/community-audit",
      cta2: "Book AI Defensibility Diagnostic",
      cta2Link: "https://calendly.com/emekaogb/moat-audit-session"
    },
    {
      category: "Where You Start",
      title: "Defensibility Strategy Workshop",
      description: "A 4-hour strategic deep-dive to determine which moats are right for your business and create a 90-day activation roadmap. Includes board-ready strategic narrative.",
      benefits: [
        "Clear go/no-go decision on defensibility as strategy",
        "An identity-based moat positioning statement",
        "90-Day Activation Roadmap",
        "Board-ready strategic narrative"
      ],
      forWhom: "Businesses exploring defensibility strategy for the first time or struggling to justify the investment.",
      cta1: "Learn More",
      cta1Link: "/services/blueprint-session",
      cta2: "Book Defensibility Strategy Workshop",
      cta2Link: "https://calendly.com/emekaogb/community-moat-blueprint"
    },
    {
      category: "Build the Foundation",
      title: "Defensibility Foundation Programme",
      description: "From zero to functioning moat in 90 days. We guide you through designing, launching, and activating your first community-enabled defensive asset: an identity-led network that generates growth without paid acquisition.",
      benefits: [
        "Defensibility positioning and purpose design",
        "Founding member identification and outreach strategy",
        "Platform selection and setup",
        "Rituals, programming, and activation architecture",
        "First 90 days of launch execution"
      ],
      outcome: "A functioning community that generates its own energy, growth, and loyalty: your first layer of defensibility against AI commoditisation.",
      forWhom: "Established businesses ready to build community-enabled defensibility from the ground up.",
      cta1: "Learn More",
      cta1Link: "/services/foundation-build",
      cta2: "Get In Touch",
      cta2Link: "/contact"
    },
    {
      category: "Transform Your Business",
      title: "Defensibility Transformation Programme",
      description: "Rebuild your business around what AI can't copy. We redesign your competitive architecture with defensibility at the core: transforming how you create value, retain customers, and protect against commoditisation.",
      benefits: [
        "Business model redesign and competitive moat analysis",
        "Identity architecture and cultural operating system development",
        "Founding member recruitment and community launch execution",
        "Team training and MOAT methodology knowledge transfer",
        "Integration across sales, product, and customer success",
        "Measurement framework and executive defensibility reporting"
      ],
      outcome: "A business with genuine defensibility: pricing power, organic growth, and competitive positioning that cannot be replicated, automated, or commoditised.",
      investment: "From £180,000",
      timeline: "9-12 months",
      forWhom: "£1M-£50M businesses ready for comprehensive defensibility transformation.",
      cta1: "Learn More",
      cta1Link: "/services/transformation-program",
      cta2: "Get In Touch",
      cta2Link: "/contact"
    },
    {
      category: "Product Teams",
      title: "Product Defensibility Programme",
      description: "Transform product teams from shipping features to building moats. A 12-week embedded programme that equips product teams to build defensibility into everything they ship. Integrated seamlessly into your existing Agile practices.",
      benefits: [
        "Strategic Clarity: Audit revealing which capabilities AI will commoditise versus what builds lasting moats",
        "Team Capability: Product Managers certified in The MOAT Framework™ with an enhanced Agile playbook for defensibility",
        "Measurable Impact: 15-25 defensibility features shipped with live dashboard tracking",
        "Competitive Advantage: Network effects that scale with growth and tribal identity creating switching costs competitors cannot overcome"
      ],
      forWhom: "Product-led SaaS organisations (£5M+ ARR) with 3-15 product teams facing commoditisation or price pressure.",
      cta1: "Learn More",
      cta1Link: "/services/product-transformation",
      cta2: "Get In Touch",
      cta2Link: "/contact"
    },
    {
      category: "Strengthen and Scale",
      title: "Strategic Advisory",
      description: "Ongoing partnership for building and strengthening your moat. Continuous strategic guidance to ensure your defensibility assets evolve into true competitive moats: not vanity metrics or engagement theatre.",
      benefits: [
        "Monthly strategic steering sessions",
        "Defensibility scoring and executive reporting",
        "Identity architecture and belonging development",
        "Team coaching on MOAT methodology",
        "On-call guidance for strategic decisions",
        "Assessment of additional moat opportunities (distribution, data, ecosystem)"
      ],
      forWhom: "Businesses with defensibility foundations that need strategic partnership to compound their advantage over time.",
      cta1: "Learn More",
      cta1Link: "/services/strategic-advisory",
      cta2: "Get In Touch",
      cta2Link: "/contact"
    }
  ];

  const pathFinder = [
    { situation: "You already have a community to strengthen", startHere: "AI Defensibility Diagnostic" },
    { situation: "You're exploring defensibility strategy for the first time", startHere: "Defensibility Strategy Workshop" },
    { situation: "You're ready to build from scratch", startHere: "Defensibility Foundation Programme" },
    { situation: "You need complete business model transformation", startHere: "Defensibility Transformation Programme" },
    { situation: "You need ongoing strategic guidance", startHere: "Strategic Advisory" }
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
              The Defensibility Layer Your AI Transformation Is Missing
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">
              Diagnostics, workshops, and transformation programmes for businesses building lasting competitive advantage.
            </p>

            {/* Defensibility Layer Section */}
            <Card className="mb-12 bg-muted/30 hover-elevate">
              <CardContent className="p-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-8">We identify and build the moats AI cannot replicate:</h2>
                
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-bold">Community-Enabled Defensibility</p>
                      <p className="text-muted-foreground">Identity, belonging, and human connection competitors can't copy</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-bold">Distribution Moats</p>
                      <p className="text-muted-foreground">Owned audiences and attention AI can't access</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-bold">Ecosystem Control</p>
                      <p className="text-muted-foreground">Platforms and dependencies that create lock-in</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-bold">Workflow Embedding</p>
                      <p className="text-muted-foreground">Operational integration that makes switching painful</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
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
                      {service.outcome ? 'Includes:' : 'You Gain:'}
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

                  {(service.investment || service.timeline) && (
                    <div className="mb-6 pt-6 border-t border-foreground/10 flex gap-8">
                      {service.investment && (
                        <div>
                          <p className="text-sm font-semibold text-muted-foreground uppercase mb-1">Investment</p>
                          <p className="text-lg font-bold">{service.investment}</p>
                        </div>
                      )}
                      {service.timeline && (
                        <div>
                          <p className="text-sm font-semibold text-muted-foreground uppercase mb-1">Timeline</p>
                          <p className="text-lg font-bold">{service.timeline}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {service.forWhom && (
                    <div className="mb-6 pt-6 border-t border-foreground/10">
                      <p className="text-base font-semibold mb-2">Best For:</p>
                      <p className="text-base">{service.forWhom}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-4 pt-6">
                    {service.cta2Link?.startsWith('http') ? (
                      <a href={service.cta2Link} target="_blank" rel="noopener noreferrer">
                        <Button 
                          variant="default" 
                          className="rounded-full px-6 py-3"
                          data-testid={`button-${service.cta2.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {service.cta2}
                        </Button>
                      </a>
                    ) : (
                      <Link href={service.cta2Link || "/contact"}>
                        <Button 
                          variant="default" 
                          className="rounded-full px-6 py-3"
                          data-testid={`button-${service.cta2.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {service.cta2}
                        </Button>
                      </Link>
                    )}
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
                      We built <span className="font-bold">BroxTown</span> and <span className="font-bold">HertsTown</span> from zero, without paid acquisition, using the same framework:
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
