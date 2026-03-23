import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, ChevronDown, CheckCircle2, Shield, Clock, FileCheck, Users, Zap, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import DisclaimerModal from "@/components/DisclaimerModal";
import heroImage from "@assets/Co-Pilot_Hero_Large_1773246720640.jpeg";

const CALENDLY = "https://calendly.com/emekaogb/ai-compliance-co-pilot";

const deliverables = [
  {
    icon: Zap,
    title: "Real-time regulatory visibility",
    description: "AI continuously tracks FCA, PRA, and EU updates as they happen. Nothing slips through."
  },
  {
    icon: Clock,
    title: "Faster audit preparation",
    description: "Compress audit prep from weeks to days with pre-built evidence packs and structured audit trails."
  },
  {
    icon: Shield,
    title: "Defensible governance",
    description: "Attribution Certificates, Oversight Packs, and human sign-off with built-in SM&CR accountability at every step."
  },
  {
    icon: FileCheck,
    title: "No upfront licence fees",
    description: "Pay for outcomes, not software you have to run yourself. We operate the whole workflow."
  },
  {
    icon: Users,
    title: "Human champions included",
    description: "Your named review team validates every alert, ensuring nothing is actioned without qualified oversight."
  },
  {
    icon: CheckCircle2,
    title: "MOAT Framework governance",
    description: "Powered by our proven framework, embedding AI with governance, habits, and community so it actually gets used."
  }
];

const howItWorks = [
  {
    number: "01",
    title: "AI continuously tracks regulatory changes",
    description: "FCA, PRA, EU updates surfaced in real time, before they become risks."
  },
  {
    number: "02",
    title: "Human champions review and validate",
    description: "Named professionals ensure context, judgement, and SM&CR accountability."
  },
  {
    number: "03",
    title: "Structured outputs delivered to your team",
    description: "Alerts, evidence packs, clear audit trails, ready for board reporting and reviews."
  }
];

