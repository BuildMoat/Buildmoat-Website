import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Link } from "wouter";

const NAVY = "#081B2F";
const GREY = "#6B7280";
const STEEL = "#C4CCD8";
const CONCRETE = "#F3F4F7";

const CATEGORIES = [
  {
    num: "01. Identity & access",
    title: "Who and what acted",
    desc: "AI identity and permission signals, so every action in the Evidence Vault is tied to a named human or a scoped agent identity.",
    tags: ["Okta", "Auth0", "SailPoint", "Azure AD"],
  },
  {
    num: "02. Regulatory intelligence",
    title: "Obligations, mapped",
    desc: "BuildMoat doesn't scrape regulatory change itself. It sits on top of an existing feed provider and turns obligations into tracked, owned decisions.",
    tags: ["Compliance.ai", "Corlytics", "Ascent", "4CRisk", "Regnology"],
  },
  {
    num: "03. Workflow & case management",
    title: "Approvals and escalations",
    desc: "Sign-offs, exception handling and the Emergent Event Protocol read and write into the case tools your teams already use daily.",
    tags: ["ServiceNow", "Jira", "Custom case tools"],
  },
  {
    num: "04. Document & evidence",
    title: "Signed artefacts",
    desc: "Behavioural envelopes, sign-off certificates and quarterly oversight packs reference and store alongside the repositories you already govern.",
    tags: ["SharePoint", "Google Drive", "Confluence"],
  },
  {
    num: "05. Agent & model frameworks",
    title: "Activity telemetry",
    desc: "The Agent Telemetry Monitor ingests activity events from wherever your models and agents actually run, model- and vendor-neutral by design.",
    tags: ["LangChain", "Custom orchestration", "Vendor APIs"],
  },
  {
    num: "06. Agentic tooling & MCP",
    title: "Where the agent takes action",
    desc: "When an agent acts through a tool call or an MCP-connected server, that's the point telemetry is captured, not reconstructed afterward from logs.",
    tags: ["MCP", "Function calling", "Custom tool connectors"],
  },
  {
    num: "07. Core business systems",
    title: "Where the regulated outcome happens",
    desc: "For AI acting inside the actual process, not just the AI layer around it, telemetry connects into the systems of record themselves.",
    tags: ["Core banking platforms", "Portfolio & wealth systems", "Policy admin & claims"],
  },
];

const PATTERNS = [
  {
    tag: "Default",
    title: "Async webhook",
    desc: "Most activity: decisions, approvals, exceptions, arrives as structured events with no added latency to model or workflow processing.",
  },
  {
    tag: "Irreversible actions",
    title: "Synchronous gate",
    desc: "For actions that can't be undone, the Pre-Commit Gate holds the decision for a check, sub-200ms, before it proceeds.",
  },
  {
    tag: "Legacy systems",
    title: "Batch upload",
    desc: "Where a live connector isn't practical yet, structured batch upload keeps the Evidence Vault current without waiting on a build.",
  },
];

const ONBOARDING = [
  { week: "Wks 1–2", title: "Discovery", desc: "Map the client's actual regulatory perimeter, workflows, team structure, existing tooling and any deployment boundary requirements." },
  { week: "Wks 3–5", title: "Configuration", desc: "Build and configure connectors to the client's specific systems and regulatory feed of record." },
  { week: "Wk 6",    title: "Shadow mode", desc: "Live data flows through before any threshold goes live, so nothing is enforced on unproven signal." },
  { week: "Wk 7+",   title: "Go-live", desc: "Full service cadence, with quarterly governance packs and ongoing review." },
];

function Tag({ label }: { label: string }) {
  return (
    <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-sm border"
      style={{ color: NAVY, background: CONCRETE, borderColor: STEEL }}>
      {label}
    </span>
  );
}

