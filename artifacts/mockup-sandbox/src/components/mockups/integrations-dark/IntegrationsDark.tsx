import "./_group.css";
import type { ReactNode } from "react";
function Navigation(_props: { opaqueAtTop?: boolean; darkSurface?: boolean }) { return <nav className="fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between border-b border-white/10 bg-[#090909]/95 px-8 text-white"><strong className="text-xl">BuildMoat</strong><span>Platform　 Solutions　 About　 Contact</span></nav>; }
function Footer({ darkSurface = false }: { darkSurface?: boolean }) { return <footer className="border-t border-white/10 bg-[#090909] px-8 py-12 text-sm text-white/60"><span className={darkSurface ? "invert" : ""}>BuildMoat</span> · Control for AI that acts.</footer>; }
function SEO(_props: Record<string, unknown>) { return null; }
function Link({ href, children }: { href: string; children: ReactNode }) { return <a href={href}>{children}</a>; }


const NAVY = "#111111";
const GREY = "#B4B4B4";
const STEEL = "#3D3D3D";
const CONCRETE = "#181818";

const CATEGORIES = [
  {
    num: "01 · Identity & access",
    title: "Identity, authority and permissions",
    desc: "Associate activity with user, workload or agent identities, then link roles, approvals and access-review evidence.",
    tags: ["Microsoft Entra ID", "Okta", "SailPoint", "CyberArk"],
  },
  {
    num: "02 · Policy, risk & regulation",
    title: "Obligations mapped to controls",
    desc: "Reference regulatory updates, policies and control objectives alongside owners, review dates and decisions.",
    tags: ["GRC platforms", "Regulatory feeds", "Policy libraries"],
  },
  {
    num: "03 · Workflow & case management",
    title: "Approvals, exceptions and remediation",
    desc: "Keep approvals, incidents, attestations and remediation in established case-management workflows. Use Slack and email as escalation channels for out-of-bounds activity. Pause an individual agent without taking the service offline. Restart requires the accountable Senior Manager's recorded rationale.",
    tags: ["ServiceNow", "Jira", "Power Platform", "Slack", "Email", "Custom tools"],
  },
  {
    num: "04 · Documents & evidence",
    title: "Governed records and artefacts",
    desc: "Reference mandates, policies, approvals, tests and assurance records in repositories your firm already governs.",
    tags: ["SharePoint", "Google Drive", "Confluence", "DMS"],
  },
  {
    num: "05 · Agents, models & orchestration",
    title: "Agent configuration and activity",
    desc: "Record agent and model versions, deployment context, available tools and relevant runtime events. Recording the model and version behind each agent gives visibility of vendor model changes and supports mapping AI dependencies into resilience planning.",
    tags: ["Copilot Studio", "Azure AI Foundry", "LangChain", "Internal agents"],
  },
  {
    num: "06 · Agent tools, APIs & MCP",
    title: "Tool calls and downstream actions",
    desc: "Trace tool, function and API calls against approved scope, policy checks and action outcomes.",
    tags: ["API gateways", "MCP services", "Function calls", "Custom connectors"],
  },
  {
    num: "07 · Core business systems",
    title: "Business and customer outcomes",
    desc: "Connect agent activity to the transaction, customer, case or operational outcome that matters.",
    tags: ["Core banking", "Payments", "Lending & claims", "CRM, AML/KYC"],
  },
];

const PATTERNS = [
  {
    tag: "AGENT TELEMETRY",
    title: "Agent telemetry (OpenTelemetry)",
    desc: "Ingests client-scoped traces of agent tool, function and API calls via OpenTelemetry (OTLP) to compare activity with approved boundaries. Works with LangChain and custom or in-house agents.",
  },
  {
    tag: "EVENTS",
    title: "Event or webhook ingestion",
    desc: "Receive structured activity, approval, configuration-change and exception events.",
  },
  {
    tag: "READ / REFERENCE",
    title: "API and evidence connector",
    desc: "Read or reference approved configuration, permissions and evidence on an agreed schedule or event.",
  },
  {
    tag: "EXISTING PROCESSES",
    title: "Workflow integration",
    desc: "Link or route approvals, incidents, attestations, remediation and reporting in client tools.",
  },
  {
    tag: "SELECTED HIGH-RISK ACTIONS",
    title: "Runtime gateway",
    desc: "Holds or blocks agent actions that fall outside approved boundaries before they execute. Observe mode supports shadow running before enforcement.",
  },
  {
    tag: "LEGACY / LOW-FREQUENCY",
    title: "Secure batch exchange",
    desc: "Exchange structured assurance evidence where a live connection is not practical.",
  },
];

