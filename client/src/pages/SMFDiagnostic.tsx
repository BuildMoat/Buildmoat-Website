import { useState, useEffect, useRef } from "react";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, CheckCircle, AlertTriangle, Shield } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

// ─── Brand colors ───
const NAVY = "#081B2F";
const CHARCOAL = "#0F2438";
const CONCRETE = "#F3F4F7";
const STEEL = "#C4CCD8";
const GREY = "#6B7280";

const ATTRIBUTION_CERT_URL = "https://buildmoat.beehiiv.com/products/sm-cr-ai-attribution-certificate";
const BOOK_CALL_URL = "https://calendly.com/emekaogb/moat-audit-session";

const PERSONAL_DOMAINS = new Set([
  "gmail.com","yahoo.com","yahoo.co.uk","outlook.com","hotmail.com",
  "hotmail.co.uk","icloud.com","me.com","mac.com","proton.me","protonmail.com",
  "protonmail.ch","aol.com","live.com","msn.com","googlemail.com","ymail.com",
  "btinternet.com","sky.com","virginmedia.com","ntlworld.com","talktalk.net",
  "live.co.uk","hotmail.fr","yahoo.fr","orange.fr",
]);

function isPersonalEmail(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase();
  return domain ? PERSONAL_DOMAINS.has(domain) : false;
}

// ─── Types ───
type Phase = 0 | 1 | 2 | 3 | 4 | 5;

interface AnswerOption { points: 1 | 2 | 3; label: string; fullText: string; color: "red" | "amber" | "green"; }
interface QuestionDef {
  pillar: string;
  text: string;
  options: [AnswerOption, AnswerOption, AnswerOption]; // [red, amber, green]
  standard: string; // BuildMoat Standard answer text (for Phase 5)
}

interface SelectedAnswer { points: number; label: string; fullText: string; color: "red" | "amber" | "green"; }

// ─── SMF Roles ───
const SMF_ROLES = [
  { id: "SMF16", label: "SMF16", sublabel: "Head of Compliance / Compliance Oversight" },
  { id: "SMF17", label: "SMF17", sublabel: "Money Laundering Reporting Officer (MLRO)" },
  { id: "SMF4",  label: "SMF4",  sublabel: "Chief Risk Officer (CRO)" },
  { id: "SMF1/SMF3", label: "SMF1 / SMF3", sublabel: "Chief Executive / Executive Director" },
  { id: "Head of Model Risk / AI Governance", label: "Model Risk / AI Governance", sublabel: "Head of Model Risk or AI Governance" },
  { id: "Risk & Compliance Advisor", label: "Risk & Compliance Advisor", sublabel: "Consultant or Interim Adviser" },
];

const PIPELINES_BY_ROLE: Record<string, string[]> = {
  SMF16: [
    "Customer Outcomes & Vulnerability (Consumer Duty)",
    "Automated Credit Underwriting & Affordability",
    "AI-Assisted Customer Advice & Operations",
  ],
  SMF17: [
    "AML Transaction Monitoring & Alert Triage",
    "Sanctions & PEP Screening Engines",
    "Fraud Detection & Escalation Systems",
  ],
  DEFAULT: [
    "Algorithmic Trading & Portfolio Management",
    "Third-Party Enterprise AI Workflows (DORA/ICT)",
    "High-Risk EU AI Act Systems",
    "AML Transaction Monitoring & Alert Triage",
    "Customer Outcomes & Vulnerability (Consumer Duty)",
    "Automated Credit Underwriting & Affordability",
  ],
};

function getPipelinesForRole(roleId: string): string[] {
  return PIPELINES_BY_ROLE[roleId] ?? PIPELINES_BY_ROLE.DEFAULT;
}

