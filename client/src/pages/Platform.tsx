import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Shield, Clock, Lock, Zap, Users, FileCheck } from "lucide-react";
import { useState } from "react";
import heroImage from "@assets/pexels-tima-miroshnichenko-6914042_1768697629858.jpg";

const metrics = [
  { value: "80%", label: "Faster regulatory implementation" },
  { value: "100%", label: "Evidence completeness in pilots" },
  { value: "99.99%", label: "Platform uptime SLA" },
  { value: "Weeks → Hours", label: "Audit pack assembly time" },
];

const capabilities = [
  {
    icon: FileCheck,
    title: "Immutable evidence trails",
    body: "Every decision, sign-off, and escalation is captured in a tamper-proof audit trail. When the FCA asks, your answer is already prepared.",
  },
  {
    icon: Users,
    title: "Seamless workflow integration",
    body: "Connects with Outlook, Teams, and SharePoint. Evidence is captured where work already happens — no new tools for your team to adopt.",
  },
  {
    icon: Shield,
    title: "Human-in-loop by design",
    body: "Every agent output has a named human approval gate. AI does the work. Senior Managers exercise judgment. The platform records both.",
  },
];

const featureTable = [
  { capability: "Evidence Automation", outcome: "Audit-ready packs in minutes, not weeks" },
  { capability: "Workflow Routing", outcome: "SMF16/17 sign-offs with automatic escalations" },
  { capability: "Real-Time Tracking", outcome: "Deadline visibility across all compliance functions" },
];

const trustSignals = [
  { icon: Shield, label: "SOC 2 Type II" },
  { icon: Lock, label: "GDPR Compliant" },
  { icon: CheckCircle, label: "FCA Aligned" },
  { icon: Clock, label: "99.99% Uptime SLA" },
  { icon: Users, label: "Tier 2-3 FS Firms" },
];

const painPoints = [
  "SM&CR accountability gaps",
  "Regulatory change management",
  "SAR / AML evidence",
  "Consumer Duty reporting",
  "FCA audit preparation",
  "AI governance & oversight",
];

const firmSizes = [
  "Under 50 employees",
  "50-250 employees",
  "250-1,000 employees",
  "1,000+ employees",
];

export default function Platform() {
  const [formData, setFormData] = useState({ name: "", email: "", firm: "", size: "", pain: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/platform-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Submission failed");
      }
      window.open("https://calendly.com/emekaogb/ai-compliance-co-pilot", "_blank");
      setSubmitted(true);
    } catch (err: any) {
      setSubmitError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Platform — AI Accountability Infrastructure"
        description="BuildMoat's accountability infrastructure platform for regulated AI decisions. AI Activity Register, named ownership mapping, governance evidence trails, and oversight workflows for FCA-regulated firms."
        canonical="/platform"
      />
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[580px] flex items-center justify-center text-center overflow-hidden">
        <img src={heroImage} alt="Platform" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/80" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 pt-32 pb-20">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/55 mb-5">
            Regulatory Operating Layer
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
            Compress regulatory change from weeks to days.
          </h1>
          <p className="text-xl text-white/75 leading-relaxed mb-3 max-w-2xl mx-auto">
            Instant FCA audit defense. Structured evidence. Real accountability — at every level of your firm.
          </p>
          <p className="text-sm text-white/50 mb-10">Used by Tier 2-3 UK financial services firms.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#assessment">
              <Button size="lg" className="rounded-full px-8 bg-white text-foreground hover:bg-white/90">
                Request Live Demo <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
            <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="rounded-full px-8 border-white/30 text-white bg-white/10 backdrop-blur-sm">
                Book a Meeting
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="bg-foreground py-6 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustSignals.map((ts) => (
              <div key={ts.label} className="flex items-center gap-2 text-white/60">
                <ts.icon className="w-4 h-4 text-white/40" />
                <span className="text-sm font-medium">{ts.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((m) => (
              <div key={m.value} className="text-center">
                <p className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{m.value}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{m.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 border-t border-border pt-10 max-w-2xl mx-auto text-center">
            <p className="text-base italic text-muted-foreground leading-relaxed mb-2">
              "BuildMoat transformed our SAR workflow. What used to take two weeks now takes a day."
            </p>
            <p className="text-sm font-medium">Head of Compliance, Regional Bank</p>
          </div>
        </div>
      </section>

      {/* Core capabilities */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-3">Core capabilities</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">Enterprise-grade. Compliance-ready.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div key={cap.title} className="border border-border rounded-md p-7">
                <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center mb-5">
                  <cap.icon className="w-5 h-5 text-foreground" />
                </div>
                <h3 className="text-base font-semibold mb-3">{cap.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{cap.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature table */}
      <section className="py-20 px-6 bg-foreground">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/50 mb-3">What it does</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-12">Capability. Enterprise outcome.</h2>
          <div className="border border-white/10 rounded-md overflow-hidden">
            <div className="grid grid-cols-2 bg-white/5 px-6 py-3 border-b border-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/40">Capability</p>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/40">Enterprise Outcome</p>
            </div>
            {featureTable.map((row, i) => (
              <div key={row.capability} className={`grid grid-cols-2 px-6 py-5 gap-6 ${i < featureTable.length - 1 ? "border-b border-white/10" : ""}`}>
                <p className="text-sm font-semibold text-white">{row.capability}</p>
                <p className="text-sm text-white/65 leading-relaxed">{row.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment form */}
      <section id="assessment" className="py-20 px-6">
        <div className="max-w-xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-3 text-center">Get started</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 text-center">Schedule your SM&CR assessment</h2>
          <p className="text-base text-muted-foreground text-center mb-10 leading-relaxed">
            We'll assess your current obligations, identify gaps, and show you exactly where the platform fits.
          </p>

          {submitted ? (
            <div className="border border-border rounded-md p-10 text-center">
              <CheckCircle className="w-10 h-10 mx-auto mb-4 text-green-600" />
              <p className="text-base font-semibold mb-2">You're all set</p>
              <p className="text-sm text-muted-foreground">Opening your booking link now. If it didn't open, <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer" className="underline">click here</a>.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="border border-border rounded-md p-8 space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="name">Your name</label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Jane Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  data-testid="input-assessment-name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="email">Your email</label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="jane@acmecapital.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  data-testid="input-assessment-email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="firm">Firm name</label>
                <input
                  id="firm"
                  type="text"
                  required
                  placeholder="Acme Capital Ltd"
                  value={formData.firm}
                  onChange={(e) => setFormData({ ...formData, firm: e.target.value })}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  data-testid="input-assessment-firm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="size">Firm size</label>
                <select
                  id="size"
                  required
                  value={formData.size}
                  onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  data-testid="select-assessment-size"
                >
                  <option value="">Select firm size</option>
                  {firmSizes.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" htmlFor="pain">Primary pain point</label>
                <select
                  id="pain"
                  required
                  value={formData.pain}
                  onChange={(e) => setFormData({ ...formData, pain: e.target.value })}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  data-testid="select-assessment-pain"
                >
                  <option value="">Select your biggest challenge</option>
                  {painPoints.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              {submitError && (
                <p className="text-sm text-red-600 text-center" data-testid="text-assessment-error">{submitError}</p>
              )}
              <Button type="submit" className="w-full rounded-full" size="lg" disabled={submitting} data-testid="button-assessment-submit">
                {submitting ? "Sending…" : <><span>Schedule SM&CR Assessment</span><ArrowRight className="ml-2 w-4 h-4" /></>}
              </Button>
              <p className="text-xs text-muted-foreground text-center">No pitch. Just a clear assessment of where you stand.</p>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
