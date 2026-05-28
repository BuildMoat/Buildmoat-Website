import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-44 pb-28 px-6 lg:px-12" style={{ backgroundColor: "#f8f7f4" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-foreground/40 mb-10 font-medium">
            Emeka Ogbonnaya
          </p>
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] text-foreground mb-0">
            Senior Managers are personally accountable for AI decisions.
          </h1>
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold italic leading-[1.08] text-foreground mt-1 mb-10">
            Most can't prove it.
          </h1>
          <p className="text-base md:text-lg text-foreground/60 max-w-lg leading-relaxed mb-12">
            I help Senior Managers in UK financial services prove they were in control.
            Every AI workflow mapped to their Statement of Responsibilities.
            Every oversight decision timestamped and evidenceable.
            Before the regulator asks.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/assessment" data-testid="button-take-assessment">
              <Button variant="default" size="default" className="gap-2">
                Take the assessment <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer" data-testid="button-book-mapping">
              <Button variant="outline" size="default">
                Book a mapping review
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* The accountability reality */}
      <section className="py-24 px-6 lg:px-12 border-t border-foreground/10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            <div>
              <p className="font-playfair text-5xl font-bold mb-4">SM&CR</p>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Senior Managers Regime makes you personally liable for failures in your area — including AI decisions made by your team.
              </p>
            </div>
            <div>
              <p className="font-playfair text-5xl font-bold mb-4">FCA</p>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Regulators are actively scrutinising how firms govern AI. Enforcement begins when you cannot evidence oversight.
              </p>
            </div>
            <div>
              <p className="font-playfair text-5xl font-bold mb-4">Your name</p>
              <p className="text-foreground/60 text-sm leading-relaxed">
                On the record. On the register. If AI causes harm in your function, the question is: what did you do to prevent it?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What I do */}
      <section className="py-24 px-6 lg:px-12 bg-foreground text-background">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-background/40 mb-12 font-medium">What I do</p>
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            <div>
              <p className="font-playfair text-2xl font-bold mb-4 leading-snug">AI Accountability Mapping</p>
              <p className="text-background/60 text-sm leading-relaxed">
                Every AI tool used in your function mapped to your Statement of Responsibilities. Clear lines of ownership. No gaps, no ambiguity.
              </p>
            </div>
            <div>
              <p className="font-playfair text-2xl font-bold mb-4 leading-snug">Oversight Evidence</p>
              <p className="text-background/60 text-sm leading-relaxed">
                Timestamped, structured records of your AI governance decisions. Built for regulatory review and Board reporting from day one.
              </p>
            </div>
            <div>
              <p className="font-playfair text-2xl font-bold mb-4 leading-snug">Regulatory Readiness</p>
              <p className="text-background/60 text-sm leading-relaxed">
                Documentation structured to satisfy FCA and PRA expectations — so that when the question comes, the answer already exists.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who this is for */}
      <section className="py-24 px-6 lg:px-12 border-t border-foreground/10">
        <div className="max-w-5xl mx-auto">
          <div className="md:flex md:items-start md:gap-24">
            <div className="md:w-1/3 mb-10 md:mb-0">
              <p className="text-xs tracking-[0.25em] uppercase text-foreground/40 mb-4 font-medium">Who this is for</p>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold leading-snug">
                Senior Managers in UK financial services.
              </h2>
            </div>
            <div className="md:w-2/3 grid grid-cols-2 gap-x-12 gap-y-6">
              {[
                { role: "SMF16 — Compliance Oversight", detail: "Responsible for the firm's compliance function." },
                { role: "SMF17 — Money Laundering Reporting", detail: "Named on the register as MLRO." },
                { role: "Chief Risk Officers", detail: "AI risk sits within your three lines model." },
                { role: "Heads of Compliance", detail: "First point of contact when the FCA questions your AI." },
              ].map((item) => (
                <div key={item.role} data-testid={`role-${item.role}`}>
                  <p className="font-medium text-sm mb-1">{item.role}</p>
                  <p className="text-foreground/50 text-sm">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-12 border-t border-foreground/10" style={{ backgroundColor: "#f8f7f4" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-foreground/40 mb-6 font-medium">Get started</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold leading-snug mb-6 max-w-2xl">
            Ready to prove you were in control?
          </h2>
          <p className="text-foreground/60 text-base mb-10 max-w-md leading-relaxed">
            A 45-minute mapping review to assess your current AI accountability position and identify the evidence gaps.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer" data-testid="button-cta-book">
              <Button variant="default" size="default" className="gap-2">
                Book a mapping review <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <Link href="/contact" data-testid="button-cta-contact">
              <Button variant="outline" size="default">
                Get in touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