// ─── Questions ───
const QUESTIONS: QuestionDef[] = [
  {
    pillar: "Pre-Commit Operating Boundaries",
    text: "How are approved AI operating parameters (confidence limits, risk bounds, rules) linked to live system executions?",
    options: [
      { points: 1, color: "red",   label: "Static PDFs / SharePoint",         fullText: "Stored in static policy PDFs, SharePoint files, or committee meeting minutes." },
      { points: 2, color: "amber", label: "Technical docs / Git repos",        fullText: "Tracked in technical documentation or developer Git repos, requiring manual cross-referencing." },
      { points: 3, color: "green", label: "Runtime attribution records",       fullText: "Automatically referenced at runtime via signed, timestamped attribution records." },
    ],
    standard: "Automatically referenced at runtime via signed, timestamped attribution records.",
  },
  {
    pillar: "Execution & Decision Logging",
    text: "How do you produce proof of what an AI system or agent executed 30 days ago?",
    options: [
      { points: 1, color: "red",   label: "Post-hoc forensic reconstruction",  fullText: "Post-hoc forensic reconstruction, querying raw database logs, server scripts, or ticket histories after an inquiry arrives." },
      { points: 2, color: "amber", label: "Fragmented system logs",             fullText: "Basic system logs exist, but inputs, context metadata, and decision outputs are fragmented across multiple tools." },
      { points: 3, color: "green", label: "Immutable cryptographic ledger",     fullText: "Asynchronous, zero-PII cryptographic hashes of inputs, outputs, and parameters captured in an immutable ledger at runtime." },
    ],
    standard: "Asynchronous, zero-PII cryptographic hashes of inputs, outputs, and parameters captured in an immutable ledger at runtime.",
  },
  {
    pillar: "Human Oversight & Escalation",
    text: "Where is human-in-the-loop (HITL) review, analyst override, or SMF sign-off recorded?",
    options: [
      { points: 1, color: "red",   label: "Email / Teams / Slack threads",     fullText: "Email threads, Teams/Slack messages, or free-text comments in ticketing platforms." },
      { points: 2, color: "amber", label: "Unlinked workflow tool",             fullText: "Logged in a workflow tool, but lacking cryptographic proof linking the specific model state to the human decision." },
      { points: 3, color: "green", label: "Signed decision envelopes",         fullText: "Staff and SMFs sign structured decision envelopes generating immutable timestamped signatures bound to the record." },
    ],
    standard: "Staff and SMFs sign structured decision envelopes generating immutable timestamped signatures bound to the record.",
  },
  {
    pillar: "Dynamic Horizon & Policy Updates",
    text: "When regulatory guidance (FCA, PRA, DORA) or internal risk appetite changes, how are boundary updates authorized and audited?",
    options: [
      { points: 1, color: "red",   label: "No formal SMF sign-off logs",       fullText: "Technical teams update models/rules via internal requests without formal SMF sign-off logs." },
      { points: 2, color: "amber", label: "Manual change-control mapping",     fullText: "Change-control tickets exist, but linking historical decision batches to specific policy revisions requires manual mapping." },
      { points: 3, color: "green", label: "SMF digital authorization chain",   fullText: "Boundary updates require explicit SMF digital authorization, maintaining an unbroken chain of policy revisions over time." },
    ],
    standard: "Boundary updates require explicit SMF digital authorization, maintaining an unbroken chain of policy revisions over time.",
  },
  {
    pillar: "Third-Party & Vendor AI Accountability",
    text: "When a vendor or third-party AI system makes or informs a decision inside your regulated process, who holds the evidencing obligation, and how is it captured?",
    options: [
      { points: 1, color: "red",   label: "General SLA contracts only",        fullText: "Vendor contracts reference general SLAs; no firm-side record of what the vendor's system actually did on a given decision." },
      { points: 2, color: "amber", label: "Periodic vendor reports (unmapped)", fullText: "Vendor provides periodic reports or logs, but they aren't mapped to your firm's own decision records or SMF sign-off." },
      { points: 3, color: "green", label: "Firm-side evidencing at point of use", fullText: "Vendor AI outputs are ingested into your own evidencing layer at the point of use, attributed to the accountable SMF regardless of where the model runs." },
    ],
    standard: "Vendor AI outputs are ingested into your own evidencing layer at the point of use, attributed to the accountable SMF regardless of where the model runs.",
  },
  {
    pillar: "Emergent Event Response",
    text: "When an AI system produces an outcome nobody anticipated or wrote a policy for, what happens in the first 24 hours?",
    options: [
      { points: 1, color: "red",   label: "Ad hoc, no protocol",               fullText: "Ad hoc: whoever notices raises it informally, no defined protocol or owner." },
      { points: 2, color: "amber", label: "Non-AI-specific incident process",  fullText: "An incident process exists but wasn't designed with AI-specific decision logic in mind, so root-cause and attribution take manual reconstruction." },
      { points: 3, color: "green", label: "Defined AI emergent event protocol", fullText: "A defined emergent-event protocol triggers automatically, capturing what was known, who was notified, and what action was taken, timestamped as it happens." },
    ],
    standard: "A defined emergent-event protocol triggers automatically, capturing what was known, who was notified, and what action was taken, timestamped as it happens.",
  },
];