export default function AIComplianceCopilot() {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [disclaimerAcknowledged, setDisclaimerAcknowledged] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const { toast } = useToast();

  const waitlistMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/compliance-waitlist", form),
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: () => {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email) return;
    waitlistMutation.mutate();
  };

  useEffect(() => {
    document.title = "AI-Native Compliance Managed Service | BuildMoat";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "AI-Native Compliance Managed Service by BuildMoat. Real-time FCA/PRA monitoring, audit-ready packs, and full governance for regulated SMBs, without hiring more heads."
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Disclaimer Modal */}
      {disclaimerOpen && <DisclaimerModal onClose={() => setDisclaimerOpen(false)} />}

      {/* Waitlist Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative bg-background w-full max-w-md p-8 z-10">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              data-testid="button-modal-close"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-foreground" />
                <h3 className="text-2xl font-bold mb-3">You're on the list</h3>
                <p className="text-muted-foreground">
                  We'll be in touch when your spot is confirmed. Good luck.
                </p>
              </div>
            ) : (
              <>
                <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground mb-4 uppercase">
                  Limited Availability
                </p>
                <h2 className="text-2xl font-bold leading-tight mb-2">
                  Join the Waitlist – Win 1 of 5 FREE Compliance Co-Pilot Account
                </h2>
                <p className="text-sm text-muted-foreground mb-8">
                  Enter your details below and we'll be in touch when a spot opens.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">First Name</label>
                      <Input
                        placeholder="Jane"
                        value={form.firstName}
                        onChange={(e) => setForm(f => ({ ...f, firstName: e.target.value }))}
                        required
                        data-testid="input-first-name"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Last Name</label>
                      <Input
                        placeholder="Smith"
                        value={form.lastName}
                        onChange={(e) => setForm(f => ({ ...f, lastName: e.target.value }))}
                        required
                        data-testid="input-last-name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Work Email</label>
                    <Input
                      type="email"
                      placeholder="jane@firm.co.uk"
                      value={form.email}
                      onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                      required
                      data-testid="input-email"
                    />
                  </div>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={disclaimerAcknowledged}
                      onChange={(e) => setDisclaimerAcknowledged(e.target.checked)}
                      className="mt-0.5 flex-shrink-0 accent-foreground"
                      data-testid="checkbox-disclaimer"
                    />
                    <span className="text-sm text-muted-foreground leading-snug">
                      I have read and understand the{" "}
                      <button
                        type="button"
                        onClick={() => setDisclaimerOpen(true)}
                        className="underline underline-offset-2 text-foreground hover:text-foreground/70 transition-colors"
                        data-testid="button-form-disclaimer"
                      >
                        disclaimer
                      </button>
                    </span>
                  </label>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={waitlistMutation.isPending || !disclaimerAcknowledged}
                    data-testid="button-waitlist-submit"
                  >
                    {waitlistMutation.isPending ? "Submitting..." : "Join the Waitlist"}
                    {!waitlistMutation.isPending && <ArrowRight className="ml-2 w-4 h-4" />}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    No spam. We'll only contact you about your waitlist spot.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/65"></div>
        </div>

        <div className="relative z-10 flex-1 flex items-center w-full px-8 md:px-16 lg:px-20 py-32">
          <div className="max-w-5xl mx-auto text-center w-full">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 text-white/60 text-xs font-medium tracking-[0.2em] uppercase mb-10">
              Early Access Open – Limited Spots
            </div>
            <h1
              className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight text-white mb-8"
              data-testid="text-hero-headline"
            >
              Regulatory Compliance
              <br />
              <span className="text-white/60">Without the Overload</span>
            </h1>
            <p
              className="text-xl md:text-2xl text-white/75 leading-relaxed mb-4 max-w-3xl mx-auto"
              data-testid="text-hero-description"
            >
              Real-time FCA/PRA monitoring, audit-ready packs, and full SM&CR governance, delivered as a managed service.
            </p>
            <p className="text-base text-white/60 mb-3 max-w-2xl mx-auto">
              100% regulatory coverage + audit-ready packs.
            </p>
            <p className="text-base text-white/50 mb-12 max-w-2xl mx-auto">
              Your team owns judgement. We own execution.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-white text-black font-medium px-8 group"
                  data-testid="button-hero-book"
                >
                  Book a 30-min Discovery Call
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="font-medium px-8 border-white/30 text-white bg-white/5 backdrop-blur-sm"
                onClick={() => { setModalOpen(true); setSubmitted(false); }}
                data-testid="button-hero-waitlist"
              >
                Join The Waitlist
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-px bg-white/10 max-w-2xl mx-auto">
              <div className="bg-black/40 backdrop-blur-sm px-6 py-5 text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">FCA</p>
                <p className="text-xs text-white/50 mt-1 tracking-wide">PRA + EU Covered</p>
              </div>
              <div className="bg-black/40 backdrop-blur-sm px-6 py-5 text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">90</p>
                <p className="text-xs text-white/50 mt-1 tracking-wide">Day Pilot Exit Option</p>
              </div>
              <div className="bg-black/40 backdrop-blur-sm px-6 py-5 text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">0</p>
                <p className="text-xs text-white/50 mt-1 tracking-wide">Upfront Licence Fees</p>
              </div>
            </div>

            <p className="text-sm text-white mt-6 max-w-2xl mx-auto text-center leading-relaxed">
              BuildMoat provides informational tools only. Not legal, regulatory or compliance advice.{" "}
              <button
                onClick={() => setDisclaimerOpen(true)}
                className="underline underline-offset-2 hover:text-white/80 transition-colors"
                data-testid="button-hero-disclaimer"
              >
                See full disclaimer.
              </button>
            </p>
          </div>
        </div>

        <div className="relative z-10 flex justify-center pb-8">
          <ChevronDown className="w-5 h-5 text-white/30 animate-bounce" />
        </div>
      </section>

      {/* The Problem */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
                THE PROBLEM
              </p>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
                Rising scrutiny. Stretched teams. No room to react late.
              </h2>
            </div>
            <div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                SMB regulated firms face rising FCA/PRA scrutiny with stretched teams. Manual monitoring eats time, risks missed updates, and leaves Heads of Compliance exposed under SM&CR.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Reacting late is no longer sustainable. Hiring isn't always the answer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              THE SOLUTION
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-6">
              A managed hybrid service. Not software you run yourself.
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl">
              BuildMoat operates the entire workflow. Powered by the MOAT Framework.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-foreground/10">
            {howItWorks.map((step) => (
              <div key={step.number} className="bg-background p-10">
                <p className="text-5xl font-bold text-foreground/10 mb-6">{step.number}</p>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              WHAT YOU GET
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              Everything your compliance team needs. None of the overhead.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deliverables.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="bg-muted/30 p-8">
                  <div className="bg-foreground text-background p-3 inline-flex mb-6">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Early Access Programme */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium tracking-[0.2em] text-background/40 mb-6 uppercase">
            Early Access Programme
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
            For mid-sized regulated firms ready to test AI in compliance with proper controls.
          </h2>
          <div className="inline-flex items-center gap-3 bg-background/10 border border-background/20 px-6 py-4 mb-10">
            <CheckCircle2 className="w-5 h-5 text-background/60 flex-shrink-0" />
            <p className="text-background/80 text-lg">
              90-day pilot: measurable results or exit.
            </p>
          </div>
          <p className="text-xl text-background/60 leading-relaxed mb-12 max-w-2xl mx-auto">
            Discuss your regulatory pain and see if it's a fit. No obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-background text-foreground font-medium px-10 group"
                data-testid="button-early-access-book"
              >
                Book a Discovery Call
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="font-medium px-10 border-background/30 text-background bg-background/5 backdrop-blur-sm"
              onClick={() => { setModalOpen(true); setSubmitted(false); setDisclaimerAcknowledged(false); }}
              data-testid="button-cta-waitlist"
            >
              Join The Waitlist
            </Button>
          </div>
          <p className="text-sm text-background mt-8 max-w-xl mx-auto leading-relaxed">
            By booking a call you acknowledge our services are informational only and not regulatory advice.{" "}
            <button
              onClick={() => setDisclaimerOpen(true)}
              className="underline underline-offset-2 hover:text-background/80 transition-colors"
              data-testid="button-cta-disclaimer"
            >
              Full disclaimer below.
            </button>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
