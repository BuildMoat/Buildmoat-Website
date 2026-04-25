import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import { useState } from "react";
import heroImage from "@assets/pexels-divinetechygirl-1181264_1768697629858.jpg";

const tabs = [
  { id: "reg-change", label: "Regulatory Change" },
  { id: "sar", label: "SAR Operations" },
  { id: "smcr", label: "SM&CR Evidence" },
  { id: "kyc-aml", label: "KYC / AML" },
];

const tabContent: Record<string, {
  tagline: string;
  before: string[];
  after: string[];
  result: string;
  cta: string;
}> = {
  "reg-change": {
    tagline: "From FCA publication to closed loop — human-reviewed, fully evidenced.",
    before: [
      "Compliance team discovers update via newsletter — days after publication",
      "Manual impact assessment circulated by email",
      "Ownership unclear — nobody formally assigned",
      "Evidence of review scattered across inboxes",
    ],
    after: [
      "Platform detects FCA publication within hours",
      "Materiality scored against your firm's obligation map automatically",
      "Named Senior Manager assigned immediately",
      "Full evidence trail closed and stored before deadline",
    ],
    result: "60% reduction in regulatory change cycle time across pilots.",
    cta: "See how it works",
  },
  "sar": {
    tagline: "Faster investigations, NCA-ready drafts, tipping-off controls built in.",
    before: [
      "SAR evidence reconstructed retrospectively from emails and notes",
      "No consistent audit trail of who reviewed what",
      "Tipping-off risk managed informally",
      "Quality review a bottleneck before every submission",
    ],
    after: [
      "Evidence captured in real time as investigation progresses",
      "Immutable record of every review and decision",
      "Tipping-off controls embedded in workflow",
      "NCA-ready draft generated from accumulated data",
    ],
    result: "Structured, defensible SAR submissions. No reconstruction risk.",
    cta: "See how it works",
  },
  "smcr": {
    tagline: "Every obligation mapped. Every sign-off evidenced. Every gap flagged before it becomes a finding.",
    before: [
      "Responsibility Maps maintained in spreadsheets — last updated months ago",
      "Attestations collected by email once a year",
      "Evidence of reasonable steps scattered across shared drives",
      "FCA request triggers a scramble across teams",
    ],
    after: [
      "Obligation map connected to named Senior Managers in real time",
      "Attestation tracked continuously, not annually",
      "Evidence stored against the accountable person",
      "FCA audit response assembled in hours, not weeks",
    ],
    result: "100% evidence completeness across SM&CR obligations in pilots.",
    cta: "See how it works",
  },
  "kyc-aml": {
    tagline: "From periodic reviews and false-positive floods to perpetual, real-time risk intelligence.",
    before: [
      "Manual KYC takes up to 14 days — analysts request, authenticate, and cross-reference documents across multiple databases before sign-off",
      "Legacy rule-based systems produce a 95–99% false positive rate — hundreds of dead-end alerts overwhelm teams and crowd out genuine risk signals daily",
      "KYC reviews at fixed 1, 3, or 5-year intervals leave dangerous gaps where PEP status or sanctions designations go undetected between cycles",
      "Up to 15% of bank headcount dedicated to KYC/AML — analysts spend most time chasing data and clearing low-level alerts rather than investigating real financial crime",
    ],
    after: [
      "AI agents validate documents, confirm identity, and assess risk in seconds — reducing verification to ~1 minute with a 99% forgery detection rate",
      "AI agents cut alert volume by 94% and resolve 83% of L1/L2 alerts instantly by screening against sanctions lists, adverse media, and PEP databases",
      "Perpetual KYC monitors customer risk profiles in real time — detecting PEP designations, ownership changes, and risk triggers as they happen, not years later",
      "AI agents compile consolidated KYC files with full audit trails and draft SAR narratives in seconds — freeing analysts for strategic risk analysis and complex investigations",
    ],
    result: "94% reduction in AML alert volume. KYC cycle cut from 14 days to minutes.",
    cta: "See how it works",
  },
};