// ─── Scoring ───
function computeTier(score: number) {
  if (score <= 9)  return { name: "Critical Exposure",    slug: "CRITICAL_EXPOSURE",    color: "#dc2626", bg: "#fef2f2", framing: "Your current evidence model relies on reconstruction after the fact. Under SM&CR this is the highest-risk position to defend from." };
  if (score <= 14) return { name: "Moderate Exposure",    slug: "MODERATE_EXPOSURE",    color: "#d97706", bg: "#fffbeb", framing: "You have real controls in place, but evidence is fragmented across systems. Assembling a defensible record still takes manual work." };
  return              { name: "Defensible Standard",  slug: "DEFENSIBLE_STANDARD",  color: "#16a34a", bg: "#f0fdf4", framing: "Your evidence architecture already reflects continuous, attributable capture. Few firms are at this stage yet." };
}

const OPTION_STYLES = {
  red:   { border: "#dc2626", bg: "#fef2f2", icon: "🔴" },
  amber: { border: "#d97706", bg: "#fffbeb", icon: "🟡" },
  green: { border: "#16a34a", bg: "#f0fdf4", icon: "🟢" },
};

const LEGAL_DISCLAIMER = "This diagnostic is a self-assessment tool for directional guidance only. It does not constitute regulatory, compliance, or legal advice, and completing it does not evidence compliance with SM&CR or any other regulatory obligation.";