function RingDiagram() {
  return (
    <div className="relative w-full max-w-[320px] mx-auto" style={{ aspectRatio: "1/1" }}>
      {/* Rings */}
      <div className="absolute rounded-full border inset-0" style={{ borderColor: STEEL }} />
      <div className="absolute rounded-full border" style={{ borderColor: STEEL, top: "13%", left: "13%", right: "13%", bottom: "13%" }} />
      <div className="absolute rounded-full border" style={{ borderColor: NAVY, borderWidth: "1.5px", top: "26%", left: "26%", right: "26%", bottom: "26%" }} />
      {/* Core */}
      <div className="absolute rounded-full flex items-center justify-center text-center"
        style={{ background: NAVY, color: "white", top: "35%", left: "35%", right: "35%", bottom: "35%", fontSize: "10px", fontWeight: 600, lineHeight: 1.3, padding: "6px" }}>
        Evidence &amp; accountability layer
      </div>
      {/* Labels */}
      {[
        { label: "Identity",  className: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
        { label: "Workflow",  className: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2" },
        { label: "GRC",       className: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
        { label: "Documents", className: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" },
      ].map(({ label, className }) => (
        <span key={label}
          className={`absolute text-xs font-semibold px-2 py-0.5 whitespace-nowrap ${className}`}
          style={{ color: GREY, background: "white" }}>
          {label}
        </span>
      ))}
    </div>
  );
}

export default function Integrations() {
  return (
    <div className="min-h-screen bg-white" style={{ color: NAVY }}>
      <SEO
        title="Integrations | BuildMoat"
        description="BuildMoat connects to your existing identity providers, GRC stack, workflow tools, document repositories, and agent frameworks. Configured per client during onboarding."
        canonical="/integrations"
      />
      <Navigation />

      {/* Hero */}
      <div className="max-w-[1100px] mx-auto px-8 pt-24 pb-16 grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-16 items-center">
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            <span className="inline-block w-4 h-px" style={{ background: GREY }} />
            <span className="text-xs font-semibold tracking-[0.06em] uppercase" style={{ color: GREY }}>Integrations</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.12] mb-6" style={{ letterSpacing: "-0.02em" }}>
            Sits alongside the systems you already run
          </h1>
          <p className="text-lg leading-relaxed max-w-[46ch]" style={{ color: GREY }}>
            BuildMoat doesn't replace your identity provider, your GRC stack, your workflow tools or your document repositories. Delivered as a managed service, our team configures the platform to read from your systems, write structured evidence back to them, and give named individuals a defensible regulatory record across all of it.
          </p>
        </div>
        <RingDiagram />
      </div>

      {/* Status strip */}
      <div className="border-t border-b px-8 py-5" style={{ background: CONCRETE, borderColor: STEEL }}>
        <div className="max-w-[1100px] mx-auto flex items-start gap-3.5 text-sm" style={{ color: NAVY }}>
          <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: NAVY }} />
          <p>
            <strong className="font-semibold">Where we are today:</strong>{" "}
            <span style={{ color: GREY }}>connectors are configured per client during onboarding by our integration team, not shipped as a self-serve app marketplace. If a system below isn't listed, tell us on the call and we'll scope it.</span>
          </p>
        </div>
      </div>

      {/* Integration categories */}
      <section className="py-20 px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="mb-12 max-w-[640px]">
            <h2 className="text-3xl font-semibold tracking-tight mb-3.5" style={{ letterSpacing: "-0.02em" }}>
              What BuildMoat is built to integrate with
            </h2>
            <p className="text-base" style={{ color: GREY }}>
              Seven categories of system feed the Accountability Record and Evidence Vault. Each is configured to a client's actual estate during the onboarding engagement, not assumed off the shelf.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border" style={{ borderColor: STEEL, gap: "1px", background: STEEL }}>
            {CATEGORIES.map((cat) => (
              <div key={cat.num} className="bg-white p-8">
                <p className="text-xs font-semibold tracking-[0.04em] mb-4" style={{ color: GREY }}>{cat.num}</p>
                <h3 className="text-lg font-semibold mb-2.5">{cat.title}</h3>
                <p className="text-sm mb-4" style={{ color: GREY }}>{cat.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.tags.map((t) => <Tag key={t} label={t} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bank-grade isolation */}
      <section className="pt-0 pb-20 px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="mb-6 max-w-[640px]">
            <h2 className="text-2xl font-semibold tracking-tight mb-3" style={{ letterSpacing: "-0.02em" }}>
              Bank-grade data isolation
            </h2>
            <p className="text-base" style={{ color: GREY }}>
              BuildMoat operates a strict zero data co-mingling model. Every client's Evidence Vault runs in its own dedicated, isolated environment, never shared infrastructure. For clients with strict cloud perimeter requirements, we scope a deployment inside your own boundary as part of onboarding.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Zero data co-mingling", "Dedicated per-client environment", "UK data residency", "Sealed, tamper-evident audit trail"].map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Integration patterns — dark */}
      <section className="dark-grid-surface py-20 px-8" style={{ backgroundColor: NAVY, color: "white" }}>
        <div className="max-w-[1100px] mx-auto">
          <div className="mb-12 max-w-[640px]">
            <h2 className="text-3xl font-semibold tracking-tight mb-3.5 text-white" style={{ letterSpacing: "-0.02em" }}>
              Three ways evidence gets in
            </h2>
            <p className="text-base" style={{ color: STEEL }}>
              Not every integration should behave the same way. BuildMoat picks the pattern that matches the risk of the action, not a single one-size-fits-all connector.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PATTERNS.map((p) => (
              <div key={p.title} className="border-t pt-5" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
                <span className="block text-xs font-semibold tracking-[0.04em] uppercase mb-3" style={{ color: STEEL }}>{p.tag}</span>
                <h3 className="text-lg font-semibold mb-2.5 text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: STEEL }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="mb-12 max-w-[640px]">
            <h2 className="text-3xl font-semibold tracking-tight mb-3.5" style={{ letterSpacing: "-0.02em" }}>
              How integration actually happens
            </h2>
            <p className="text-base" style={{ color: GREY }}>
              Every connector is scoped and built during the eight-week onboarding engagement, against your real environment, not a generic template.
            </p>
          </div>
          <div>
            {ONBOARDING.map((step, i) => (
              <div key={step.title}
                className={`grid gap-6 py-6 ${i === ONBOARDING.length - 1 ? "border-t border-b" : "border-t"}`}
                style={{ gridTemplateColumns: "64px 1fr", borderColor: STEEL }}>
                <span className="text-sm font-semibold" style={{ color: GREY }}>{step.week}</span>
                <div>
                  <h4 className="text-base font-semibold mb-1">{step.title}</h4>
                  <p className="text-sm" style={{ color: GREY }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8" style={{ background: CONCRETE }}>
        <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-10 flex-wrap">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight mb-2" style={{ letterSpacing: "-0.02em" }}>
              Running something we haven't listed?
            </h2>
            <p className="text-base max-w-[44ch]" style={{ color: GREY }}>
              Tell us what's in your stack and our team will scope the connector as part of onboarding, not promise it in advance.
            </p>
          </div>
          <Link href="/contact">
            <span className="inline-block font-semibold text-sm px-7 py-3.5 rounded cursor-pointer transition-opacity hover:opacity-90"
              style={{ background: NAVY, color: "white" }}>
              Talk to us
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
