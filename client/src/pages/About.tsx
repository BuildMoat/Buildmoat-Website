import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import founderImage from '@assets/Emeka.profile_1764187932394.png';

export default function About() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="About | The Independent Accountability Layer for AI"
        description="BuildMoat is building the independent Accountability Layer for AI, providing real-time evidence infrastructure for named individuals responsible for AI-influenced decisions."
        canonical="/about"
      />
      <Navigation />

      <main className="pt-32 pb-24 px-8 md:px-16 lg:px-20 max-w-3xl mx-auto">

        {/* Back link */}
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-16 group"
          data-testid="link-about-back"
        >
          <ArrowLeft className="mr-2 w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          Back
        </button>

        {/* Headline */}
        <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-16" data-testid="text-about-headline">
          The Independent Accountability Layer for AI.
        </h1>

        {/* Body copy, section 1 */}
        <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
          <p>
            AI is already making and influencing critical decisions inside regulated financial services firms, from creditworthiness and customer outcomes to fraud detection, compliance, and operational workflows.
          </p>
          <p>
            The technology has moved faster than the governance frameworks designed to contain it. Regulators are now closing the gap.
          </p>
          <p>
            Their core question is no longer whether your firm uses AI. It is whether the named individual responsible can prove they exercised reasonable steps and meaningful oversight, in real time, not reconstructed after an incident.
          </p>
          <p className="text-foreground font-medium">
            Regulators do not hold systems accountable. They hold people accountable.
          </p>
          <p>
            Under SM&CR, the Consumer Duty, operational resilience rules, and emerging expectations around agentic systems, accountability is personal. A named Senior Manager carries ultimate responsibility for decisions influenced or executed by AI systems they may not fully see, track, or govern today.
          </p>
          <p>
            When a regulator, auditor, or board committee asks what happened, the evidence either exists or it does not. Most firms only discover which position they are in once scrutiny arrives.
          </p>
          <p className="text-foreground font-medium">
            BuildMoat exists to close that gap permanently.
          </p>
          <p>
            We are building the independent Accountability Layer for AI.
          </p>
          <p>
            Our platform provides the real-time evidence infrastructure that lets named individuals demonstrate they met their regulatory obligations before, during, and after automated and autonomous decisions occur. Continuously captured, identity-bound, immutable, and ready for examination, without post-hoc reconstruction.
          </p>
          <p>
            This is not static policy documents stored in SharePoint.
          </p>
          <p>
            It is not a generic monitoring dashboard built for developers.
          </p>
          <p>
            It is not another governance checklist.
          </p>
          <p>
            It is the control plane and system of record that sits between AI agents and the enterprise, purpose-built for the realities of UK financial services regulation and designed from the ground up for managed, single-tenant deployment in highly controlled environments.
          </p>
          <p>
            We start in UK financial services because it is the most demanding and sophisticated accountability regime in the world. Solving the problem here creates the standard that the rest of regulated industry will follow as autonomous systems scale.
          </p>
          <p className="text-foreground font-medium">
            BuildMoat turns the regulatory requirement for personal accountability into operational reality.
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-foreground/10 my-20" />

        {/* Founder section */}
        <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-12">
          From the Founder
        </p>

        <div className="grid md:grid-cols-3 gap-12 items-start mb-20">
          <div className="md:col-span-1">
            <img
              src={founderImage}
              alt="Emeka Ogbonnaya, Founder and CEO, BuildMoat"
              className="w-full max-w-[200px] grayscale"
              data-testid="image-founder"
            />
            <div className="mt-6">
              <p className="font-bold text-base">Emeka Ogbonnaya</p>
              <p className="text-muted-foreground text-sm mt-1">Founder &amp; CEO, BuildMoat</p>
              <a
                href="https://www.linkedin.com/in/emeka-ogbonnaya/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-foreground font-medium group mt-4 text-sm"
                data-testid="link-founder-linkedin"
              >
                Connect on LinkedIn
                <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <blockquote className="text-lg text-muted-foreground leading-relaxed space-y-6 border-l-2 border-foreground/20 pl-8">
              <p>
                "I spent 15 years inside heavily regulated environments, including the Bank of England, HSBC, Mastercard, and BMO Capital Markets, where accountability matters long before regulators arrive.
              </p>
              <p>
                Across every institution, I saw the exact same failure mode: systems evolve faster than governance, responsibility becomes blurred, and evidence becomes impossible to reconstruct after the fact.
              </p>
              <p>
                AI accelerates that problem exponentially. I founded BuildMoat because regulated firms can no longer rely on manual paper trails to defend automated decisions. They need automated, contemporaneous evidence capture built directly into the operational workflow."
              </p>
            </blockquote>
          </div>
        </div>

        {/* The Standard We Build To */}
        <div className="border-t border-foreground/10 pt-20 mb-20">
          <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-12">
            The Standard We Build To
          </p>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              AI has transformed operational efficiency in financial services. It has not changed who is on the hook when something goes wrong.
            </p>
            <p>
              Accountability falls on a named individual, not the system vendor, not the data science team, and not the algorithm.
            </p>
            <p>
              That individual cannot discharge their obligations with high-level policies or passive assurances. Regulators require evidential oversight: verifiable, contemporaneous records proving that a named human exercised control before an action was taken, while it ran, and at every point since.
            </p>
            <p className="text-foreground font-medium">
              That standard is what BuildMoat builds to. It is the evidence infrastructure required for the modern financial enterprise.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="border-t border-foreground/10 pt-20">
          <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-6">
            Ready to Prove Your AI Governance?
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Don't wait for an audit, incident, or regulatory inquiry to test your evidence trail.
          </p>
          <Button
            size="lg"
            className="bg-foreground text-background font-medium px-10 group"
            onClick={() => { navigate("/"); setTimeout(() => { document.getElementById("demo-form")?.scrollIntoView({ behavior: "smooth" }); }, 100); }}
            data-testid="button-about-cta"
          >
            Request a Demo
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

      </main>

      <Footer />
    </div>
  );
}