// ─── Main Component ───
export default function SMFDiagnostic() {
  const [phase, setPhase] = useState<Phase>(0);
  const [smfRole, setSmfRole] = useState("");
  const [targetPipeline, setTargetPipeline] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<SelectedAnswer[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [visible, setVisible] = useState(true);
  const [sessionId, setSessionId] = useState<string | null>(null);

  // Lead gate
  const [firstName, setFirstName]   = useState("");
  const [lastName, setLastName]     = useState("");
  const [workEmail, setWorkEmail]   = useState("");
  const [firmName, setFirmName]     = useState("");
  const [jobTitle, setJobTitle]     = useState("");
  const [phone, setPhone]           = useState("");
  const [emailError, setEmailError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const reportRef = useRef<HTMLDivElement>(null);

  const totalScore = answers.reduce((s, a) => s + a.points, 0);
  const tier = computeTier(totalScore);

  // Fire once when the visitor lands on the page
  useEffect(() => {
    trackEvent("smf_diagnostic_started", "smf_diagnostic", "page_load");
  }, []);

  function transition(fn: () => void) {
    setVisible(false);
    setTimeout(() => { fn(); setSelectedOption(null); setVisible(true); }, 250);
  }

  async function createSession(allAnswers: SelectedAnswer[]) {
    try {
      const payload = {
        smfRole,
        targetPipeline,
        answers: allAnswers.map((a) => ({ points: a.points, label: a.label })),
      };
      const res = await fetch("/api/smf-diagnostic/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.sessionId) setSessionId(data.sessionId);
    } catch (err) {
      console.error("SMF session creation failed (non-blocking):", err);
    }
  }

  function handleOptionSelect(optionIdx: number, allAnswers: SelectedAnswer[]) {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    setAnswers(allAnswers);

    if (currentQ < QUESTIONS.length - 1) {
      setTimeout(() => transition(() => setCurrentQ(currentQ + 1)), 400);
    } else {
      setTimeout(() => {
        createSession(allAnswers);
        transition(() => setPhase(3));
      }, 400);
    }
  }

  function handlePrev() {
    if (currentQ === 0) { transition(() => { setPhase(1); }); return; }
    transition(() => setCurrentQ(currentQ - 1));
  }

  function validateEmail(email: string): string {
    if (!email.includes("@")) return "Please enter a valid email address.";
    if (isPersonalEmail(email)) return "Please use your work email address.";
    return "";
  }

  async function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault();
    const emailErr = validateEmail(workEmail);
    if (emailErr) { setEmailError(emailErr); return; }
    setEmailError("");
    setSubmitting(true);
    setSubmitError("");

    try {
      const payload = {
        sessionId: sessionId ?? undefined,
        smfRole,
        targetPipeline,
        answers: answers.map((a) => ({ points: a.points, label: a.label })),
        firstName,
        lastName,
        workEmail,
        firmName,
        jobTitle,
        phone: phone || undefined,
      };
      const res = await fetch("/api/smf-diagnostic/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      trackEvent("smf_diagnostic_completed", "smf_diagnostic", tier.slug);
      setPhase(5);
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
      setSubmitting(false);
    }
  }

  useEffect(() => {
    if (phase === 5 && reportRef.current) {
      reportRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [phase]);

  // ─── Phase 0: Landing ───
  if (phase === 0) {
    return (
      <div className="dark-grid-surface min-h-screen" style={{ backgroundColor: CHARCOAL }}>
        <SEO
          title="SMF16 & SMF17 AI Accountability Diagnostic — SM&CR Evidence Assessment | BuildMoat"
          description="Free 6-pillar AI governance diagnostic for SMF16, SMF17, MLROs and CROs. Assess your firm's SM&CR AI evidence architecture in under 5 minutes. Instant anonymised score — no identity required until you choose to receive the full report."
          canonical="/smf-diagnostic"
          ogTitle="SMF16 & SMF17 AI Accountability Diagnostic | BuildMoat"
          ogDescription="Is your firm's AI evidence record defensible under SM&CR? Take the free 6-pillar diagnostic built for SMF16, SMF17, MLROs and CROs. Instant score in under 5 minutes."
          ogImage="/smf-diagnostic-og.png"
        />
        <Navigation />
        <div className="max-w-2xl mx-auto px-6 pt-32 pb-20 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-5" style={{ color: STEEL }}>
            SM&CR AI Accountability Diagnostic
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
            How exposed is your firm's AI evidence record?
          </h1>
          <p className="text-lg leading-relaxed mb-4" style={{ color: STEEL }}>
            A 6-pillar self-assessment for SMFs, compliance heads, CROs, and MLROs. Takes under 5 minutes. You see your score immediately, before we ask for your name.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 mt-10">
            {["6 Accountability Pillars", "Anonymised Score First", "No identity required until Step 4"].map((item) => (
              <div key={item} className="rounded-lg p-4 text-sm font-medium text-white border" style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(196,204,216,0.15)" }}>
                {item}
              </div>
            ))}
          </div>
          <button
            onClick={() => setPhase(1)}
            className="w-full py-4 text-base font-semibold rounded-md mb-4 transition-opacity hover:opacity-90"
            style={{ background: "white", color: NAVY }}
          >
            Start the Diagnostic
          </button>
          <p className="text-xs" style={{ color: GREY }}>
            Your answers are not linked to your identity until you choose to receive the full report in Step 4.
          </p>
        </div>
      </div>
    );
  }

  // ─── Phase 1: Role & Pipeline ───
  if (phase === 1) {
    const pipelines = getPipelinesForRole(smfRole);
    const canProceed = smfRole && targetPipeline;
    return (
      <div className="min-h-screen bg-white">
        <div className="fixed top-0 left-0 right-0 z-50 h-1" style={{ background: CONCRETE }}>
          <div className="h-full" style={{ width: "10%", background: NAVY }} />
        </div>
        <div className="max-w-2xl mx-auto px-6 pt-20 pb-20">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-3" style={{ color: GREY }}>Step 1 of 5</p>
          <h2 className="text-2xl font-bold mb-2" style={{ color: NAVY }}>Your Role & Target AI Pipeline</h2>
          <p className="text-sm mb-8 leading-relaxed" style={{ color: GREY }}>
            Your answers are used to generate your personal report. Raw responses are not linked to your name or firm until you choose to receive the full report in Step 4.{" "}
          </p>

          {/* Role selection */}
          <p className="text-sm font-semibold mb-3" style={{ color: NAVY }}>Primary Regulatory Function / Role *</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {SMF_ROLES.map((r) => (
              <button
                key={r.id}
                onClick={() => { setSmfRole(r.id); setTargetPipeline(""); }}
                className="text-left p-4 border-2 rounded-lg transition-all"
                style={{
                  borderColor: smfRole === r.id ? NAVY : "#E5E7EB",
                  background: smfRole === r.id ? NAVY : "white",
                }}
              >
                <p className="font-bold text-sm" style={{ color: smfRole === r.id ? "white" : NAVY }}>{r.label}</p>
                <p className="text-xs mt-0.5" style={{ color: smfRole === r.id ? STEEL : GREY }}>{r.sublabel}</p>
              </button>
            ))}
          </div>

          {/* Pipeline selection */}
          {smfRole && (
            <>
              <p className="text-sm font-semibold mb-3" style={{ color: NAVY }}>Target AI / Automated Decision System *</p>
              <div className="flex flex-col gap-2 mb-8">
                {pipelines.map((p) => (
                  <button
                    key={p}
                    onClick={() => setTargetPipeline(p)}
                    className="text-left p-3 border-2 rounded-lg text-sm transition-all"
                    style={{
                      borderColor: targetPipeline === p ? NAVY : "#E5E7EB",
                      background: targetPipeline === p ? NAVY : "white",
                      color: targetPipeline === p ? "white" : NAVY,
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </>
          )}

          <button
            disabled={!canProceed}
            onClick={() => transition(() => { setCurrentQ(0); setAnswers([]); setPhase(2); })}
            className="w-full py-4 text-base font-semibold rounded-md transition-opacity"
            style={{
              background: canProceed ? NAVY : CONCRETE,
              color: canProceed ? "white" : GREY,
              cursor: canProceed ? "pointer" : "not-allowed",
            }}
          >
            Continue to Assessment <ArrowRight className="inline w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    );
  }

  // ─── Phase 2: Questions ───
  if (phase === 2) {
    const q = QUESTIONS[currentQ];
    const progress = ((currentQ) / QUESTIONS.length) * 100;

    return (
      <div className="min-h-screen bg-white">
        {/* Progress bar */}
        <div className="fixed top-0 left-0 right-0 z-50 h-1" style={{ background: CONCRETE }}>
          <div className="h-full transition-all duration-500" style={{ width: `${10 + progress * 0.8}%`, background: NAVY }} />
        </div>

        {/* Header */}
        <div className="sticky top-1 bg-white border-b z-40 px-6 py-3">
          <div className="max-w-2xl mx-auto flex items-center justify-between">
            <span className="text-sm font-semibold" style={{ color: NAVY }}>Pillar {currentQ + 1}: {q.pillar}</span>
            <span className="text-xs font-medium px-3 py-1 rounded-full" style={{ background: CONCRETE, color: GREY }}>{currentQ + 1} / {QUESTIONS.length}</span>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-6 pt-10 pb-20">
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(-8px)", transition: "opacity 0.25s ease, transform 0.25s ease" }}>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase mb-4" style={{ color: GREY }}>Step 2 of 5 · Pillar {currentQ + 1}</p>
            <h2 className="text-xl font-bold leading-snug mb-8" style={{ color: NAVY }}>{q.text}</h2>

            <div className="flex flex-col gap-3">
              {q.options.map((opt, idx) => {
                const style = OPTION_STYLES[opt.color];
                const isSelected = selectedOption === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      const newAnswers = [...answers.slice(0, currentQ), { points: opt.points, label: opt.label, fullText: opt.fullText, color: opt.color }];
                      handleOptionSelect(idx, newAnswers);
                    }}
                    disabled={selectedOption !== null}
                    className="text-left p-4 border-l-4 rounded-lg transition-all"
                    style={{
                      borderLeftColor: style.border,
                      background: isSelected ? style.bg : "white",
                      outline: isSelected ? `2px solid ${style.border}` : "1px solid #E5E7EB",
                      outlineOffset: isSelected ? "0" : undefined,
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-lg leading-none mt-0.5">{style.icon}</span>
                      <p className="text-sm leading-relaxed" style={{ color: NAVY }}>{opt.fullText}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prev button */}
          <div className="mt-8 flex items-center justify-between">
            <button onClick={handlePrev} className="flex items-center gap-2 text-sm" style={{ color: GREY }}>
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <span className="text-xs" style={{ color: GREY }}>Select an answer to continue</span>
          </div>
        </div>
      </div>
    );
  }

  // ─── Phase 3: Score Reveal ───
  if (phase === 3) {
    return (
      <div className="dark-grid-surface min-h-screen" style={{ backgroundColor: CHARCOAL }}>
        <div className="fixed top-0 left-0 right-0 z-50 h-1" style={{ background: "rgba(255,255,255,0.1)" }}>
          <div className="h-full" style={{ width: "75%", background: "white" }} />
        </div>
        <div className="max-w-2xl mx-auto px-6 pt-32 pb-20 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-6" style={{ color: STEEL }}>Step 3 of 5 · Your Score</p>

          <div className="inline-flex items-baseline gap-2 mb-4">
            <span className="text-7xl font-bold text-white">{totalScore}</span>
            <span className="text-2xl font-medium" style={{ color: STEEL }}>/18</span>
          </div>

          <div className="inline-block px-5 py-2 rounded-full font-semibold text-sm mb-6 ml-4"
            style={{ background: tier.bg, color: tier.color }}>
            {tier.name}
          </div>

          <p className="text-lg leading-relaxed mb-10 max-w-lg mx-auto" style={{ color: STEEL }}>
            {tier.framing}
          </p>

          <p className="text-xs mb-8" style={{ color: GREY }}>
            Your identity has not been captured. Proceed to receive the full pillar-by-pillar breakdown.
          </p>

          <button
            onClick={() => setPhase(4)}
            className="w-full py-4 text-base font-semibold rounded-md transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
            style={{ background: "white", color: NAVY }}
          >
            Get your full breakdown <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ─── Phase 4: Lead Gate ───
  if (phase === 4) {
    return (
      <div className="min-h-screen bg-white">
        <div className="fixed top-0 left-0 right-0 z-50 h-1" style={{ background: CONCRETE }}>
          <div className="h-full" style={{ width: "88%", background: NAVY }} />
        </div>
        <div className="max-w-lg mx-auto px-6 pt-20 pb-20">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-3" style={{ color: GREY }}>Step 4 of 5</p>
          <h2 className="text-2xl font-bold mb-2" style={{ color: NAVY }}>Receive your full report</h2>
          <p className="text-sm mb-8" style={{ color: GREY }}>
            We'll send you the pillar-by-pillar breakdown and your recommended next steps.
          </p>

          <form onSubmit={handleLeadSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="diagnostic-first-name" className="block text-xs font-semibold mb-1" style={{ color: NAVY }}>First Name *</label>
                <input id="diagnostic-first-name" required value={firstName} onChange={(e) => setFirstName(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2"
                  style={{ borderColor: "#D1D5DB" }} placeholder="Sarah" />
              </div>
              <div>
                <label htmlFor="diagnostic-last-name" className="block text-xs font-semibold mb-1" style={{ color: NAVY }}>Last Name *</label>
                <input id="diagnostic-last-name" required value={lastName} onChange={(e) => setLastName(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2"
                  style={{ borderColor: "#D1D5DB" }} placeholder="Jenkins" />
              </div>
            </div>

            <div>
              <label htmlFor="diagnostic-work-email" className="block text-xs font-semibold mb-1" style={{ color: NAVY }}>Work Email *</label>
              <input id="diagnostic-work-email" required type="email" value={workEmail}
                onChange={(e) => { setWorkEmail(e.target.value); setEmailError(""); }}
                className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2"
                style={{ borderColor: emailError ? "#dc2626" : "#D1D5DB" }}
                placeholder="s.jenkins@firmname.co.uk" />
              {emailError && <p className="text-xs mt-1" style={{ color: "#dc2626" }}>{emailError}</p>}
            </div>

            <div>
              <label htmlFor="diagnostic-firm-name" className="block text-xs font-semibold mb-1" style={{ color: NAVY }}>Firm / Institution Name *</label>
              <input id="diagnostic-firm-name" required value={firmName} onChange={(e) => setFirmName(e.target.value)}
                className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2"
                style={{ borderColor: "#D1D5DB" }} placeholder="MidTier Bank Ltd" />
            </div>

            <div>
              <label htmlFor="diagnostic-job-title" className="block text-xs font-semibold mb-1" style={{ color: NAVY }}>Job Title *</label>
              <input id="diagnostic-job-title" required value={jobTitle} onChange={(e) => setJobTitle(e.target.value)}
                className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2"
                style={{ borderColor: "#D1D5DB" }} placeholder="Head of Compliance" />
            </div>

            <div>
              <label htmlFor="diagnostic-phone" className="block text-xs font-semibold mb-1" style={{ color: GREY }}>Phone Number (optional)</label>
              <input id="diagnostic-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2"
                style={{ borderColor: "#D1D5DB" }} placeholder="+44 7700 900000" />
            </div>

            {/* Privacy copy */}
            <p className="text-xs leading-relaxed p-3 rounded-md" style={{ color: GREY, background: CONCRETE }}>
              We'll email your full report. Your individual answers are stored against your contact record only after you submit this form, and are retained for 30 days unless you ask us to delete them. We don't share this data with third parties.{" "}
              <a href="/privacy" className="underline" style={{ color: NAVY }}>Privacy policy →</a>
            </p>

            {submitError && (
              <p className="text-xs p-3 rounded-md" style={{ color: "#dc2626", background: "#fef2f2" }}>{submitError}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 text-base font-semibold rounded-md transition-opacity hover:opacity-90"
              style={{ background: NAVY, color: "white", opacity: submitting ? 0.7 : 1 }}
            >
              {submitting ? "Sending report..." : "Send my full report"}
            </button>

            {/* Legal disclaimer */}
            <p className="text-xs leading-relaxed" style={{ color: GREY }}>
              {LEGAL_DISCLAIMER}
            </p>
          </form>
        </div>
      </div>
    );
  }

  // ─── Phase 5: Full Report ───
  return (
    <div className="dark-grid-surface min-h-screen" style={{ backgroundColor: CHARCOAL }} ref={reportRef}>
      <div className="fixed top-0 left-0 right-0 z-50 h-1" style={{ background: "white", opacity: 0.2 }}>
        <div className="h-full" style={{ width: "100%", background: "white" }} />
      </div>
      <div className="max-w-2xl mx-auto px-6 pt-20 pb-24">
        {/* Header */}
        <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-3" style={{ color: STEEL }}>Your Full Report</p>
        <h1 className="text-3xl font-bold text-white mb-2">SMF AI Exposure Diagnostic</h1>
        <p className="text-sm mb-8" style={{ color: STEEL }}>{smfRole} · {targetPipeline}</p>

        {/* Score summary */}
        <div className="rounded-lg p-6 mb-8 border" style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(196,204,216,0.12)" }}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: STEEL }}>Exposure Score</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">{totalScore}</span>
                <span className="text-xl" style={{ color: STEEL }}>/18</span>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block px-4 py-2 rounded-full font-semibold text-sm"
                style={{ background: tier.bg, color: tier.color }}>
                {tier.name}
              </span>
              <p className="text-xs mt-2 max-w-xs" style={{ color: STEEL }}>{tier.framing}</p>
            </div>
          </div>
        </div>

        {/* Pillar breakdown */}
        <h2 className="text-lg font-semibold text-white mb-4">Pillar Breakdown</h2>
        <div className="flex flex-col gap-4 mb-10">
          {QUESTIONS.map((q, idx) => {
            const answer = answers[idx];
            if (!answer) return null;
            const style = OPTION_STYLES[answer.color];
            const isStandard = answer.color === "green";
            return (
              <div key={idx} className="rounded-lg p-5 border" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(196,204,216,0.12)" }}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: STEEL }}>Pillar {idx + 1}</p>
                  <span className="text-xs font-medium px-2 py-0.5 rounded"
                    style={{ background: style.border + "22", color: style.border, whiteSpace: "nowrap" }}>
                    {style.icon} {answer.label}
                  </span>
                </div>
                <p className="text-sm font-semibold text-white mb-2">{q.pillar}</p>
                <p className="text-sm mb-3 italic" style={{ color: STEEL, borderLeft: `3px solid ${style.border}`, paddingLeft: "12px" }}>
                  "{answer.fullText}"
                </p>
                {!isStandard && (
                  <div className="text-xs p-3 rounded" style={{ background: "rgba(22,163,74,0.1)", color: "#86efac" }}>
                    <strong>BuildMoat Standard:</strong> {q.standard}
                  </div>
                )}
                {isStandard && (
                  <div className="flex items-center gap-2 text-xs" style={{ color: "#86efac" }}>
                    <CheckCircle className="w-3.5 h-3.5" /> At BuildMoat Standard
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Tiered CTA */}
        <div className="rounded-lg p-6 mb-8 border" style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(196,204,216,0.15)" }}>
          <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: STEEL }}>Recommended Next Step</p>

          {tier.slug === "CRITICAL_EXPOSURE" && (
            <>
              <h3 className="text-lg font-bold text-white mb-2">Book a 15-Minute Exposure Review Call</h3>
              <p className="text-sm mb-5" style={{ color: STEEL }}>
                Your evidence record is in the highest-risk position under SM&CR. A short call will map the specific gaps and identify the fastest path to a defensible posture.
              </p>
              <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ background: "#dc2626", color: "white" }}>
                Book your exposure review <ArrowRight className="w-4 h-4" />
              </a>
            </>
          )}

          {tier.slug === "MODERATE_EXPOSURE" && (
            <>
              <h3 className="text-lg font-bold text-white mb-2">Two paths forward</h3>
              <p className="text-sm mb-5" style={{ color: STEEL }}>
                You have real controls in place. Choose the pace that fits your situation.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer"
                  className="flex-1 text-center px-5 py-3 rounded-md font-semibold text-sm transition-opacity hover:opacity-90"
                  style={{ background: "#d97706", color: "white" }}>
                  Book a call
                </a>
                <a href={ATTRIBUTION_CERT_URL} target="_blank" rel="noopener noreferrer"
                  className="flex-1 text-center px-5 py-3 rounded-md font-semibold text-sm transition-opacity hover:opacity-90 border"
                  style={{ background: "transparent", color: "white", borderColor: "rgba(196,204,216,0.3)" }}>
                  Download Attribution Certificate
                </a>
              </div>
            </>
          )}

          {tier.slug === "DEFENSIBLE_STANDARD" && (
            <>
              <h3 className="text-lg font-bold text-white mb-2">You're ahead of the market</h3>
              <p className="text-sm mb-5" style={{ color: STEEL }}>
                Few firms are at this stage. The Attribution Certificate will formalise what you've built, and the Reasonable Steps community connects you with other compliance leaders at the frontier of AI accountability.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={ATTRIBUTION_CERT_URL} target="_blank" rel="noopener noreferrer"
                  className="flex-1 text-center px-5 py-3 rounded-md font-semibold text-sm transition-opacity hover:opacity-90"
                  style={{ background: "#16a34a", color: "white" }}>
                  Download Attribution Certificate
                </a>
                <a href="/contact?subject=Reasonable+Steps+Community"
                  className="flex-1 text-center px-5 py-3 rounded-md font-semibold text-sm transition-opacity hover:opacity-90 border"
                  style={{ background: "transparent", color: "white", borderColor: "rgba(196,204,216,0.3)" }}>
                  Join Reasonable Steps Community
                </a>
              </div>
            </>
          )}
        </div>

        {/* Legal disclaimer */}
        <p className="text-xs leading-relaxed text-center" style={{ color: GREY }}>
          {LEGAL_DISCLAIMER}
        </p>
      </div>
    </div>
  );
}
