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
      subtitle: "Community begins with purpose",
      description: "Mission Alignment transforms your value proposition from what you do into what you stand for. Organisations with strong Mission Alignment give people something to believe in, not just something to buy or use. Members join because they share a vision, not just because they need a product. This creates emotional investment that survives feature parity and price competition.",
      keyQuestions: [
        "What does your organisation stand for beyond its commercial offering?",
        "Can customers and employees articulate why your mission matters to them?",
        "Does your purpose create a sense of shared endeavour?"
      ],
      internalApplication: "Connect AI transformation to purpose beyond efficiency. Transformation becomes a movement when people understand why it matters, not just what they're expected to do.",
      icon: Target
    },
    {
      letter: "O",
      title: "Organic Leadership",
      subtitle: "Credibility from contribution, not title",
      description: "Sustainable communities are not managed from the centre. They are led by members whose credibility comes from genuine contribution, not job title. Organic Leadership identifies and activates the people who already believe in your mission and demonstrate it through their actions. These leaders have influence you cannot manufacture: their reputation is built within the community, and their advocacy is authentic because it serves their own identity.",
      keyQuestions: [
        "Who are your most passionate advocates and contributors?",
        "Are they visible, recognised, and empowered to lead?",
        "Do community members follow people, or just consume content?"
      ],
      internalApplication: "Identify employees already experimenting and succeeding with AI. Elevate them into visible roles. Champions with genuine credibility drive adoption faster than mandates or training programmes.",
      icon: Users
    },
    {
      letter: "A",
      title: "Authentic Engagement",
      subtitle: "Value for members, not just the organisation",
      description: "Engagement that serves only the organisation eventually dies. Engagement that serves members sustains itself. Authentic Engagement designs interactions where members create value for each other, not just for your brand. This means enabling people to build on each other's contributions, form relationships independent of your platform, and invest something of themselves that they cannot easily take elsewhere.",
      keyQuestions: [
        "Can members connect with and learn from each other?",
        "Do members create content, share knowledge, or build reputation within your community?",
        "What would members lose by leaving, beyond access to your product?"
      ],
      internalApplication: "Design peer-to-peer learning structures. Enable employees to share experiments, build on each other's work, and form cross-functional relationships. Communities of practice, guilds, and learning pods create engagement that compounds.",
      icon: Sparkles
    },
    {
      letter: "T",
      title: "Tribal Identity",
      subtitle: "The culmination of Mission, Leadership, and Engagement",
      description: "When members see themselves as part of something, they behave differently than when they are merely customers or employees. Tribal Identity creates shared language, visible signals of membership, and in-group recognition. It transforms rational transactions into emotional belonging. Members stay not because of features or incentives, but because leaving would mean abandoning part of who they are.",
      keyQuestions: [
        "What does it mean to be \"one of us\"?",
        "Is there shared language, ritual, or recognition that distinguishes members?",
        "Do members identify with the community, or just use the product?"
      ],
      internalApplication: "Cultivate shared vocabulary around AI use. Create visible recognition for contribution. Build belonging that extends beyond job function. Identity creates discretionary effort that compliance cannot.",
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
              A systematic methodology for building community-based competitive advantage
            </p>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Community Is Now Strategic Infrastructure</h2>
            
            <div className="space-y-4 mb-10">
              <p className="text-xl opacity-80 leading-relaxed">
                In an era where AI commoditises products, features, and even customer experiences, sustainable competitive advantage requires something technology cannot replicate: human relationships at scale.
              </p>
              <p className="text-xl opacity-80 leading-relaxed">
                The MOAT Framework is BuildMoat's proprietary methodology for transforming fragmented audiences into defensible community assets. Developed through extensive research and application across industries, it provides a structured approach to building the only competitive moat that strengthens over time and cannot be copied through capital or code.
              </p>
            </div>
            
            <p className="text-xl font-medium mb-6 leading-relaxed">
              The framework applies equally to two strategic imperatives:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-3">External defensibility</h3>
                  <p className="text-lg opacity-80 leading-relaxed">
                    Building customer and partner communities that create switching costs, drive organic growth, and survive competitive pressure.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-3">Internal transformation</h3>
                  <p className="text-lg opacity-80 leading-relaxed">
                    Building the cultural and social infrastructure that converts AI investment into organisational capability.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* The Formula */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-10">The Formula</h2>
            
            <div className="space-y-8 mb-10">
              <div>
                <p className="text-2xl md:text-3xl font-bold mb-2">
                  AI Transformation = Technology + Operating Model + Community
                </p>
                <p className="text-lg opacity-70 italic">(Only the last one compounds.)</p>
              </div>
              
              <div>
                <p className="text-2xl md:text-3xl font-bold mb-2">
                  Business Defensibility = Product + Ecosystem + Identity
                </p>
                <p className="text-lg opacity-70 italic">(Identity is the only sticky one.)</p>
              </div>
            </div>
            
            <Card className="bg-foreground text-background">
              <CardContent className="p-8">
                <p className="text-xl font-bold leading-relaxed">
                  The MOAT Framework builds both simultaneously.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* The Four Pillars */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">The Four Pillars of MOAT</h2>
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
                        
                        <div className="mb-6">
                          <p className="font-semibold mb-3 text-sm uppercase tracking-wide opacity-60">Key questions:</p>
                          <ul className="space-y-2">
                            {pillar.keyQuestions.map((question, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 opacity-70" />
                                <span className="text-base opacity-80">{question}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-muted/50 p-4 rounded-sm">
                          <p className="font-semibold mb-2 text-sm uppercase tracking-wide opacity-60">Internal application:</p>
                          <p className="text-base opacity-80 leading-relaxed">{pillar.internalApplication}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Tactics by Pillar */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-10">Tactics by Pillar</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center text-lg font-bold flex-shrink-0">M</div>
                    <h3 className="text-2xl font-bold">Mission Alignment</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">State your purpose in one clear fight</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Stress-test it with your most vocal believers</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Make every touchpoint reinforce the mission</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Remove any messaging that contradicts it</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Turn your purpose into a narrative spine for content</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center text-lg font-bold flex-shrink-0">O</div>
                    <h3 className="text-2xl font-bold">Organic Leadership</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Identify the top five people already contributing</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Give them insider access and real influence</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Spotlight their work publicly</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Create pathways for emerging leaders</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Build a council or advisory group that shapes the community</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center text-lg font-bold flex-shrink-0">A</div>
                    <h3 className="text-2xl font-bold">Authentic Engagement</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Build member-to-member formats, not brand-to-member</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Create rituals that repeat on a schedule</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Develop challenges, showcases, or working groups</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Build a simple reputation system</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Encourage co-creation and co-teaching</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center text-lg font-bold flex-shrink-0">T</div>
                    <h3 className="text-2xl font-bold">Tribal Identity</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Establish shared vocabulary</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Create visible membership signals</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Celebrate contributions aggressively</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Build lore: stories that define "us"</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2.5 flex-shrink-0" />
                      <span className="text-base opacity-80">Make leaving feel like losing status</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* How the Pillars Work Together */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">How the Pillars Work Together</h2>
            
            <p className="text-xl opacity-80 mb-8 leading-relaxed">
              The MOAT Framework is not a checklist. The four pillars are interdependent and reinforcing:
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center text-lg font-bold flex-shrink-0">M</div>
                <p className="text-lg opacity-80 pt-2"><span className="font-bold">Mission</span> attracts people who care about the same things.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center text-lg font-bold flex-shrink-0">O</div>
                <p className="text-lg opacity-80 pt-2"><span className="font-bold">Leadership</span> emerges from those who embody the mission most visibly.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center text-lg font-bold flex-shrink-0">A</div>
                <p className="text-lg opacity-80 pt-2"><span className="font-bold">Engagement</span> creates the interactions where leadership is demonstrated and relationships form.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center text-lg font-bold flex-shrink-0">T</div>
                <p className="text-lg opacity-80 pt-2"><span className="font-bold">Identity</span> crystallises when mission, leadership, and engagement combine into belonging.</p>
              </div>
            </div>
            
            <Card className="bg-foreground text-background">
              <CardContent className="p-8">
                <p className="text-xl leading-relaxed mb-4">
                  Weakness in any pillar undermines the others.
                </p>
                <p className="text-xl font-bold leading-relaxed">
                  Strength in all four creates compounding advantage that competitors cannot easily replicate.
                </p>
              </CardContent>
            </Card>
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

          {/* Framework Inputs & Outputs */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-10">Framework Inputs & Outputs</h2>
            
            {/* Inputs */}
            <div className="mb-16">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Inputs: What You Need Before Anything Works</h3>
              <p className="text-xl opacity-80 mb-8 leading-relaxed">
                These are the non-negotiables. Without them, nothing downstream will hold.
              </p>
              
              <div className="space-y-4">
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Existing Audience</h4>
                        <p className="text-base opacity-80 leading-relaxed">Your starting pool. Customers, users, partners, employees, or residents. You are not creating believers from zero.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Purpose Clarity</h4>
                        <p className="text-base opacity-80 leading-relaxed">You must articulate why you exist beyond revenue. It must solve a tension. If it sounds like a corporate slogan, that is failure.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Identified Believers</h4>
                        <p className="text-base opacity-80 leading-relaxed">People already showing unusual passion. Early adopters, repeat buyers, power users. They become your ignition spark.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">4</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Engagement Infrastructure</h4>
                        <p className="text-base opacity-80 leading-relaxed">A place or rhythm where interaction happens. Platforms, rituals, recurring formats, group calls, or challenges.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">5</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Leadership Commitment</h4>
                        <p className="text-base opacity-80 leading-relaxed">Executives must support the mission with resources and narrative discipline. If leadership contradicts the mission, the moat collapses.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">6</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Narrative Discipline</h4>
                        <p className="text-base opacity-80 leading-relaxed">You must remove any message that fights the mission. Founders rarely do this. The ones who skip it end up with noisy, weak communities.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            {/* Outputs */}
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Outputs: What You Get When the Framework Works</h3>
              <p className="text-xl opacity-80 mb-8 leading-relaxed">
                These outputs create defensibility. They create economic value that competitors cannot copy.
              </p>
              
              <div className="space-y-4 mb-10">
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Switching Costs</h4>
                        <p className="text-base opacity-80 leading-relaxed mb-2"><span className="font-semibold">External:</span> Users invest in relationships, reputation, identity.</p>
                        <p className="text-base opacity-80 leading-relaxed"><span className="font-semibold">Internal:</span> Employees invest in networks and knowledge flows.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Organic Growth</h4>
                        <p className="text-base opacity-80 leading-relaxed">Members recruit members. Adoption spreads through peer influence. Acquisition costs drop.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Collective Intelligence</h4>
                        <p className="text-base opacity-80 leading-relaxed">Customers feed the product with insights. Teams learn from each other. Knowledge compounds.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">4</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Crisis Resilience</h4>
                        <p className="text-base opacity-80 leading-relaxed">The community protects the brand during mistakes, shocks, or attacks. Internal culture absorbs disruptions.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">5</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">Identity Lock-In</h4>
                        <p className="text-base opacity-80 leading-relaxed mb-2"><span className="font-semibold">External:</span> "I am a [brand] person."</p>
                        <p className="text-base opacity-80 leading-relaxed"><span className="font-semibold">Internal:</span> "This is how we work here."</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Card className="bg-foreground text-background">
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold mb-4">Business Translation</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 opacity-80" />
                      <span className="text-base opacity-90">Higher retention</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 opacity-80" />
                      <span className="text-base opacity-90">Lower acquisition cost</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 opacity-80" />
                      <span className="text-base opacity-90">Faster adoption of new products</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 opacity-80" />
                      <span className="text-base opacity-90">Insulation from competitors</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 opacity-80" />
                      <span className="text-base opacity-90">A story no one can steal</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* The Mindset Shift */}
          <section className="mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-10">The Mindset Shift</h2>
            
            <div className="space-y-6 mb-10">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <p className="text-lg font-bold mb-2">From community as marketing to community as infrastructure.</p>
                  <p className="text-base opacity-80">Marketing is rented attention. Community is owned advantage.</p>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <p className="text-lg font-bold mb-2">From vanity engagement metrics to investment metrics.</p>
                  <p className="text-base opacity-80">Likes and views do not build moats. Reputation and relationships do.</p>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <p className="text-lg font-bold mb-2">From managing participants to enabling participants.</p>
                  <p className="text-base opacity-80">Control is a bottleneck. Enablement scales.</p>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <p className="text-lg font-bold mb-2">From appointed leaders to emergent leaders.</p>
                  <p className="text-base opacity-80">Title is not credibility. Contribution is credibility.</p>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <p className="text-lg font-bold mb-2">From broadcast to facilitation.</p>
                  <p className="text-base opacity-80">Stop shouting. Build space for members to talk to each other.</p>
                </CardContent>
              </Card>
              
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <p className="text-lg font-bold mb-2">From customers to tribe members.</p>
                  <p className="text-base opacity-80">Customers leave when a cheaper option appears. Tribe members stay because leaving hurts their identity.</p>
                </CardContent>
              </Card>
            </div>
            
            <Card className="bg-foreground text-background">
              <CardContent className="p-8">
                <p className="text-xl italic leading-relaxed">
                  "If your community relies on you posting every day, you don't have a community. You have an audience with fatigue."
                </p>
              </CardContent>
            </Card>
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
                <h2 className="text-3xl md:text-4xl font-bold mb-8">About BuildMoat</h2>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-muted/50 p-6 rounded-sm">
                    <p className="font-semibold mb-2 text-sm uppercase tracking-wide opacity-60">Mission</p>
                    <p className="text-lg leading-relaxed">To help organisations create community-based competitive moats that AI cannot replicate.</p>
                  </div>
                  <div className="bg-muted/50 p-6 rounded-sm">
                    <p className="font-semibold mb-2 text-sm uppercase tracking-wide opacity-60">Vision</p>
                    <p className="text-lg leading-relaxed">To make community the new strategic infrastructure of modern organisations.</p>
                  </div>
                </div>
                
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
                
                <div className="flex flex-wrap gap-6 mb-10">
                  <div>
                    <p className="font-semibold mb-1 text-sm uppercase tracking-wide opacity-60">Contact</p>
                    <a href="mailto:hello@buildmoat.co.uk" className="text-lg hover:opacity-70 transition-opacity">hello@buildmoat.co.uk</a>
                  </div>
                  <div>
                    <p className="font-semibold mb-1 text-sm uppercase tracking-wide opacity-60">Web</p>
                    <a href="https://buildmoat.co.uk" className="text-lg hover:opacity-70 transition-opacity">buildmoat.co.uk</a>
                  </div>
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
