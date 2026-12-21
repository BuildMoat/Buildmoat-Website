import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ArrowLeft, AlertTriangle, CheckCircle } from "lucide-react";
import heroImage from '@assets/pexels-pavel-danilyuk-7674852_1768731474746.jpg';
import { trackEvent } from "@/lib/analytics";

export default function AgentProductionization() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Agent Productionization | Evidencing AI Accountability"
        description="How to move AI agents from prototype to production safely in regulated financial services. Governance, human oversight, and accountability requirements for FCA-regulated firms."
        canonical="/guides/agent-productionization"
      />
      <Navigation />
      <main>
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-end">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-[0.2em] text-white/60 mb-6">
              REFERENCE GUIDE
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-6" data-testid="text-agent-headline">
              Agent Productionization in the Enterprise
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              A Board-Level Perspective on Scaling AI Agents Safely, Credibly, and at Pace
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="px-8 md:px-16 lg:px-20 py-6 border-b border-foreground/10">
        <Link href="/resources">
          <span className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Resources
          </span>
        </Link>
      </div>

      {/* Content */}
      <article className="py-16 md:py-24 px-8 md:px-16 lg:px-20">
        <div className="max-w-3xl mx-auto">
          
          {/* Executive Brief */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Executive Brief</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Across industries, enterprises are moving quickly to deploy AI agents. The technology is proving capable. The limiting factor is no longer infrastructure, models, or tooling. It is the organisation's ability to make agents <em>trusted, governable, and routinely used</em> in real work.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Most agent initiatives stall after initial deployment. Not because the agents fail, but because organisations underestimate the sociotechnical challenge of changing how people work alongside autonomous systems. Boards increasingly see this pattern play out as rising experimentation, growing governance anxiety, and limited measurable return.
            </p>
            <div className="bg-muted/30 p-6 border-l-4 border-foreground">
              <p className="text-lg font-medium">
                This paper outlines why agent productionization is fundamentally a leadership and operating-model challenge, not a software problem, and presents a proven lens for addressing it at enterprise scale.
              </p>
            </div>
          </section>

          {/* Section 1 */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">1. The Agent Productionization Problem Boards Are Facing</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              In most enterprises, agent programmes follow a familiar trajectory. Technical teams successfully deploy agents into controlled environments. Early pilots demonstrate promise. Executive interest grows. Then progress slows.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              At this stage, organisations typically experience the same signals:
            </p>
            <ul className="space-y-3 text-lg text-muted-foreground mb-6">
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                Agent usage remains concentrated among a small technical minority
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                Frontline teams hesitate to rely on agents for real decisions
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                Governance teams respond by tightening controls
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                Shadow usage increases outside approved pathways
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                Leadership struggles to answer: <em>are agents actually being used to deliver business outcomes?</em>
              </li>
            </ul>
            <p className="text-lg font-medium">
              What appears to be a tooling or compliance issue is, in reality, an organisational one. The enterprise has deployed agents without building the human infrastructure required to sustain them.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">2. Why Agent Scaling Is a Sociotechnical Challenge</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              AI agents introduce a new operating reality. They do not simply automate tasks. They participate in decision-making, interpretation, and coordination. This shifts responsibility, accountability, and professional identity.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Traditional change levers - training sessions, usage mandates, and policy documents - are insufficient for this class of technology. People must trust agents, understand when to rely on them, know when not to, and feel safe admitting failure when things break.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Without deliberate intervention, organisations default to one of two failure modes:
            </p>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="p-6 bg-muted/30">
                <h3 className="text-xl font-bold mb-2">Adoption Stagnation</h3>
                <p className="text-muted-foreground">Where agents exist but are rarely used in meaningful workflows</p>
              </div>
              <div className="p-6 bg-muted/30">
                <h3 className="text-xl font-bold mb-2">Uncontrolled Proliferation</h3>
                <p className="text-muted-foreground">Where agents are used informally without governance or visibility</p>
              </div>
            </div>
            <p className="text-lg font-medium">
              Neither outcome is acceptable at board level.
            </p>
          </section>

          {/* Section 3 */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">3. The Missing Layer: Human Infrastructure</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              High-performing organisations distinguish themselves not by better technology, but by stronger human systems that sit around it. For agents, this human infrastructure determines whether adoption becomes routine or fragile.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Human infrastructure includes:
            </p>
            <ul className="space-y-3 text-lg text-muted-foreground mb-6">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                Clear alignment between agent use and organisational purpose
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                Visible peer leadership demonstrating safe, valuable use
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                Ongoing peer-to-peer learning about what works and what does not
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                Shared norms that define what "good agent use" looks like
              </li>
            </ul>
            <p className="text-lg font-medium">
              When this layer is absent, governance becomes reactive and adoption becomes brittle. When it is present, adoption scales predictably and safely.
            </p>
          </section>

          {/* Section 4 - MOAT Framework */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">4. The MOAT Framework for Agent Productionization</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              BuildMoat applies the MOAT Framework as a board-level lens for building this missing infrastructure. The framework focuses on four interdependent pillars that determine whether agents become embedded capabilities or stalled experiments.
            </p>

            <div className="space-y-8">
              <div className="p-6 bg-muted/30">
                <h3 className="text-2xl font-bold mb-2">Mindset & Anxiety Reduction</h3>
                <p className="text-muted-foreground">
                  Agents must be positioned to augment professional contribution, not threaten it. Reducing anxiety around agent use builds the psychological safety required for experimentation and reduces the shadow AI risk before it becomes ungovernable.
                </p>
              </div>
              <div className="p-6 bg-muted/30">
                <h3 className="text-2xl font-bold mb-2">Operations & Workflow Integration</h3>
                <p className="text-muted-foreground">
                  Agents only deliver value when embedded into real workflows. The goal is to make agent use invisible and inevitable - integrated into existing tools and daily rituals rather than requiring context-switching or additional steps.
                </p>
              </div>
              <div className="p-6 bg-muted/30">
                <h3 className="text-2xl font-bold mb-2">Adoption Habits & Peer-Led Scaling</h3>
                <p className="text-muted-foreground">
                  Adoption spreads through peers, not mandates. Identifying and empowering agent champions creates a credible distribution network for new behaviours - and generates organic governance intelligence from the inside out.
                </p>
              </div>
              <div className="p-6 bg-muted/30">
                <h3 className="text-2xl font-bold mb-2">Transformation & Lasting Moat</h3>
                <p className="text-muted-foreground">
                  At scale, adoption becomes cultural. When agent mastery signals competence and professionalism, usage sustains without enforcement - and the organisation builds a competitive advantage in AI capability that compounds over time.
                </p>
              </div>
            </div>
            <p className="text-lg font-medium mt-8">
              Together, these pillars transform agent use from isolated experimentation into organisational capability.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">5. Community as a Governance Mechanism</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Boards often assume governance must tighten as agents scale. In practice, governance fails when it is purely top-down.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Community-led governance complements formal controls by:
            </p>
            <ul className="space-y-3 text-lg text-muted-foreground mb-6">
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                Making acceptable use visible
              </li>
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                Encouraging early disclosure of failures
              </li>
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                Reducing shadow usage
              </li>
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                Creating social accountability around risk
              </li>
            </ul>
            <p className="text-lg font-medium">
              When rules are co-created by practitioners, compliance increases and oversight improves.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">6. Measuring What Matters</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Traditional metrics such as logins or deployment counts do not reflect real adoption. Board-level oversight requires different indicators.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Effective measurement focuses on:
            </p>
            <ul className="space-y-3 text-lg text-muted-foreground mb-6">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                Workflow integration, not experimentation
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                Peer-led onboarding activity
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                Volume and diversity of shared use cases
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                Reduction in governance escalations
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 flex-shrink-0" />
                Consistency of usage across functions
              </li>
            </ul>
            <p className="text-lg font-medium">
              These indicators provide early warning signals and predictable insight into future ROI.
            </p>
          </section>

          {/* Section 7 */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">7. Common Productionization Failure Patterns</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Enterprises repeatedly encounter the same anti-patterns:
            </p>
            <ul className="space-y-3 text-lg text-muted-foreground mb-6">
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                Over-reliance on training without behavioural reinforcement
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                Centralised governance that slows innovation
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                Success stories curated for optics rather than learning
              </li>
              <li className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                Champion burnout due to lack of recognition or structure
              </li>
            </ul>
            <p className="text-lg font-medium">
              Each reflects underinvestment in human infrastructure, not technical weakness.
            </p>
          </section>

          {/* Section 8 */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">8. What Boards Should Ask Next</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Boards overseeing agent programmes should be asking:
            </p>
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-muted/30 border-l-4 border-foreground">
                <p className="text-lg font-medium">Who is visibly using agents in real decision-making?</p>
              </div>
              <div className="p-4 bg-muted/30 border-l-4 border-foreground">
                <p className="text-lg font-medium">How are safe practices spreading between teams?</p>
              </div>
              <div className="p-4 bg-muted/30 border-l-4 border-foreground">
                <p className="text-lg font-medium">Where does governance rely on trust versus enforcement?</p>
              </div>
              <div className="p-4 bg-muted/30 border-l-4 border-foreground">
                <p className="text-lg font-medium">What early indicators predict sustainable adoption?</p>
              </div>
            </div>
            <p className="text-lg font-medium">
              Clear answers to these questions signal production readiness.
            </p>
          </section>

          {/* Section 9 */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">9. The BuildMoat Perspective</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              BuildMoat focuses exclusively on the human infrastructure required for AI adoption at scale. We do not deploy technology. We design the conditions under which technology becomes trusted, governable, and valuable.
            </p>
            <p className="text-lg font-medium">
              Our work bridges the gap between agent deployment and institutionalisation, enabling organisations to scale with confidence rather than caution.
            </p>
          </section>

          {/* Closing Reflection */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Closing Reflection</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              The question facing boards is no longer whether agents can be deployed. It is whether the organisation is prepared to live with them.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Enterprises that invest early in human infrastructure will scale agents safely and gain durable advantage. Those that do not will remain trapped between experimentation and risk.
            </p>
            <div className="bg-foreground text-background p-8">
              <p className="text-xl font-bold">
                The difference is not technology. It is leadership, structure, and intent.
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="pt-8 border-t border-foreground/10">
            <div className="text-center">
              <p className="text-xl font-bold mb-6">Ready to productionize your AI agents?</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/assessment" onClick={() => trackEvent("authority_assessment_cta_clicked", "assessment", "agent_productionization")}>
                  <Button variant="default" className="px-8" data-testid="button-book-assessment">
                    Start AI Authority &amp; Value Assessment
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/solutions">
                  <Button variant="outline" className="px-8" data-testid="button-view-services">
                    View Our Services
                  </Button>
                </Link>
              </div>
            </div>
          </section>

        </div>
      </article>
      
      </main>
      <Footer />
    </div>
  );
}
