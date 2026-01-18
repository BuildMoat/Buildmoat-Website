import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Users, Sparkles, Shield, CheckCircle2, BarChart3, TrendingUp } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import heroImage from '@assets/pexels-divinetechygirl-1181264_1768697629858.jpg';

export default function MoatFramework() {
  useEffect(() => {
    document.title = "The MOAT Framework - AI Adoption Methodology | BuildMoat";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "The MOAT Framework turns 15% AI usage into 75%. Build the human infrastructure that makes AI investments work through Mission, Organic Leadership, Authentic Engagement, and Tribal Identity."
      );
    }
  }, []);

  const pillars = [
    {
      letter: "M",
      title: "MISSION ALIGNMENT",
      subtitle: "Connect AI adoption to organizational purpose, not just efficiency.",
      problem: "When AI is positioned as \"productivity tool\" or \"cost savings initiative,\" adoption feels like compliance. People do the minimum required.",
      fix: "Connect AI use to what the organization actually cares about. Customer outcomes. Innovation. Market position. Professional growth.",
      result: "People adopt AI because it serves something they care about, not because they were told to.",
      howWeBuild: [
        "Workshop with leadership to articulate AI's role in mission",
        "Translate mission into team-specific narratives",
        "Remove messaging that contradicts purpose",
        "Create content that reinforces why adoption matters"
      ],
      icon: Target
    },
    {
      letter: "O",
      title: "ORGANIC LEADERSHIP",
      subtitle: "Empower peer champions who demonstrate value, not top-down mandates.",
      problem: "Executive mandates don't drive adoption. Training programs don't drive adoption. IT rollouts don't drive adoption. Peers do.",
      fix: "Identify the 5-10 people already using AI effectively. Make them visible. Give them platforms. Let them show others what's possible.",
      result: "Adoption spreads through influence, not mandates. People trust peers more than policies.",
      howWeBuild: [
        "Identify employees already succeeding with AI",
        "Train them to demonstrate, not just describe",
        "Create weekly \"power user\" sessions",
        "Build champion recognition programs",
        "Form cross-functional AI councils (peers, not committees)"
      ],
      icon: Users
    },
    {
      letter: "A",
      title: "AUTHENTIC ENGAGEMENT",
      subtitle: "Share real stories—wins AND struggles—not polished case studies.",
      problem: "Corporate communications show only success. Employees see \"perfect\" case studies and think: \"That won't work for my situation.\" Psychological safety dies. Experimentation stops.",
      fix: "Create spaces where people share real attempts—including failures. Build peer-to-peer learning systems. Enable members to help each other.",
      result: "Engagement that serves members, not just the organization. Learning that compounds.",
      howWeBuild: [
        "Launch communities of practice by function",
        "Create rituals: weekly prompt shares, monthly showcases",
        "Build safe channels for \"here's what broke\" stories",
        "Enable co-creation: shared prompt libraries, workflow templates",
        "Design challenges where teams learn together"
      ],
      icon: Sparkles
    },
    {
      letter: "T",
      title: "TRIBAL IDENTITY",
      subtitle: "Build \"this is how WE work now\" culture.",
      problem: "When AI use is transactional (\"use this tool for efficiency\"), people do the minimum or stop entirely. When AI use is identity (\"we're the AI-forward team\"), it becomes self-reinforcing.",
      fix: "Create shared language. Visible recognition. In-group status. Make AI adoption part of what it means to be \"one of us.\"",
      result: "People use AI because it's part of who they are, not just what they're supposed to do.",
      howWeBuild: [
        "Establish shared language for AI use",
        "Create visible membership signals (badges, roles, channels)",
        "Celebrate contributions publicly",
        "Build stories: \"Remember when [team] automated [process]?\"",
        "Make adoption socially rewarding"
      ],
      icon: Shield
    }
  ];

  const services = [
    {
      title: "Agent Readiness Program",
      challenge: "Autonomous AI without human infrastructure creates chaos.",
      moatApplication: [
        "M: Connect agent use to organizational purpose",
        "O: Identify agent power users as champions",
        "A: Share agent successes AND failures openly",
        "T: Build \"agent-ready\" team identity"
      ],
      timeline: "90 days. Agent governance through community infrastructure."
    },
    {
      title: "AI Adoption Office Setup",
      challenge: "No function owns behavior change at scale.",
      moatApplication: [
        "M: Charter office around specific business outcomes",
        "O: Staff with internal champions, not consultants",
        "A: Office runs peer learning circles, not mandates",
        "T: Create visible \"AI pioneer\" community"
      ],
      timeline: "90-120 days. Permanent adoption infrastructure."
    },
    {
      title: "Cross-Platform Workflow Design",
      challenge: "Teams debate models while nobody uses AI.",
      moatApplication: [
        "M: Choose platforms based on workflows, not hype",
        "O: Champions demonstrate across tools",
        "A: Teams share what works in Gemini vs ChatGPT",
        "T: \"We're tool-agnostic, workflow-obsessed\""
      ],
      timeline: "60-90 days. Usage-driven platform strategy."
    },
    {
      title: "Behavioral Pilots",
      challenge: "Frontline resistance in regulated industries.",
      moatApplication: [
        "M: Co-design pilots around frontline pain points",
        "O: Clinicians/operators lead, not IT",
        "A: Document real use including near-misses",
        "T: Build \"AI-augmented professional\" identity"
      ],
      timeline: "30-60 days. Frontline-led adoption."
    },
    {
      title: "Participatory Governance",
      challenge: "Policy-first governance drives shadow AI.",
      moatApplication: [
        "M: Governance serves enablement, not just control",
        "O: Users co-create policies, not just follow them",
        "A: Transparent about risks, trade-offs, decisions",
        "T: \"We own AI responsibly together\""
      ],
      timeline: "90 days. Community-created rules people follow."
    }
  ];

  const caseStudies = [
    {
      company: "Deloitte UK (PairD)",
      challenge: "25% adoption of internal AI assistant in audit practice.",
      application: "Built champion network, cross-team prompt sharing, regular learning sessions.",
      result: "75% adoption. 1.1M+ prompts generated.",
      insight: "The tool didn't change. The social architecture did."
    },
    {
      company: "Microsoft (AI Councils)",
      challenge: "Siloed AI adoption across functions.",
      application: "Formed employee-led AI councils. Not governance committees—communities of practice.",
      result: "AI adoption driven across teams through shared ownership.",
      insight: "Governance didn't slow things down. Community accelerated it."
    }
  ];

  const trajectory = [
    {
      phase: "Foundation",
      timeline: "Months 1-3",
      description: "Mission clarity, champion identification, early peer learning"
    },
    {
      phase: "Activation",
      timeline: "Months 4-6",
      description: "Network effects emerge, participation increases, usage climbs"
    },
    {
      phase: "Acceleration",
      timeline: "Months 7-12",
      description: "Community-driven adoption, tribal identity forms, capability compounds"
    },
    {
      phase: "Defensibility",
      timeline: "12+ Months",
      description: "Self-reinforcing culture, competitive advantage, infrastructure that lasts"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 py-32 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-medium tracking-[0.3em] text-white/60 mb-8">
              THE METHODOLOGY
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] tracking-tight text-white mb-8" data-testid="text-framework-headline">
              THE MOAT FRAMEWORK
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl mx-auto">
              The methodology that turns 15% AI usage into 75%
            </p>
          </div>
        </div>
      </section>

      {/* The AI Adoption Problem */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
            THE PROBLEM
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-12">
            The AI Adoption Problem
          </h2>
          <div className="space-y-6 text-xl leading-relaxed text-muted-foreground">
            <p>Organizations follow the same playbook:</p>
            <ul className="space-y-3 pl-6">
              <li>Deploy AI tools.</li>
              <li>Train employees.</li>
              <li>Set governance policies.</li>
            </ul>
            <p className="font-medium text-foreground">Then wonder why only 15-20% of people use them daily.</p>
            <p className="text-2xl font-bold text-foreground pt-8">The missing piece: human infrastructure.</p>
            <p className="text-2xl font-bold text-foreground">The MOAT Framework builds that infrastructure.</p>
          </div>
        </div>
      </section>

      {/* Our Core Belief */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
            OUR CORE BELIEF
          </p>
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-2xl md:text-3xl font-bold leading-tight">AI adoption is not a technology problem.</p>
              <p className="text-2xl md:text-3xl font-bold leading-tight">It's not a training problem.</p>
              <p className="text-2xl md:text-3xl font-bold leading-tight">It's a community problem.</p>
            </div>
            <div className="pt-8 border-t border-foreground/10 space-y-4 text-xl text-muted-foreground">
              <p>Technology gets deployed.</p>
              <p>Behavior gets adopted.</p>
              <p className="text-foreground font-medium">Adoption requires human infrastructure: champion networks, peer learning systems, shared practices, and tribal identity.</p>
              <p className="text-2xl font-bold text-foreground pt-4">That's what The MOAT Framework builds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Formula */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium tracking-[0.2em] text-background/60 mb-6">
            THE FORMULA
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.2] tracking-tight mb-12">
            AI Transformation = Technology + Operating Model + Community
          </h2>
          <div className="space-y-4 text-xl text-background/80">
            <p>Most organizations invest in the first two.</p>
            <p className="text-background font-medium">The third one is what makes it work.</p>
            <p className="text-2xl font-bold text-background pt-4">And it's the only one that compounds.</p>
          </div>
        </div>
      </section>

      {/* How MOAT Works - Four Pillars */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              THE FOUR PILLARS
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
              How MOAT Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The MOAT Framework has four pillars. Each one builds the human infrastructure that drives sustained AI adoption.
            </p>
          </div>
          
          <div className="space-y-24">
            {pillars.map((pillar, index) => (
              <div key={index} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-6xl md:text-7xl font-bold text-foreground/10">{pillar.letter}</span>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold">{pillar.title}</h3>
                      <p className="text-lg text-muted-foreground">{pillar.subtitle}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">THE PROBLEM</p>
                      <p className="text-lg leading-relaxed">{pillar.problem}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">THE FIX</p>
                      <p className="text-lg leading-relaxed">{pillar.fix}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-muted/30 p-8 space-y-6">
                  <div>
                    <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-4">HOW WE BUILD THIS</p>
                    <ul className="space-y-3">
                      {pillar.howWeBuild.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-6 border-t border-foreground/10">
                    <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">RESULT</p>
                    <p className="text-lg font-medium">{pillar.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the Pillars Work Together */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
            THE SYSTEM
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-12">
            How the Pillars Work Together
          </h2>
          <div className="space-y-8 text-xl">
            <p className="font-medium">The MOAT Framework is not a checklist.</p>
            <p className="text-muted-foreground">The four pillars are interdependent:</p>
            <ul className="space-y-3 text-lg">
              <li><span className="font-bold">M →</span> Mission attracts people who care</li>
              <li><span className="font-bold">O →</span> Leadership emerges from believers</li>
              <li><span className="font-bold">A →</span> Engagement creates relationships and learning</li>
              <li><span className="font-bold">T →</span> Identity crystallizes when mission, leadership, and engagement combine</li>
            </ul>
            <p className="text-muted-foreground pt-4">Weakness in one pillar undermines the others.</p>
            <p className="font-bold text-foreground">Strength in all four creates adoption that compounds.</p>
          </div>
        </div>
      </section>

      {/* The MOAT Flywheel */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-background/60 mb-6">
            THE FLYWHEEL
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-12">
            The MOAT Flywheel
          </h2>
          <div className="space-y-6">
            {[
              "Align around mission (why AI matters to us)",
              "Identify organic leaders (who's already succeeding)",
              "Build engagement systems (peer learning, communities of practice)",
              "Strengthen tribal identity (recognition, language, belonging)",
              "Benefit from sustained adoption (75%+ daily usage)",
              "Reinvest to widen the gap (champions recruit champions)"
            ].map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <span className="text-3xl font-bold text-background/30">{index + 1}</span>
                <p className="text-xl text-background/90 pt-1">{step}</p>
              </div>
            ))}
          </div>
          <p className="text-2xl font-bold text-background mt-12">Every rotation compounds.</p>
        </div>
      </section>

      {/* Services: MOAT in Action */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              MOAT IN ACTION
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-6">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl">
              Every BuildMoat service applies The MOAT Framework to a specific AI adoption challenge.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-muted/30 p-8 space-y-6">
                <h3 className="text-xl font-bold">{service.title}</h3>
                <div>
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">CHALLENGE</p>
                  <p className="text-muted-foreground">{service.challenge}</p>
                </div>
                <div>
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">MOAT APPLICATION</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {service.moatApplication.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm font-medium pt-4 border-t border-foreground/10">{service.timeline}</p>
                <a href="https://cogbonna.typeform.com/to/S0ZhLMsE" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full group">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Measuring MOAT */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              MEASURING SUCCESS
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-6">
              Measuring MOAT
            </h2>
            <p className="text-xl text-muted-foreground">
              We don't measure vanity metrics. We measure behavior change and defensibility.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <BarChart3 className="w-6 h-6" />
                <h3 className="text-xl font-bold">Adoption Metrics</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li>Daily active users (%)</li>
                <li>Time saved per user/week</li>
                <li>Peer stories shared monthly</li>
                <li>Organic referral rate</li>
              </ul>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6" />
                <h3 className="text-xl font-bold">Infrastructure Metrics</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li>Champion emergence rate</li>
                <li>Community participation frequency</li>
                <li>Cross-team collaboration instances</li>
                <li>Identity language adoption</li>
              </ul>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6" />
                <h3 className="text-xl font-bold">Business Impact</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li>Usage trajectory (15% → 75%+)</li>
                <li>Productivity gains</li>
                <li>Retention of AI capability</li>
                <li>Reduced need for external support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Typical Results */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-background/60 mb-6">
            TYPICAL RESULTS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-16">
            What You Can Expect
          </h2>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">90-180 days</h3>
              <ul className="space-y-4 text-background/80">
                <li>15-20% usage → 75%+ usage</li>
                <li>Zero champions → 50-200 active advocates</li>
                <li>Siloed adoption → Cross-functional learning</li>
                <li>Mandates → Organic spread</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">12+ months</h3>
              <ul className="space-y-4 text-background/80">
                <li>Self-sustaining adoption infrastructure</li>
                <li>Community becomes competitive advantage</li>
                <li>Internal capability that compounds</li>
                <li>Lower training costs, higher usage rates</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The Trajectory */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              THE TRAJECTORY
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              Your Journey
            </h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {trajectory.map((phase, index) => (
              <div key={index} className="space-y-4">
                <div className="text-4xl font-bold text-foreground/20">{index + 1}</div>
                <h3 className="text-xl font-bold">{phase.phase}</h3>
                <p className="text-sm font-medium text-muted-foreground">{phase.timeline}</p>
                <p className="text-muted-foreground leading-relaxed">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              CASE STUDIES
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              MOAT in Practice
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-background p-8 space-y-6">
                <h3 className="text-2xl font-bold">{study.company}</h3>
                <div>
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">CHALLENGE</p>
                  <p className="text-muted-foreground">{study.challenge}</p>
                </div>
                <div>
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">MOAT APPLICATION</p>
                  <p className="text-muted-foreground">{study.application}</p>
                </div>
                <div>
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-2">RESULT</p>
                  <p className="font-medium">{study.result}</p>
                </div>
                <p className="text-lg font-bold pt-4 border-t border-foreground/10">{study.insight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Community Drives Adoption */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
            THE DIFFERENCE
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-12">
            Why Community Drives Adoption
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-muted-foreground">Traditional approach:</h3>
              <p className="text-lg">Technology → Training → Policy → Hope for adoption</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold">MOAT approach:</h3>
              <p className="text-lg">Mission → Champions → Peer learning → Identity → Adoption</p>
            </div>
          </div>
          
          <div className="pt-12 border-t border-foreground/10 space-y-6">
            <p className="text-xl"><span className="font-bold">Traditional</span> = compliance (stops when pressure stops)</p>
            <p className="text-xl"><span className="font-bold">MOAT</span> = culture (continues because it's "how we work")</p>
            <div className="pt-8">
              <p className="text-2xl font-bold">Mandates create resistance.</p>
              <p className="text-2xl font-bold">Community creates momentum.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-background/60 mb-6">
            OUR APPROACH
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-12">
            What We Do (And Don't Do)
          </h2>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-background/60">We don't:</h3>
              <ul className="space-y-3 text-background/70">
                <li>Deploy technology</li>
                <li>Run training workshops</li>
                <li>Write policies</li>
                <li>Manage change programs</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold">We do:</h3>
              <ul className="space-y-3 text-background/90">
                <li>Build champion networks</li>
                <li>Design peer learning systems</li>
                <li>Create communities of practice</li>
                <li>Develop tribal identity</li>
                <li>Establish adoption infrastructure</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 mt-12 border-t border-background/20">
            <p className="text-2xl font-bold">The result: Human infrastructure that turns AI investments into daily habits.</p>
            <p className="text-xl text-background/70 mt-4">Not inspiration. Not transformation promises. Infrastructure.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
            GET STARTED
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8">
            Ready to Apply MOAT?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-2xl mx-auto">
            Start with an assessment. 30 minutes to diagnose your AI adoption gaps and recommend the right service approach.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="bg-foreground text-background font-medium px-8 py-6 text-base group"
                data-testid="button-framework-book"
              >
                Book Your Assessment
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* The Principle */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-6 text-2xl md:text-3xl font-bold">
            <p>Technology gets deployed.</p>
            <p>Behavior gets adopted.</p>
            <p>Community drives both.</p>
          </div>
          <p className="text-xl text-muted-foreground mt-12 max-w-3xl mx-auto leading-relaxed">
            The MOAT Framework builds the community infrastructure that makes AI adoption work—and creates competitive advantage that compounds over time.
          </p>
          <p className="text-2xl font-bold mt-8">Build the infrastructure. Drive the behavior.</p>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