const ONBOARDING = [
  { week: "Weeks 1–2", title: "Discover", desc: "Map the workflow, accountable roles, agent authority, data flows, evidence sources and deployment needs." },
  { week: "Weeks 3–5", title: "Configure", desc: "Set up agreed connections, evidence fields, control mappings, workflows and permissions." },
  { week: "Week 6", title: "Validate in Observe mode", desc: "Check signal quality and evidence completeness in Observe mode before switching the gateway to Enforce mode." },
  { week: "Week 7+", title: "Operate and govern", desc: "Activate agreed exception workflows, reporting, review cadence and assurance." },
];

function Tag({ label }: { label: string }) {
  return (
    <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-sm border"
      style={{ color: "#F4F4F4", background: CONCRETE, borderColor: STEEL }}>
      {label}
    </span>
  );
}

function ArchitectureDiagram() {
  const capabilities = [
    "Authority Studio",
    "Active Control Fabric",
    "Runtime Guard & Telemetry",
    "Resilience & Containment",
    "Evidence Ledger",
  ];
  const estates = [
    { title: "Agent estate", desc: "Agents · models · tools" },
    { title: "Control estate", desc: "Identity · APIs · workflow" },
    { title: "Assurance estate", desc: "GRC · policy · audit" },
  ];

  return (
    <div className="mx-auto w-full max-w-[580px]" role="group" aria-label="BuildMoat control plane connected to three system estates">
      <div className="p-5 md:p-6" style={{ background: NAVY, color: "white" }}>
        <p className="mb-4 text-[10px] font-semibold tracking-[0.16em]" style={{ color: GREY }}>
          BUILDMOAT CONTROL PLANE
        </p>
        <div className="grid grid-cols-2 gap-2">
          {capabilities.map((capability, index) => (
            <div
              key={capability}
              className={`border px-3 py-2 text-xs font-medium ${index === capabilities.length - 1 ? "col-span-2 text-center" : ""}`}
              style={{ borderColor: "rgba(255,255,255,0.22)" }}
            >
              {capability}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {estates.map((estate) => (
          <div key={estate.title} className="border p-3" style={{ borderColor: STEEL }}>
            <p className="text-xs font-semibold">{estate.title}</p>
            <p className="mt-1 text-[10px] leading-relaxed" style={{ color: GREY }}>{estate.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function IntegrationsDark() {
  return (
    <div className="dark min-h-screen bg-[#090909] text-[#F4F4F4]" style={{ color: "#F4F4F4" }}>
      <SEO
        title="Integrations | Connect Agent Governance to Existing Systems"
        description="Connect agent governance to runtime control, OpenTelemetry and evidence across existing client systems."
        canonical="/integrations"
      />
      <Navigation opaqueAtTop darkSurface />
      <main>

      {/* Hero */}
      <div className="dark-grid-surface max-w-[1200px] mx-auto px-8 pt-28 pb-20 grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            <span className="inline-block w-4 h-px" style={{ background: GREY }} />
            <span className="text-xs font-semibold tracking-[0.06em] uppercase" style={{ color: GREY }}>Integrations</span>
          </div>
          <h1 id="integrations-heading" className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.12] mb-6" style={{ letterSpacing: "-0.02em" }}>
            Connect agent governance to the systems you already operate.
          </h1>
          <p className="text-lg leading-relaxed max-w-[46ch]" style={{ color: GREY }}>
            BuildMoat’s runtime gateway checks agent actions against each agent’s approved boundaries and can hold or block out-of-scope actions before they execute. Your identity, payments and core systems remain the enforcement points for their own domains. BuildMoat ties them to one governed control and evidence record.
          </p>
        </div>
        <ArchitectureDiagram />
      </div>

      {/* Status strip */}
      <div className="border-t border-b px-8 py-5" style={{ background: CONCRETE, borderColor: STEEL }}>
        <div className="max-w-[1100px] mx-auto flex items-start gap-3.5 text-sm" style={{ color: "#F4F4F4" }}>
            <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full" style={{ background: "#F4F4F4" }} />
          <p>
            <strong className="font-semibold">Integration model:</strong>{" "}
            <span style={{ color: GREY }}>managed, client-scoped connections, not a self-serve marketplace. During architecture discovery, we agree the systems, data, permissions and deployment requirements for each workflow.</span>
          </p>
        </div>
      </div>

      {/* Integration categories */}
      <section className="py-20 px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="mb-12 max-w-[640px]">
            <h2 className="text-3xl font-semibold tracking-tight mb-3.5" style={{ letterSpacing: "-0.02em" }}>
              Seven system domains. One accountable record.
            </h2>
            <p className="text-base" style={{ color: GREY }}>
              Start with the evidence needed to govern one material agent workflow. The systems shown are examples to assess, not a promise of out-of-the-box support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border" style={{ borderColor: STEEL, gap: "1px", background: STEEL }}>
            {CATEGORIES.map((cat) => (
              <div key={cat.num} className="p-8" style={{ background: CONCRETE }}>
                <p className="text-xs font-semibold tracking-[0.04em] mb-4" style={{ color: GREY }}>{cat.num}</p>
                <h3 className="text-lg font-semibold mb-2.5">{cat.title}</h3>
                <p className="text-sm mb-4" style={{ color: GREY }}>{cat.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.tags.map((t) => <Tag key={t} label={t} />)}
                </div>
              </div>
            ))}
            <div className="hidden lg:block" aria-hidden="true" style={{ background: CONCRETE }} />
          </div>
        </div>
      </section>

      {/* Security and deployment boundaries */}
      <section className="pt-0 pb-20 px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="mb-6 max-w-[640px]">
            <h2 className="text-2xl font-semibold tracking-tight mb-3" style={{ letterSpacing: "-0.02em" }}>
              Security and deployment boundaries
            </h2>
            <p className="text-base" style={{ color: GREY }}>
              Each client environment is configured with scoped identities, roles, integration credentials and administrative audit trails. Data minimisation, retention, export and deletion are agreed during design. Encryption is applied in transit and at rest; regional, dedicated or customer-controlled deployment options are assessed against requirements and availability.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Scoped identities and roles", "Per-client credentials", "Encryption in transit and at rest", "Agreed data lifecycle", "Residency options subject to availability"].map((t) => (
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
              Choose the connection pattern for the control requirement
            </h2>
            <p className="text-base" style={{ color: STEEL }}>
              Not every workflow needs a real-time control point. Use the lightest pattern that meets the evidence, control and resilience requirements. BuildMoat’s runtime gateway checks agent actions against approved boundaries and can hold or block them before execution. Identity, payments and core systems remain the enforcement points for their own domains.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PATTERNS.map((p) => (
              <div key={p.title} className="border-t pt-5" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
                <span className="block text-xs font-semibold tracking-[0.04em] uppercase mb-3" style={{ color: GREY }}>{p.tag}</span>
                <h3 className="text-lg font-semibold mb-2.5 text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: GREY }}>{p.desc}</p>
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
              From architecture discovery to governed operation
            </h2>
            <p className="text-base" style={{ color: GREY }}>
              Start with one material agent workflow. Map its authority, evidence, data flows, dependencies and deployment constraints, then expand when the evidence model is proven.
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
              See where BuildMoat fits in your architecture.
            </h2>
            <p className="text-base max-w-[44ch]" style={{ color: GREY }}>
              Bring one agent workflow and the systems it touches. We’ll map control points, evidence sources, permissions and a practical first integration path.
            </p>
            <p className="mt-3 text-sm" style={{ color: GREY }}>30-minute review · No system access required to start</p>
          </div>
          <Link href="/contact">
              <span className="inline-block font-semibold text-sm px-7 py-3.5 rounded cursor-pointer transition-opacity hover:opacity-90"
              style={{ background: "#F4F4F4", color: "#090909" }}>
              Book an architecture review
            </span>
          </Link>
        </div>
      </section>

      </main>
      <Footer darkSurface />
    </div>
  );
}
