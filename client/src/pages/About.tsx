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
        title="About BuildMoat — Accountability Infrastructure for AI"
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
            AI is already influencing decisions inside regulated financial services firms.
          </p>
          <div className="space-y-2 pl-0">
            <p>Customer outcomes.</p>
            <p>Operational processes.</p>
            <p>Risk assessments.</p>
            <p>Internal workflows.</p>
          </div>
          <p>
            The technology moved faster than the accountability structures around it.
          </p>
          <p>
            Now regulators are closing the gap.
          </p>
          <p>
            Their question is not whether firms use AI. It is whether a named individual can evidence oversight of it.
          </p>
          <p className="text-foreground font-medium">
            That changes everything.
          </p>
          <p>
            Regulators do not hold systems accountable. They hold people accountable.
          </p>
          <p>
            Under SM&CR, accountability is personal. A named Senior Manager carries responsibility for decisions made under their remit, including decisions influenced by AI systems they may not fully see, track, or govern today.
          </p>
          <p>
            Most firms are not structurally prepared for that reality.
          </p>
          <div className="space-y-2">
            <p>AI workflows exist across business units without clear ownership.</p>
            <p>Oversight evidence is fragmented across systems.</p>
            <p>Governance is retrospective, manual, and difficult to defend under scrutiny.</p>
          </div>
          <p className="text-foreground font-medium">
            BuildMoat was created to solve that problem.
          </p>
          <p>
            We are building the accountability infrastructure layer for AI in regulated firms.
          </p>
          <div className="space-y-2">
            <p>Not another monitoring dashboard.</p>
            <p>Not another regulatory update platform.</p>
          </div>
          <p>
            Infrastructure that connects AI activity, named ownership, human oversight, governance decisions, and evidential audit trails into a system firms can actually defend.
          </p>
          <p>
            We started with UK financial services because SM&CR is the clearest expression of where global regulation is heading.
          </p>
          <div className="space-y-2">
            <p>Named accountability.</p>
            <p>Documented oversight.</p>
            <p>Personal liability.</p>
          </div>
          <p>
            If accountability infrastructure works under FCA scrutiny, it works anywhere regulators expect human responsibility for automated systems.
          </p>
          <p>
            BuildMoat is built for firms that already understand what is coming. The firms that know AI governance is no longer a future policy issue. It is an operational accountability issue now.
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
              AI has changed what is possible inside regulated financial services.
            </p>
            <p>
              It has not changed who is accountable when something goes wrong.
            </p>
            <p>
              Under every regulatory regime that governs AI, accountability is personal. It falls on a named individual. Not the system. Not the vendor. The person whose name is on the record.
            </p>
            <p>
              Our belief is simple. AI should make regulated firms stronger, not more exposed. The infrastructure that governs it should be as rigorous as the obligations it serves.
            </p>
            <p className="text-foreground font-medium">
              That belief is why BuildMoat exists. And it guides how we build and work with every client.
            </p>
          </div>
        </div>

        {/* CTA */}
        <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
          <Button
            size="lg"
            className="bg-foreground text-background font-medium px-10 group"
            data-testid="button-about-book"
          >
            Book a Mapping Review
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </a>

      </main>

      <Footer />
    </div>
  );
}
