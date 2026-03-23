import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from '@assets/pexels-divinetechygirl-1181264_1768697629858.jpg';
import founderImage from '@assets/Emeka.profile_1764187932394.png';

const howItWorks = [
  {
    number: "01",
    description: "AI continuously monitors FCA, PRA, and EU regulatory changes in real time, surfacing risk before it becomes exposure."
  },
  {
    number: "02",
    description: "Named compliance professionals review every alert. Human judgement. SM&CR accountability. Nothing actioned without qualified sign-off."
  },
  {
    number: "03",
    description: "Structured outputs delivered to your team. Evidence packs, audit trails, board-ready reporting. Ready when the regulator asks."
  }
];

const values = [
  {
    title: "Rigour",
    description: "Compliance has to be designed, not announced. We build repeatable systems because good intentions do not survive a regulatory review."
  },
  {
    title: "Evidence",
    description: "We are practitioners, not advocates. We count audit trails completed, alerts actioned, and accountability gaps closed. Not training sessions attended."
  },
  {
    title: "Continuity",
    description: "Named human oversight is not a feature. It is the service. Every decision has a person behind it. Every person has a name. That is what SM&CR requires and what we deliver."
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/65"></div>
        </div>
        <div className="relative z-10 text-center px-8">
          <h1
            className="text-5xl md:text-6xl font-bold tracking-tight text-white"
            data-testid="text-about-headline"
          >
            About Us
          </h1>
        </div>
      </section>

      {/* Opening statement */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
                We started from a question nobody in financial services wanted to answer.
              </h2>
            </div>
            <div className="lg:pt-4">
              <p className="text-xl md:text-2xl text-background/75 leading-relaxed">
                When your AI model makes a bad decision, who is personally accountable? Under SM&CR, that question has a legal answer. Most firms do not have one ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Built It */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6 uppercase">
                Why We Built It
              </p>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
                Nobody built the service to close that gap. So we did.
              </h2>
            </div>
            <div className="lg:pt-4 space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Financial services firms have spent years deploying AI tools. The governance documentation exists. The policies are written. The training happened.
              </p>
              <p>
                But when something goes wrong, the accountability gap opens immediately. Who reviewed this decision? Who signed off? Who answers to the FCA?
              </p>
              <p className="text-foreground font-semibold text-xl">
                BuildMoat is the AI-Native Compliance Managed Service for UK financial services. We combine senior compliance professionals with AI to give regulated firms named SM&CR accountability for every AI decision. Delivered as a managed service. Nothing to configure yourself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Founder */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-1">
              <img
                src={founderImage}
                alt="Emeka Ogbonnaya, Founder and CEO, BuildMoat"
                className="w-full max-w-xs mx-auto lg:mx-0 grayscale"
                data-testid="image-founder"
              />
              <div className="mt-6 max-w-xs mx-auto lg:mx-0">
                <p className="font-bold text-lg">Emeka Ogbonnaya</p>
                <p className="text-muted-foreground text-sm">Founder & CEO</p>
                <a
                  href="https://www.linkedin.com/in/emeka-ogbonnaya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-foreground font-medium group mt-4 text-sm"
                >
                  Connect on LinkedIn
                  <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-2">
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6 uppercase">
                The Founder
              </p>
              <h2 className="text-3xl md:text-4xl font-bold leading-[1.1] tracking-tight mb-8">
                Built from the inside out.
              </h2>
              <div className="space-y-5 text-base text-muted-foreground leading-relaxed">
                <p>
                  I spent more than 15 years working on product, operations, and strategy inside the most regulated financial services firms in the world. The Bank of England, Mastercard, HSBC, BMO Capital Markets, and Accenture. I saw the same failure pattern repeated across every AI implementation I touched.
                </p>
                <p>
                  Firms bought the technology. Ran the training. Announced the transformation programme. And twelve months later, nobody could answer the one question that mattered most under SM&CR. Who owns this?
                </p>
                <p>
                  That gap became BuildMoat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20 items-start">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6 uppercase">
                How It Works
              </p>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
                Three layers. One managed service.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-foreground/10">
            {howItWorks.map((item) => (
              <div key={item.number} className="bg-background p-10 space-y-4">
                <p className="text-4xl font-bold text-muted-foreground/40">{item.number}</p>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Track Record */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6 uppercase">
              Our Track Record
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              We show receipts, not promises.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-background/10">
            <div className="bg-foreground p-10 space-y-4">
              <p className="text-4xl md:text-5xl font-bold">15 <span className="text-background/50">years</span></p>
              <p className="text-sm font-medium tracking-[0.2em] text-background/50 uppercase">Inside the Institutions</p>
              <p className="text-background/70 leading-relaxed text-sm">
                The Bank of England, Mastercard, HSBC. The methodology was built where the cost of failure is real.
              </p>
            </div>
            <div className="bg-foreground p-10 space-y-4">
              <p className="text-4xl md:text-5xl font-bold">90 <span className="text-background/50">days</span></p>
              <p className="text-sm font-medium tracking-[0.2em] text-background/50 uppercase">Pilot Exit, No Penalty</p>
              <p className="text-background/70 leading-relaxed text-sm">
                Pilot exit option. No penalty. No lock-in. Results or we part ways cleanly.
              </p>
            </div>
            <div className="bg-foreground p-10 space-y-4">
              <p className="text-4xl md:text-5xl font-bold">£0</p>
              <p className="text-sm font-medium tracking-[0.2em] text-background/50 uppercase">No Upfront Licence Fee</p>
              <p className="text-background/70 leading-relaxed text-sm">
                You pay for outcomes, not software.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6 uppercase">
              Our Values
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              Build. Measure. Prove.
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-px bg-foreground/10">
            {values.map((value) => (
              <div key={value.title} className="bg-background p-10 space-y-4">
                <h3 className="text-2xl font-bold uppercase tracking-tight">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-8 uppercase">
            If This Resonates
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8">
            Book a 30-minute Accountability Review.
          </h2>
          <p className="text-xl text-background/70 leading-relaxed mb-12 max-w-2xl">
            We will map your current AI decisions against your SM&CR obligations and show you exactly where your exposure sits.
          </p>
          <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-background text-foreground font-medium px-10 group"
              data-testid="button-about-book"
            >
              Book Accountability Review
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
