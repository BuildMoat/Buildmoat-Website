import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import founderImage from '@assets/Emeka.profile_1764187932394.png';
import { useDemoModal } from "@/contexts/DemoModalContext";

export default function About() {
  const [, navigate] = useLocation();
  const { openDemoModal } = useDemoModal();
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="About | Evidencing AI Accountability"
        description="AI accountability is becoming a board-level obligation. BuildMoat connects AI activity to named ownership, human oversight, governance decisions, and evidential audit trails for regulated UK financial services firms."
        canonical="/about"
      />
      <Navigation />

      {/* Main editorial content */}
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
          AI accountability is becoming a board-level obligation.
        </h1>

        {/* Body copy */}
        <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
          <p>
            AI is already influencing decisions inside regulated financial services firms. Customer outcomes. Risk assessments. Operational processes. Internal workflows.
          </p>
          <p>
            The technology moved faster than the accountability structures around it. Now regulators are closing the gap.
          </p>
          <p>
            Their question is not whether firms use AI. It is whether the named individual responsible can prove they acted on their oversight obligations. In real time. Not reconstructed after the fact.
          </p>
          <p className="text-foreground font-medium">
            Regulators do not hold systems accountable. They hold people accountable.
          </p>
          <p>
            Under SM&CR, Consumer Duty, DORA, and the EU AI Act, accountability is personal. A named individual carries responsibility for decisions influenced by AI systems they may not fully see, track, or govern today. The evidence that they exercised oversight either exists or it does not. Most firms discover which one they are when the regulator asks.
          </p>
          <p className="text-foreground font-medium">
            BuildMoat was created to close that gap.
          </p>
          <p>
            We build the real-time evidence infrastructure that proves named individuals acted on their regulatory accountability, before, during, and after automated decisions are made. Not policy documents. Not monitoring dashboards. A continuously captured, human-reviewed evidence record that answers the regulatory question directly, without reconstruction.
          </p>
          <p>
            We started in UK financial services because SM&CR is one of the clearest expressions of where global regulation is heading. Named accountability. Documented oversight. Personal liability. The same obligation exists under DORA and the EU AI Act. The terminology changes. The requirement does not.
          </p>
          <p>
            BuildMoat is built for firms that know AI governance is no longer a future policy issue. It is a personal accountability obligation now. And the evidence that supports it has to be built before scrutiny arrives, not after it.
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-foreground/10 my-20" />

        {/* Founder section */}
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
              <p className="text-muted-foreground text-sm mt-1">Founder & CEO</p>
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

          <div className="md:col-span-2 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I spent 15 years across the Bank of England, HSBC, Mastercard, BMO Capital Markets, and Accenture, working inside heavily regulated environments where accountability matters long before regulators arrive.
            </p>
            <p>
              The pattern was always the same.
            </p>
            <div className="space-y-2">
              <p>Systems evolve faster than governance.</p>
              <p>Responsibility becomes blurred.</p>
              <p>Evidence becomes difficult to reconstruct after the fact.</p>
            </div>
            <p>
              AI accelerates that problem dramatically.
            </p>
            <p>
              BuildMoat is the infrastructure I believed regulated firms would eventually need.
            </p>
            <p className="text-foreground font-medium">
              Now they do.
            </p>
          </div>
        </div>

        {/* What drives us */}
        <div className="border-t border-foreground/10 pt-20 mb-20">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-8 uppercase">
            What drives us
          </p>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              AI has changed what is possible inside regulated financial services. It has not changed who is accountable when something goes wrong.
            </p>
            <p>
              Under every regulatory regime that governs AI, accountability is personal. It falls on a named individual. Not the system. Not the vendor. The person whose name is on the record.
            </p>
            <p>
              That person cannot discharge their obligations with policies, assurances, or narratives. Regulators require evidential oversight. Verifiable, contemporaneous records that prove a named individual exercised control, before the decision ran, while it was running, and at every point since. Not a reconstruction of what should have happened. Proof of what did.
            </p>
            <p className="text-foreground font-medium">
              That standard is what BuildMoat builds to. And it is the standard we hold ourselves to in every client engagement.
            </p>
          </div>
        </div>

        {/* CTA */}
        <Button
          size="lg"
          className="bg-foreground text-background font-medium px-10 group"
          onClick={openDemoModal}
          data-testid="button-about-book"
        >
          Book a Demo
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>

      </main>

      <Footer />
    </div>
  );
}
