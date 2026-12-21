import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ArrowLeft, CheckCircle, XCircle } from "lucide-react";
import heroImage from '@assets/pexels-pavel-danilyuk-7674852_1768731474746.jpg';
import { trackEvent } from "@/lib/analytics";

export default function AIAdoptionOffice() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="AI Adoption Office | Evidencing AI Accountability"
        description="A practical guide to establishing an AI Adoption Office inside regulated financial services firms. Roles, governance structures, and accountability frameworks explained."
        canonical="/guides/ai-adoption-office"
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-6" data-testid="text-aiao-headline">
              The AI Adoption Office
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              A Reference Model for Enterprise AI Adoption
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
          
          {/* Definition */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Definition</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              The AI Adoption Office (AIAO) is a permanent enterprise function accountable for turning deployed AI capabilities into sustained, measurable changes in how work is done.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              It exists to close the gap between AI availability and AI usage at scale.
            </p>
            <div className="bg-muted/30 p-6 border-l-4 border-foreground">
              <p className="text-lg font-medium">
                The AI Adoption Office does not build models, deploy platforms, or own P&L. It owns behaviour change, workflow integration, and adoption sustainability.
              </p>
            </div>
          </section>

          {/* Why It Exists */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why the AI Adoption Office Exists</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Enterprises consistently face the same failure mode:
            </p>
            <ul className="space-y-3 text-lg text-muted-foreground mb-6">
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                AI tools are deployed successfully
              </li>
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                Training is delivered
              </li>
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                Governance is defined
              </li>
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                Usage stalls at 15–30%
              </li>
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                ROI remains unclear
              </li>
              <li className="flex items-start gap-3">
                <span className="text-foreground mt-1">•</span>
                Shadow usage increases
              </li>
            </ul>
            <p className="text-lg font-medium mb-4">
              This failure is not technical. It is organisational.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The AI Adoption Office exists because no existing function owns AI behaviour change end-to-end.
            </p>
          </section>

          {/* Core Mandate */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The Core Mandate</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              The AI Adoption Office owns four outcomes:
            </p>
            <div className="space-y-6">
              <div className="p-6 bg-muted/30">
                <h3 className="text-xl font-bold mb-2">Adoption at Scale</h3>
                <p className="text-muted-foreground">AI becomes routine work across functions, not isolated experimentation.</p>
              </div>
              <div className="p-6 bg-muted/30">
                <h3 className="text-xl font-bold mb-2">Workflow Integration</h3>
                <p className="text-muted-foreground">AI is embedded into real workflows, not taught as generic capability.</p>
              </div>
              <div className="p-6 bg-muted/30">
                <h3 className="text-xl font-bold mb-2">Sustained Behaviour Change</h3>
                <p className="text-muted-foreground">Adoption persists beyond pilots, champions, or leadership attention.</p>
              </div>
              <div className="p-6 bg-muted/30">
                <h3 className="text-xl font-bold mb-2">Visible ROI and Risk Control</h3>
                <p className="text-muted-foreground">Leaders can see where AI is working, where it is not, and why.</p>
              </div>
            </div>
          </section>

          {/* What It Is Not */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What the AI Adoption Office Is Not</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-lg">
                <XCircle className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Not an AI Centre of Excellence</span>
              </div>
              <div className="flex items-center gap-3 text-lg">
                <XCircle className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Not a transformation programme</span>
              </div>
              <div className="flex items-center gap-3 text-lg">
                <XCircle className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Not a training team</span>
              </div>
              <div className="flex items-center gap-3 text-lg">
                <XCircle className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Not a governance body</span>
              </div>
              <div className="flex items-center gap-3 text-lg">
                <XCircle className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Not a temporary initiative</span>
              </div>
            </div>
            <p className="text-xl font-bold mt-8">
              It is enterprise infrastructure for the AI era.
            </p>
          </section>

          {/* Operating Model */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The AI Adoption Office Operating Model</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              The model consists of five permanent capabilities.
            </p>

            {/* Capability 1 */}
            <div className="mb-10 pb-10 border-b border-foreground/10">
              <h3 className="text-2xl font-bold mb-2">1. Champion Networks</h3>
              <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-4">PURPOSE: Scale trust and credibility through peers</p>
              <ul className="space-y-2 text-muted-foreground mb-4">
                <li>• Identifies organic AI leaders inside teams</li>
                <li>• Enables demonstration of real workflows</li>
                <li>• Prevents champion burnout through rotation</li>
              </ul>
              <p className="text-lg font-medium">
                Output: Peer-led adoption, not mandate-driven compliance
              </p>
            </div>

            {/* Capability 2 */}
            <div className="mb-10 pb-10 border-b border-foreground/10">
              <h3 className="text-2xl font-bold mb-2">2. Playbook Factory</h3>
              <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-4">PURPOSE: Convert lived experience into reusable capability</p>
              <ul className="space-y-2 text-muted-foreground mb-4">
                <li>• Co-designs AI use inside high-value workflows</li>
                <li>• Runs short behavioural pilots</li>
                <li>• Documents when to use AI, when not to, and how to validate outputs</li>
              </ul>
              <p className="text-lg font-medium">
                Output: Role-specific playbooks that scale what actually works
              </p>
            </div>

            {/* Capability 3 */}
            <div className="mb-10 pb-10 border-b border-foreground/10">
              <h3 className="text-2xl font-bold mb-2">3. Peer Learning Infrastructure</h3>
              <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-4">PURPOSE: Make learning continuous and social</p>
              <ul className="space-y-2 text-muted-foreground mb-4">
                <li>• Communities of practice by function</li>
                <li>• Regular rituals, showcases, and office hours</li>
                <li>• Safe spaces for sharing failures and near misses</li>
              </ul>
              <p className="text-lg font-medium">
                Output: Collective intelligence that compounds over time
              </p>
            </div>

            {/* Capability 4 */}
            <div className="mb-10 pb-10 border-b border-foreground/10">
              <h3 className="text-2xl font-bold mb-2">4. Adoption Measurement</h3>
              <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-4">PURPOSE: Make adoption visible to leadership</p>
              <p className="text-muted-foreground mb-2">Tracks both:</p>
              <ul className="space-y-2 text-muted-foreground mb-4">
                <li>• Leading indicators: champion activity, peer learning, playbook usage</li>
                <li>• Lagging indicators: workflow adoption, time saved, quality gains</li>
              </ul>
              <p className="text-lg font-medium">
                Output: Board-level clarity on adoption health and ROI
              </p>
            </div>

            {/* Capability 5 */}
            <div className="mb-10">
              <h3 className="text-2xl font-bold mb-2">5. Community-Led Governance</h3>
              <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-4">PURPOSE: Increase compliance by aligning rules with reality</p>
              <ul className="space-y-2 text-muted-foreground mb-4">
                <li>• Co-creates acceptable use with practitioners</li>
                <li>• Evolves policy from real usage patterns</li>
                <li>• Reduces shadow AI through safe alternatives</li>
              </ul>
              <p className="text-lg font-medium">
                Output: Governance people follow because it fits how work is done
              </p>
            </div>
          </section>

          {/* How It Fits */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">How the AI Adoption Office Fits the Enterprise</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              The AI Adoption Office sits between existing functions.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <span className="font-bold min-w-[120px]">AI CoE:</span>
                <span className="text-muted-foreground">owns platforms, standards, models</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-bold min-w-[120px]">Business Units:</span>
                <span className="text-muted-foreground">own outcomes and execution</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-bold min-w-[120px]">Risk & Compliance:</span>
                <span className="text-muted-foreground">own controls</span>
              </div>
            </div>
            <p className="text-lg font-medium mb-6">
              The AI Adoption Office translates AI capability into daily work.
            </p>
            <div className="bg-muted/30 p-6 border-l-4 border-foreground">
              <p className="text-lg font-medium">
                Analogy: DevOps made software deployable at scale. The AI Adoption Office makes AI usable at scale.
              </p>
            </div>
          </section>

          {/* Minimum Viable */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Minimum Viable AI Adoption Office</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              A fully functional office does not need large headcount.
            </p>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">Core Team (2–4 people):</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• AI Adoption Office Lead</li>
                <li>• AI Operators (workflow and pilot specialists)</li>
                <li>• Community Manager</li>
                <li>• Adoption Analyst</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Extended Network:</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• 10–20 AI Champions per 1,000 employees</li>
                <li>• Cross-functional steering input (IT, Risk, HR, Business)</li>
              </ul>
            </div>
          </section>

          {/* What Changes */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What Changes When the Office Exists</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-foreground">
                    <th className="text-left py-4 pr-4 font-bold">Without the Office</th>
                    <th className="text-left py-4 pl-4 font-bold">With the Office</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-foreground/10">
                    <td className="py-3 pr-4">Adoption plateaus</td>
                    <td className="py-3 pl-4 text-foreground font-medium">Adoption compounds</td>
                  </tr>
                  <tr className="border-b border-foreground/10">
                    <td className="py-3 pr-4">Champions burn out</td>
                    <td className="py-3 pl-4 text-foreground font-medium">Champions rotate</td>
                  </tr>
                  <tr className="border-b border-foreground/10">
                    <td className="py-3 pr-4">Playbooks don't exist</td>
                    <td className="py-3 pl-4 text-foreground font-medium">Playbooks scale</td>
                  </tr>
                  <tr className="border-b border-foreground/10">
                    <td className="py-3 pr-4">Governance is bypassed</td>
                    <td className="py-3 pl-4 text-foreground font-medium">Governance is lived</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">ROI is assumed</td>
                    <td className="py-3 pl-4 text-foreground font-medium">ROI is evidenced</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* BuildMoat Position */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">BuildMoat's Position</h2>
            <p className="text-xl font-medium mb-6">
              BuildMoat is the defining authority on the AI Adoption Office.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              We formalised this model by observing what leading enterprises were already forced to build, then turning it into a repeatable operating system using the MOAT Framework:
            </p>
            <div className="space-y-3 mb-8">
              <p className="text-lg"><strong>M</strong> - Mindset & Anxiety Reduction</p>
              <p className="text-lg"><strong>O</strong> - Operations & Workflow Integration</p>
              <p className="text-lg"><strong>A</strong> - Adoption Habits & Peer-Led Scaling</p>
              <p className="text-lg"><strong>T</strong> - Transformation & Lasting Moat</p>
            </div>
            <p className="text-lg font-medium">
              The AI Adoption Office is the execution layer of that framework.
            </p>
          </section>

          {/* CTA */}
          <section className="pt-8 border-t border-foreground/10">
            <div className="text-center">
              <p className="text-xl font-bold mb-6">Ready to build your AI Adoption Office?</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/assessment" onClick={() => trackEvent("authority_assessment_cta_clicked", "assessment", "ai_adoption_office")}>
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
