import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from '@assets/pexels-divinetechygirl-1181264_1768697629858.jpg';
import founderImage from '@assets/Emeka.profile_1764187932394.png';

const moatFramework = [
  {
    letter: "M",
    title: "Mindset",
    description: "Overcome anxiety and resistance to AI through peer-led social proof, structured recognition, and psychological safety. People don't resist change. They resist uncertainty."
  },
  {
    letter: "O",
    title: "Operations",
    description: "Reorganise the way teams work to integrate AI tools into daily workflows and meeting rhythms. Adoption is an operations problem, not a training problem."
  },
  {
    letter: "A",
    title: "Adoption",
    description: "Build networks of peer champions who demonstrate habits and coach others at scale. Behaviour change spreads laterally, not top-down."
  },
  {
    letter: "T",
    title: "Transformation",
    description: "Translate the compounding value of AI adoption into strategic defensibility. Build the moat AI cannot cross: a workforce that actually uses it."
  }
];

const values = [
  {
    title: "Rigour",
    description: "Behaviour change has to be designed, not announced. We build repeatable systems because willpower is not a strategy and good intentions do not survive a busy quarter."
  },
  {
    title: "Evidence",
    description: "We are practitioners, not advocates. We do not count licences issued or training sessions attended. We count daily active usage, time saved, and habits that hold six months after we leave."
  },
  {
    title: "Continuity",
    description: "Most adoption gains disappear when the consultant leaves. We design for that from day one. Champion networks, embedded habits, peer systems that compound without us. The measure of our work is what holds six months after we are gone."
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-20 md:pb-28">
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-[0.2em] text-white/50 mb-8 uppercase">
              About BuildMoat
            </p>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-8"
              data-testid="text-about-headline"
            >
              We started from a hard question:
              <br />
              <span className="text-white/60">why does AI adoption keep failing?</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/75 leading-relaxed max-w-3xl">
              Not a technology problem. Not a resources issue. The missing layer was always human. Nobody was building it.
            </p>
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
                AI adoption fails because enterprises invest in technology and skip the infrastructure that drives behaviour change.
              </h2>
            </div>
            <div className="lg:pt-4 space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Everywhere we looked: NHS, Mastercard, The Bank of England. Organisations that had spent years and millions on enterprise-wide technology still had people at the end of the week barely touching the tools.
              </p>
              <p>
                Training counts for little. Checklists do not create usage. Governance without engagement is just paper. All those tools, all the pilots, all the strategies, and nobody building the system to make sure people actually use them. Better yet, build habits that follow. That makes culture. And culture is the only part AI cannot replicate.
              </p>
              <p className="text-foreground font-semibold text-xl">
                So we built BuildMoat: the first platform dedicated to building human infrastructure for AI adoption.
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
                  I spent more than 15 years working on product, operations, and strategy inside some of the most regulated financial services firms in the world: The Bank of England, Mastercard, MUFG, and Accenture. I saw a problem that had no solution. The same failure pattern, repeated at scale, across every AI implementation I touched.
                </p>
                <p>
                  They bought the technology. They ran the training. They announced the transformation programme. And twelve months later, daily active usage was still in the low teens. Not because people were resistant. Because nobody had built the infrastructure to make the new behaviour stick.
                </p>
                <p>
                  That observation became BuildMoat. We worked with our first client and used the MOAT Framework to turn scattered AI usage into a disciplined, repeatable practice. Adoption increased from 15% to 75% in 90 days. The community we built around it grew to over 2,000 members with a 60% sustained engagement rate, without paid acquisition.
                </p>
                <p>
                  We have since taken that proof and built it into a platform. BuildMoat now works with regulated financial services firms, scaling enterprises, and teams that are tired of watching their AI investment sit idle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The MOAT Framework */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20 items-start">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6 uppercase">
                The MOAT Framework
              </p>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
                Most transformation programmes buy technology and training, and stop there.
              </h2>
            </div>
            <div className="lg:pt-4">
              <p className="text-xl text-muted-foreground leading-relaxed">
                The MOAT Framework is the system for the four layers that turn AI investment into lasting daily habits. It is not a model. It is a repeatable operating practice.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-foreground/10">
            {moatFramework.map((item) => (
              <div key={item.letter} className="bg-background p-10 space-y-4">
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl font-bold">{item.letter}</span>
                  <span className="text-sm font-medium tracking-[0.2em] text-muted-foreground uppercase">{item.title}</span>
                </div>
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
            <p className="text-background/60 text-xl mt-6 max-w-2xl leading-relaxed">
              We measure behaviour, not sentiment. Not "do people like it?" We log daily active usage. Not "did they attend?" We track whether habits changed. That means only counting things that matter.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-background/10">
            <div className="bg-foreground p-10 space-y-4">
              <p className="text-4xl md:text-5xl font-bold">15 <span className="text-background/50">to</span> 75%</p>
              <p className="text-sm font-medium tracking-[0.2em] text-background/50 uppercase">Active AI Usage, 90 Days</p>
              <p className="text-background/70 leading-relaxed text-sm">
                A regulated financial services firm increased daily active AI tool usage from 15% to 75% in 90 days, without changing the technology stack. What changed was the human layer.
              </p>
            </div>
            <div className="bg-foreground p-10 space-y-4">
              <p className="text-4xl md:text-5xl font-bold">60%</p>
              <p className="text-sm font-medium tracking-[0.2em] text-background/50 uppercase">Sustained Community Engagement</p>
              <p className="text-background/70 leading-relaxed text-sm">
                A 2,000-member community built around AI adoption, sustaining 60% active engagement without paid acquisition. Infrastructure compounds; campaigns fade.
              </p>
            </div>
            <div className="bg-foreground p-10 space-y-4">
              <p className="text-4xl md:text-5xl font-bold">15 <span className="text-background/50">yrs</span></p>
              <p className="text-sm font-medium tracking-[0.2em] text-background/50 uppercase">Inside the Institutions</p>
              <p className="text-background/70 leading-relaxed text-sm">
                The MOAT methodology was not developed in a consultancy. It was developed working inside regulated firms: The Bank of England, Mastercard, MUFG, where the cost of failed adoption is real.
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
            More With Us
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8">
            If this resonates, let's talk about your situation.
          </h2>
          <p className="text-xl text-background/70 leading-relaxed mb-12 max-w-2xl">
            Whether you want to see what we build, understand how we deliver, or just want to know if we're the right fit. Book a diagnostic call and let's find out.
          </p>
          <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-background text-foreground font-medium px-10 group"
              data-testid="button-about-book"
            >
              Book a Diagnostic Call
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
