import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from '@assets/pexels-divinetechygirl-1181264_1768697629858.jpg';
import founderImage from '@assets/Emeka.profile_1764187932394.png';

export default function About() {
  const values = [
    {
      title: "BUILD",
      intro: "We create infrastructure, not campaigns.",
      points: [
        "Champion networks that last years, not workshops that last hours.",
        "Peer learning systems that compound, not training programs that fade.",
        "Operating models that scale, not pilots that stall."
      ],
      closing: "We build the layer everyone else skips."
    },
    {
      title: "MEASURE",
      intro: "We track behavior, not sentiment.",
      points: [
        "Not \"Do people like AI?\" but \"Do they use it daily?\"",
        "Not \"Did they attend training?\" but \"Did usage increase?\"",
        "Not access. Not awareness. Not satisfaction."
      ],
      closing: "Usage. Time saved. Referrals. Results."
    },
    {
      title: "PROVE",
      intro: "We show receipts, not promises.",
      points: [
        "Built 2,000-person communities with 60% engagement.",
        "Took organizations from 15% to 75% adoption in 90 days.",
        "Worked inside HSBC, Mastercard, Bank of England for 15 years."
      ],
      closing: "The work speaks. The numbers speak. We don't need to."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section - Spacemade Style */}
      <section className="relative min-h-[80vh] flex items-end">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-[0.2em] text-white/60 mb-6">
              ABOUT US
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6" data-testid="text-about-headline">
              Not Just Another Consultancy
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              We build the human infrastructure that makes AI investments work.
            </p>
          </div>
        </div>
      </section>

      {/* Our DNA Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
                OUR DNA
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
                What We Believe
              </h2>
            </div>
            <div className="lg:pt-8 space-y-8">
              <p className="text-xl md:text-2xl leading-relaxed">
                At BuildMoat, we believe that AI adoption fails not because of technology, but because of missing human infrastructure.
              </p>
              <p className="text-xl md:text-2xl leading-relaxed">
                This is why we build the community layer that turns 15% daily usage into 75%.
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 pt-16 border-t border-foreground/10">
            <div className="space-y-4">
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground">
                OUR MISSION
              </p>
              <p className="text-2xl md:text-3xl font-bold leading-tight">
                Help 100 enterprises close the AI adoption gap through proven human infrastructure.
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground">
                OUR VISION
              </p>
              <p className="text-2xl md:text-3xl font-bold leading-tight">
                A world where AI investments actually work—where behavior change at scale is built, not hoped for.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <p className="text-sm font-medium tracking-[0.2em] text-background/60 mb-6">
              OUR VALUES
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              How We Operate
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-8 mb-20">
            {values.map((value, index) => (
              <div key={index} className="space-y-6">
                <h3 className="text-3xl md:text-4xl font-bold">{value.title}</h3>
                <p className="text-xl font-medium text-background/90">{value.intro}</p>
                <div className="space-y-3">
                  {value.points.map((point, pointIndex) => (
                    <p key={pointIndex} className="text-background/70 leading-relaxed">
                      {point}
                    </p>
                  ))}
                </div>
                <p className="text-lg font-semibold pt-4 border-t border-background/20">
                  {value.closing}
                </p>
              </div>
            ))}
          </div>
          
          <div className="pt-12 border-t border-background/20">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center">
              BUILD. MEASURE. PROVE.
            </p>
          </div>
        </div>
      </section>

      {/* Our Founder Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
                OUR FOUNDER
              </p>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
                Emeka Ogbonnaya
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  After more than 15 years leading product, payments, and strategy initiatives at Accenture, Mastercard, BMO Capital Markets, MUFG, and the Bank of England, Emeka reached a hard conclusion. Technology almost never fails. Adoption does.
                </p>
                <p>
                  Across large, regulated institutions, he repeatedly saw the same structural flaw. Enterprises pour billions into AI infrastructure while underinvesting in the human systems that determine whether people actually change how work gets done. In the AI era, that gap is becoming the primary source of risk and competitive weakness.
                </p>
                <p>
                  High-performing organizations are no longer constrained by tools. They are constrained by behavior, culture, and coordination. The companies that will win are those that intentionally build a community layer that aligns people, reshapes habits, and sustains real change.
                </p>
                <p>
                  To operationalize this insight, Emeka developed the MOAT Framework. It is the strategic lens he uses to design the human infrastructure required for AI adoption while building defensibility against external competition in a world where technology rapidly commoditizes.
                </p>
                <p>
                  BuildMoat was founded to turn this perspective into a disciplined, repeatable approach to enterprise AI adoption and competitive advantage.
                </p>
              </div>
              <div className="mt-8">
                <a 
                  href="https://www.linkedin.com/in/emeka-ogbonnaya/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-foreground font-medium group"
                >
                  Connect on LinkedIn
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img 
                  src={founderImage} 
                  alt="Emeka Ogbonnaya - Founder of BuildMoat" 
                  className="w-full max-w-md mx-auto grayscale"
                  data-testid="image-founder"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Team Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              THE TEAM
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
              BuildMoat brings together a unique combination of expertise:
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Ex-Strategy Consultants</h3>
              <p className="text-muted-foreground leading-relaxed">
                Rigorous analytical frameworks and business transformation experience.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Community Consultants</h3>
              <p className="text-muted-foreground leading-relaxed">
                Deep expertise in building identity-driven communities that scale.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Product Leaders</h3>
              <p className="text-muted-foreground leading-relaxed">
                Working together on AI transformation projects across industries.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Governance Leads</h3>
              <p className="text-muted-foreground leading-relaxed">
                Operating Model Governance for Agentic AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8">
            Ready to close the adoption gap?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-2xl">
            Most enterprises waste months debating AI strategy while adoption stays at 15%. We can diagnose your gaps in 30 minutes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="bg-foreground text-background font-medium px-8 py-6 text-base group"
                data-testid="button-about-book"
              >
                Book Your Assessment
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <a href="https://buildmoat.co.uk/moat-framework" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                variant="outline" 
                className="font-medium px-8 py-6 text-base"
                data-testid="button-about-framework"
              >
                Learn Our Approach
              </Button>
            </a>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
