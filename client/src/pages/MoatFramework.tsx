import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Target, Users, Sparkles, Shield, TrendingUp, Zap, BarChart3, Building2, Lightbulb } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect } from "react";

export default function MoatFramework() {
  useEffect(() => {
    document.title = "The MOAT Framework - AI-Proof Defensibility Methodology | Build Moat";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "The MOAT Framework is a structured methodology for building AI-proof, defensible businesses. Learn how to create competitive architecture that strengthens as AI commoditises the market."
      );
    }
  }, []);

  const pillars = [
    {
      letter: "M",
      title: "Mission Alignment",
      subtitle: "Belief as a Competitive Asset",
      description: "Customers stay when they believe what you believe, not just when they use what you sell. Competitors can clone your features. They cannot clone your shared mission, cultural purpose or the identity customers form around it.",
      indicators: [
        "Customers describe you using mission language, not functionality.",
        "They stay despite cheaper or more powerful alternatives.",
        "They articulate beliefs that differentiate them from typical buyers in the category."
      ],
      icon: Target
    },
    {
      letter: "O",
      title: "Organic Leadership & Ownership Architecture",
      subtitle: "Co-ownership that cannot be manufactured",
      description: "This pillar designs environments where founders lead naturally and customers feel genuine co-ownership. When customers advocate publicly, build around your product, teach others, defend your brand and identify as part-owners, competitors cannot replicate that dynamic.",
      indicators: [
        "Advocates create high-quality content on your behalf.",
        "Customers defend you in debates and comparisons.",
        "People build careers, services or businesses around your ecosystem."
      ],
      icon: Users
    },
    {
      letter: "A",
      title: "Authentic Engagement & Audience Activation",
      subtitle: "Human connection engineered for structural advantage",
      description: "AI can automate communication, but it cannot replace community connection. This pillar builds participation systems where customers form connections with each other, not just with the company. Every meaningful interaction creates switching costs competitors cannot counter.",
      indicators: [
        "Peer collaboration and support becomes normal.",
        "Rituals and traditions emerge organically.",
        "The community stays active even when the brand is silent."
      ],
      icon: Sparkles
    },
    {
      letter: "T",
      title: "Tribal Identity & Trust Transformations",
      subtitle: "Identity is the highest form of defensibility",
      description: "When customers say, \"I'm a ___ kind of person,\" your brand becomes part of their self-concept. To leave, they would need to leave their community (and part of their identity). That is the deepest moat in business.",
      indicators: [
        "Customers adopt shared labels for themselves.",
        "They speak in identity language, not product features.",
        "Leaving feels like a loss, not a simple switch."
      ],
      icon: Shield
    }
  ];

  const trajectory = [
    {
      phase: "Foundation",
      timeline: "Months 1 to 3",
      description: "Mission clarity, core structure, early advocates identified."
    },
    {
      phase: "Activation",
      timeline: "Months 4 to 6",
      description: "Network effects emerge. Participation increases. Proprietary behavioural data begins compounding."
    },
    {
      phase: "Acceleration",
      timeline: "Months 7 to 12",
      description: "Community-driven acquisition, retention and distribution become meaningful."
    },
    {
      phase: "Defensibility",
      timeline: "Months 12+",
      description: "Competitors face structural disadvantages they cannot overcome with features or pricing."
    }
  ];

  const metrics = [
    { name: "Advocate Emergence Rate", description: "New active advocates per month" },
    { name: "Community Defence Score", description: "Frequency of customers defending the brand" },
    { name: "Organic Referral Percentage", description: "Share of new business from community" },
    { name: "Tribal Language Adoption", description: "Identity-based terminology among customers" },
    { name: "Community LTV Premium", description: "Value uplift of engaged members vs. non-engaged" }
  ];

  const caseStudies = [
    {
      company: "Notion",
      description: "Built a global tribe of \"Notion people\" that competitors cannot clone, even with identical features."
    },
    {
      company: "Linear",
      description: "Created identity-based defensibility around craftsmanship and modern team culture."
    },
    {
      company: "Insurance Provider",
      note: "(Name Withheld)",
      description: "In a commoditised sector, reframed identity around \"responsible drivers who plan ahead,\" cutting churn by 60%."
    }
  ];

  const aiTransformationCaseStudies = [
    {
      company: "Deloitte UK",
      tool: "PairD",
      description: "Deployed an internal AI assistant called PairD to their audit practice. Initial adoption was underwhelming—around 25% of staff engaged with it. Then they built community infrastructure: AI champions, cross-team prompt sharing, regular learning sessions. Adoption jumped to 75%. Over 1.1 million prompts generated.",
      insight: "The tool didn't change. The social architecture around it did."
    },
    {
      company: "Microsoft",
      tool: "AI Councils",
      description: "Formed employee-led AI councils across functions in 2025. Not IT governance committees—cross-functional communities that guide strategy, share use cases, and embed AI into culture. The result: AI adoption driven across teams rather than siloed in technology functions.",
      insight: "The governance didn't slow things down. It created shared ownership that accelerated adoption."
    }
  ];

  const strongFit = [
    "SaaS & software",
    "Professional services & advisory firms",
    "Creator, coaching & education platforms",
    "Consumer brands with identity potential",
    "Market categories vulnerable to AI parity"
  ];

  const weakerFit = [
    "Pure commodity markets with no differentiation intention",
    "Highly regulated captive markets with minimal switching options"
  ];

  const moatTypes = [
    "Proprietary behavioural data",
    "Ecosystem control",
    "Workflow embedding",
    "Distribution advantages",
    "Switching-cost design",
    "Cultural identity and belief systems"
  ];

  const flywheelSteps = [
    "Align around mission & belief",
    "Identify and empower organic leaders",
    "Build participation systems that activate connection",
    "Strengthen tribal identity",
    "Benefit from lower CAC, higher retention, and organic growth",
    "Reinvest to widen the moat"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          
          {/* Hero Section */}
          <section className="mb-24">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="heading-main">
              The MOAT Framework™
            </h1>
            <p className="text-2xl md:text-3xl font-medium mb-10 opacity-90 leading-relaxed">
              The Operating System for Building AI-Proof, Defensible Businesses
            </p>
            
            <div className="space-y-4 mb-10">
              <p className="text-xl opacity-80 leading-relaxed">
                Technology gets copied. AI accelerates that copying.
              </p>
              <p className="text-xl opacity-80 leading-relaxed">
                Features replicate. Products converge. Margins collapse.
              </p>
            </div>
            
            <p className="text-xl opacity-80 mb-6 leading-relaxed max-w-4xl">
              The businesses that win in the AI era are not the ones with the best tools, the fastest models or the most features. They are the ones that build what competitors cannot copy, even when everyone has identical AI capabilities.
            </p>
            
            <Card className="border-l-4 border-l-foreground">
              <CardContent className="p-8">
                <p className="text-xl font-medium leading-relaxed">
                  The MOAT Framework™ is a structured methodology for building that defensibility. It is how modern organisations create competitive architecture that strengthens as AI commoditises the market around them.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* The Core Problem */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">The Core Problem</h2>
            
            <div className="space-y-6 mb-10">
              <p className="text-2xl font-bold">AI levels the playing field.</p>
              <p className="text-xl opacity-80 leading-relaxed">
                Anything built without defensibility becomes temporary advantage.
              </p>
              <p className="text-xl opacity-80 leading-relaxed">
                What once took competitors years to replicate now takes months.
              </p>
              <p className="text-xl opacity-80 leading-relaxed">
                What once took months now takes days.
              </p>
            </div>
            
            <Card>
              <CardContent className="p-8">
                <p className="text-xl opacity-80 leading-relaxed mb-4">
                  Most companies pour investment into capability building.
                </p>
                <p className="text-xl font-medium leading-relaxed mb-4">
                  The MOAT Framework™ focuses on what happens after capability parity.
                </p>
                <p className="text-xl font-bold leading-relaxed">
                  This is where competitive advantage is either protected, or erased.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* The Four Pillars */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">The Four Pillars of AI-Era Defensibility</h2>
            <p className="text-xl opacity-80 mb-12 leading-relaxed">
              The MOAT Framework™ builds defensibility through four human-powered pillars that AI cannot replicate and competitors cannot reverse-engineer.
            </p>
            
            <div className="space-y-8">
              {pillars.map((pillar, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 w-16 h-16 bg-foreground text-background flex items-center justify-center text-3xl font-bold">
                        {pillar.letter}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-bold mb-2">{pillar.title}</h3>
                        <p className="text-lg font-medium opacity-70 mb-4">{pillar.subtitle}</p>
                        <p className="text-lg opacity-80 leading-relaxed mb-6">
                          {pillar.description}
                        </p>
                        
                        <div>
                          <p className="font-semibold mb-3 text-sm uppercase tracking-wide opacity-60">Indicators of strength:</p>
                          <ul className="space-y-2">
                            {pillar.indicators.map((indicator, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 opacity-70" />
                                <span className="text-base opacity-80">{indicator}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* How It Works: The Defensibility Trajectory */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-12">How It Works: The Defensibility Trajectory</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {trajectory.map((phase, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center font-bold text-lg">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{phase.phase}</h3>
                        <p className="text-sm opacity-60">{phase.timeline}</p>
                      </div>
                    </div>
                    <p className="text-base opacity-80 leading-relaxed">{phase.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Identity Outperforms Friction */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Identity Outperforms Friction</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <Card>
                <CardContent className="p-8">
                  <p className="text-sm uppercase tracking-wide opacity-60 mb-3">Traditional lock-in relies on pain:</p>
                  <p className="text-lg opacity-80 leading-relaxed">
                    Contracts, integrations, migration difficulty.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-foreground text-background">
                <CardContent className="p-8">
                  <p className="text-sm uppercase tracking-wide opacity-70 mb-3">Community-enabled lock-in relies on identity:</p>
                  <p className="text-lg leading-relaxed">
                    "I belong here. These are my people."
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <p className="text-xl font-medium leading-relaxed">
              The result is loyalty that strengthens, not resentment that accumulates.
            </p>
          </section>

          {/* The MOAT Flywheel */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">The MOAT Flywheel</h2>
            
            <Card>
              <CardContent className="p-8">
                <ol className="space-y-4">
                  {flywheelSteps.map((step, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-lg opacity-90 pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
            
            <div className="mt-8 space-y-4">
              <p className="text-xl font-medium leading-relaxed">Every rotation compounds.</p>
              <p className="text-xl font-bold leading-relaxed">Every compounding rotation widens the gap competitors cannot close.</p>
            </div>
          </section>

          {/* Measuring Defensibility */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Measuring Defensibility</h2>
            <p className="text-xl opacity-80 mb-10 leading-relaxed">
              Key indicators under The MOAT Framework™ include:
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              {metrics.map((metric, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <BarChart3 className="w-5 h-5 mt-1 opacity-70 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold mb-1">{metric.name}</h4>
                        <p className="text-sm opacity-70">{metric.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <p className="text-lg opacity-80 leading-relaxed">
              These metrics quantify defensibility in a way AI transformation programmes can track and justify.
            </p>
          </section>

          {/* Typical Impact */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Typical Impact (9 to 12 Month Horizon)</h2>
            
            <div className="grid md:grid-cols-4 gap-6 mb-10">
              <Card className="bg-foreground text-background">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl md:text-4xl font-bold mb-2">30-50%</p>
                  <p className="text-sm opacity-80">Reduction in CAC</p>
                </CardContent>
              </Card>
              <Card className="bg-foreground text-background">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl md:text-4xl font-bold mb-2">40-60%</p>
                  <p className="text-sm opacity-80">Reduction in churn</p>
                </CardContent>
              </Card>
              <Card className="bg-foreground text-background">
                <CardContent className="p-6 text-center">
                  <p className="text-3xl md:text-4xl font-bold mb-2">2-3×</p>
                  <p className="text-sm opacity-80">Increase in LTV</p>
                </CardContent>
              </Card>
              <Card className="bg-foreground text-background">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="w-10 h-10 mx-auto mb-2" />
                  <p className="text-sm opacity-80">Stronger defensibility than any feature</p>
                </CardContent>
              </Card>
            </div>
            
            <p className="text-lg opacity-80 leading-relaxed mb-4">
              Results vary by model, execution and market dynamics, but the pattern is consistent:
            </p>
            <p className="text-xl font-bold leading-relaxed">
              AI-era defensibility is human-powered.
            </p>
          </section>

          {/* Where the Framework Applies */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-10">Where the Framework Applies</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <CheckCircle2 className="w-6 h-6" />
                    <h3 className="text-2xl font-bold">Strong Fit</h3>
                  </div>
                  <ul className="space-y-3">
                    {strongFit.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                        <span className="text-base opacity-80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Zap className="w-6 h-6 opacity-50" />
                    <h3 className="text-2xl font-bold">Weaker Fit</h3>
                  </div>
                  <ul className="space-y-3">
                    {weakerFit.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-foreground/50 mt-2.5 flex-shrink-0" />
                        <span className="text-base opacity-60">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Beyond Community: Full Moat Architecture */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Beyond Community: Full Moat Architecture</h2>
            
            <p className="text-xl opacity-80 mb-6 leading-relaxed">
              Community-enabled defensibility is one powerful layer.
            </p>
            <p className="text-xl opacity-80 mb-10 leading-relaxed">
              But the AI era demands a portfolio of moats. The MOAT Framework™ integrates:
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-10">
              {moatTypes.map((moat, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 opacity-70" />
                      <p className="font-medium">{moat}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <p className="text-xl font-medium leading-relaxed">
              We help you determine which combination forms the strongest, AI-proof moat for your business.
            </p>
          </section>

          {/* Case Studies */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-10">Case Studies</h2>
            
            <div className="space-y-6 mb-16">
              {caseStudies.map((study, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <Building2 className="w-8 h-8 flex-shrink-0 opacity-70" />
                      <div>
                        <h3 className="text-2xl font-bold mb-2">
                          {study.company}
                          {study.note && <span className="text-base font-normal opacity-60 ml-2">{study.note}</span>}
                        </h3>
                        <p className="text-lg opacity-80 leading-relaxed">{study.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <h3 className="text-3xl md:text-4xl font-bold mb-8">AI Transformation Case Studies</h3>
            
            <div className="space-y-6">
              {aiTransformationCaseStudies.map((study, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <Zap className="w-8 h-8 flex-shrink-0 opacity-70" />
                      <div>
                        <h3 className="text-2xl font-bold mb-1">
                          {study.company}
                          <span className="text-base font-normal opacity-60 ml-2">({study.tool})</span>
                        </h3>
                        <p className="text-lg opacity-80 leading-relaxed mb-4">{study.description}</p>
                        <p className="text-lg font-medium leading-relaxed">{study.insight}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Applying the Framework */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-10">Applying the Framework</h2>
            
            <div className="space-y-6 mb-12">
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-foreground text-background flex items-center justify-center font-bold text-xl flex-shrink-0">
                      1
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">Assess</h3>
                      <p className="text-lg opacity-80 mb-4 leading-relaxed">
                        Evaluate your exposure to AI commoditisation and identify defensibility gaps.
                      </p>
                      <Link href="/assessment">
                        <Button variant="outline" className="gap-2" data-testid="button-take-assessment">
                          Take the AI Defensibility Assessment
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-foreground text-background flex items-center justify-center font-bold text-xl flex-shrink-0">
                      2
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">Diagnose</h3>
                      <p className="text-lg opacity-80 mb-4 leading-relaxed">
                        Receive expert analysis and a personalised defensibility roadmap.
                      </p>
                      <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="gap-2" data-testid="button-book-diagnostic">
                          Book Your Diagnostic
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-foreground text-background flex items-center justify-center font-bold text-xl flex-shrink-0">
                      3
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">Build</h3>
                      <p className="text-lg opacity-80 mb-4 leading-relaxed">
                        Select a self-directed, guided, or hybrid transformation programme.
                      </p>
                      <Link href="/services">
                        <Button variant="outline" className="gap-2" data-testid="button-explore-services">
                          Explore Services
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-foreground text-background flex items-center justify-center font-bold text-xl flex-shrink-0">
                      4
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">Measure</h3>
                      <p className="text-lg opacity-80 leading-relaxed">
                        Track defensibility metrics monthly and adjust as the moat deepens.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* The Principle */}
          <section className="mb-24">
            <Card className="bg-foreground text-background">
              <CardContent className="p-10 md:p-12">
                <Lightbulb className="w-10 h-10 mb-6 opacity-80" />
                <h2 className="text-3xl md:text-4xl font-bold mb-6">The Principle</h2>
                
                <div className="space-y-4 mb-8">
                  <p className="text-xl leading-relaxed opacity-90">
                    Technology evolves. Competitors multiply. AI compresses differentiation.
                  </p>
                  <p className="text-xl leading-relaxed opacity-90">
                    Capabilities commoditise.
                  </p>
                  <p className="text-xl font-bold leading-relaxed">
                    Identity, belief, trust and connection do not.
                  </p>
                </div>
                
                <p className="text-xl leading-relaxed opacity-90 mb-6">
                  The MOAT Framework™ builds these deliberately, turning them into competitive architecture that strengthens with time instead of eroding.
                </p>
                
                <p className="text-xl font-medium leading-relaxed">
                  Companies that build early set the culture and rules for their category. Everyone else competes for the remainder.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Final CTA */}
          <section className="text-center mb-24">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Ready to Build Your Defensibility?</h2>
            <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="px-10 py-6 text-lg" data-testid="button-final-cta">
                Book Your Diagnostic
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </section>

          {/* About BuildMoat */}
          <section className="mb-16">
            <Card>
              <CardContent className="p-10 md:p-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">About BuildMoat</h2>
                
                <div className="space-y-4 mb-10">
                  <p className="text-xl opacity-80 leading-relaxed">
                    BuildMoat is a strategy consultancy that helps organisations build the one competitive advantage AI cannot erase: community.
                  </p>
                  <p className="text-xl opacity-80 leading-relaxed">
                    We work with CEOs, transformation leaders, and executive teams to turn fragmented audiences into high-value ecosystems that drive retention, insight, advocacy, and lasting capability.
                  </p>
                  <p className="text-xl font-medium leading-relaxed">
                    The MOAT Framework is the proprietary methodology at the centre of everything we do.
                  </p>
                </div>

                <div className="pt-8 border-t border-foreground/10">
                  <p className="text-sm opacity-60 leading-relaxed mb-2">
                    The MOAT Framework is a proprietary methodology developed by BuildMoat. "MOAT Framework" and "BuildMoat" are trademarks of Hertstown Media Ltd.
                  </p>
                  <p className="text-sm opacity-60">
                    © 2025 Hertstown Media Ltd. All rights reserved.
                  </p>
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