const comparisonRows = [
  {
    pain: "Reg Change Coordination",
    manual: "Email threads and spreadsheets — changes slip between teams",
    buildmoat: "Automated tasks, tracked ownership, closed evidence loop",
  },
  {
    pain: "SAR Evidence",
    manual: "Retrospective reconstruction — gaps and inconsistencies",
    buildmoat: "Instant, immutable files captured as investigation progresses",
  },
  {
    pain: "FCA Scrutiny",
    manual: "Weak proof — scattered emails and undated notes",
    buildmoat: "Defensible audit trails — structured, signed, timestamped",
  },
];

export default function Solutions() {
  const [activeTab, setActiveTab] = useState("reg-change");
  const content = tabContent[activeTab];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[500px] flex items-center justify-center text-center overflow-hidden">
        <img src={heroImage} alt="Solutions" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/80" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 pt-32 pb-20">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/55 mb-5">Solutions</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
            Real compliance problems. Solved properly.
          </h1>
          <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-xl mx-auto">
            BuildMoat tackles the specific workflows that create risk, cost, and delays for UK financial services firms.
          </p>
          <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="rounded-full px-8 bg-white text-foreground hover:bg-white/90" data-testid="button-hero-demo">
              See Demo <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
        </div>
      </section>

      {/* Tabbed use cases */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-3">Use cases</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10">Your workflow. Transformed.</h2>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-10 border-b border-border pb-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                data-testid={`tab-${tab.id}`}
                className={`px-5 py-3 text-sm font-semibold border-b-2 -mb-px transition-colors ${
                  activeTab === tab.id
                    ? "border-foreground text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Before */}
            <div className="bg-muted/40 border border-border rounded-md p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-5">Before BuildMoat</p>
              <div className="space-y-4">
                {content.before.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-red-400/60 shrink-0" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* After */}
            <div className="bg-foreground border border-foreground rounded-md p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/50 mb-5">With BuildMoat</p>
              <div className="space-y-4">
                {content.after.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-green-400/80 shrink-0" />
                    <p className="text-sm text-white/80 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-7 pt-6 border-t border-white/10">
                <p className="text-sm font-semibold text-white">{content.result}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground mb-2 italic">{content.tagline}</p>
          </div>
        </div>
      </section>

      {/* Mid CTA — Download */}
      <section className="py-16 px-6 bg-muted/40 border-y border-border">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold mb-1">Download the Evidence Playbook</h3>
            <p className="text-sm text-muted-foreground">How UK financial services firms build defensible SM&CR evidence trails.</p>
          </div>
          <a href="/resources" data-testid="button-download-playbook">
            <Button variant="outline" className="rounded-full px-6 shrink-0">
              <Download className="w-4 h-4 mr-2" /> Get the Playbook
            </Button>
          </a>
        </div>
      </section>

      {/* ROI / Comparison */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-3">Why it matters</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Spreadsheet chaos - Structured records.</h2>
          <p className="text-base text-muted-foreground mb-12 max-w-lg leading-relaxed">
            The gap between manual compliance processes and what the FCA expects is where firms get hurt. BuildMoat closes it.
          </p>

          <div className="border border-border rounded-md overflow-hidden">
            <div className="grid grid-cols-3 bg-muted/50 px-6 py-4 border-b border-border gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">Pain Point</p>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">Manual Process</p>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground">BuildMoat</p>
            </div>
            {comparisonRows.map((row, i) => (
              <div key={row.pain} className={`grid grid-cols-3 px-6 py-5 gap-4 ${i < comparisonRows.length - 1 ? "border-b border-border" : ""}`}>
                <p className="text-sm font-semibold">{row.pain}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{row.manual}</p>
                <p className="text-sm font-medium leading-relaxed">{row.buildmoat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-6 bg-foreground">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-3">Talk to a pilot user</h2>
            <p className="text-base text-white/60 leading-relaxed max-w-md">
              Hear directly from a compliance team that has run BuildMoat in a live environment. No sales rep. Just someone who's used it.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-full px-8 bg-white text-foreground hover:bg-white/90 whitespace-nowrap" data-testid="button-talk-pilot">
                Talk to a Pilot User <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
            <a href="/platform#assessment">
              <Button size="lg" variant="outline" className="rounded-full px-8 border-white/30 text-white bg-white/10 whitespace-nowrap" data-testid="button-book-review-bottom">
                Book a Review
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
