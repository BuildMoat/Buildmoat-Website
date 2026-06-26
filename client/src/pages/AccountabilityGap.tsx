import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useDemoModal } from "@/contexts/DemoModalContext";

const painPoints = [
  {
    n: 1,
    severity: "critical",
    title: "Personal criminal and regulatory liability",
    roles: ["SMF16", "SMF17"],
    body: [
      "Under FSMA 2000 (s.66B), a Senior Manager can be found guilty of misconduct if a contravention occurred in their area of responsibility and they did not take reasonable steps to prevent it. Under POCA s.330–331, the MLRO faces up to five years' imprisonment for failure to disclose. These are not theoretical penalties. The FCA has historically pursued both firms and their MLROs with separate disciplinary actions for the same AML failures.",
      "The asymmetry is stark: you carry criminal and regulatory liability, but often lack the authority, resources, or board backing to actually discharge that responsibility. Accepting an SMF17 role without genuine authority and adequate resources is not merely inadvisable. It may expose you to consequences that cannot be mitigated after the fact."
    ],
    tension: {
      label: "The core tension",
      text: "The law holds you personally accountable for outcomes. But the firm controls your budget, your headcount, your access to the board, and your technology stack. Your defence depends on evidence you may not have been given the infrastructure to create."
    },
    resolutions: [
      { label: "BuildMoat", title: "Build the evidence chain before you need it", text: "BuildMoat's SM&CR Accountability Engine creates a continuous, timestamped evidence trail across decisions, challenge, exceptions, escalations, and follow-up actions. Every entry is cross-referenced and stored in an audit-ready format. This is the infrastructure that converts \"I took reasonable steps\" from an assertion into a demonstrable fact." },
      { label: "Best practice", title: "Document resource constraints formally", text: "Every resource request you make, and every refusal you receive, should be recorded in writing with the date, the requestor, the decision maker, and the rationale. If the firm under-resources your function and a failure occurs, your documented escalation of that resource gap is central to your reasonable steps defence." },
      { label: "Best practice", title: "Negotiate authority before accepting the role", text: "Before accepting or continuing in an SMF16 or SMF17 role, ensure your Statement of Responsibilities accurately reflects your actual authority. If there is a gap between what you are accountable for and what you control, that gap should be closed or formally documented and escalated to the board." }
    ]
  },
  {
    n: 2,
    severity: "critical",
    title: "Lack of board support and executive buy-in",
    roles: ["SMF16", "SMF17"],
    body: [
      "The MLRO role has been progressively deprioritised in many governance structures. Industry surveys consistently report that once compliance leaders begin pushing back at board level, they risk being characterised as disruptive to commercial objectives. This creates an impossible choice: challenge the business and risk your career, or stay quiet and risk your personal liability.",
      "Without executive buy-in, compliance initiatives stall. Budgets are cut. Headcount requests are deferred. Technology upgrades are deprioritised. The MLRO is left holding the accountability for a framework they were not empowered to build properly."
    ],
    tension: {
      label: "The structural problem",
      text: "Senior executives frequently do not appreciate the complexity of the MLRO role. This is one of the primary reasons experienced professionals are increasingly unwilling to accept the appointment. They do not feel supported."
    },
    resolutions: [
      { label: "BuildMoat", title: "Make the board's risk visible to the board", text: "BuildMoat's platform generates board-ready reporting packs that translate compliance activity into risk language the board can understand. When the board can see open actions, overdue exceptions, unresolved escalations, and evidence gaps in a single dashboard, the conversation shifts from \"compliance is slowing us down\" to \"we have unresolved regulatory exposure.\"" },
      { label: "BuildMoat", title: "Document every escalation", text: "BuildMoat's Evidence Management agent captures every escalation with timestamp, recipient, content, and response. If the board ignores your escalation, the record exists. If a failure occurs in the area you escalated about, the evidence shows you raised it and what happened next." },
      { label: "Best practice", title: "Use the FCA's own language to frame the conversation", text: "Board members respond to enforcement data. Lead with the numbers: £186 million in fines, 77 s.166 reviews commissioned since 2019, the FCA publicly naming individuals. Frame resource requests as risk mitigation, not compliance overhead." }
    ]
  },
  {
    n: 3,
    severity: "critical",
    title: "Role downgrading, under-resourcing, and underpayment",
    roles: ["SMF17"],
    body: [
      "Outside the top-tier banks, firms are increasingly hiring younger, less experienced practitioners to fill the SMF17 role, primarily because they are cheaper and the role is not treated with the seniority it demands. Fintechs in particular are paying MLROs between £80,000 and £100,000 for a role that carries criminal liability and requires deep expertise. At established banks, the range sits between £160,000 and £250,000. The gap tells you how seriously each type of firm treats the role.",
      "The FCA has warned that SMF16 and SMF17 applicants who do not commit sufficient time to the role tend to be unsuccessful in the approval process. Starling Bank's enforcement action was caused, in part, by the FCA's finding that the senior management team lacked the required AML skills or experience."
    ],
    tension: null,
    resolutions: [
      { label: "BuildMoat", title: "Reduce the operational burden on the SMF holder", text: "BuildMoat automates the administrative infrastructure that consumes compliance leaders' time: regulatory change tracking, evidence collection, action tracking, and reporting. This does not replace seniority or expertise, but it frees the SMF holder to focus on judgement and oversight rather than document management." },
      { label: "Best practice", title: "Benchmark compensation and seniority against enforcement outcomes", text: "If your firm is paying an SMF17 £85,000 and expecting them to carry criminal liability, the board should understand the risk they are creating: an under-resourced, under-experienced MLRO is the profile that appears most frequently in FCA enforcement actions. The cheapest hire is the most expensive outcome." }
    ]
  },
  {
    n: 4,
    severity: "high",
    title: "Dual-hatting: SMF16 and SMF17 combined into one person",
    roles: ["SMF16", "SMF17"],
    body: [
      "Combining SMF16 and SMF17 into a single position is widely regarded as impractical for any firm beyond the smallest scale. The responsibilities and expertise required for each role are substantial, and merging them leads to insufficient coverage and increased risk of non-compliance. Industry consensus is that this practice is not fit for purpose in the vast majority of firms.",
      "The FCA's enforcement action against Starling Bank noted that from its founding in 2016 until 2022, the firm assigned a single senior manager to both the compliance and anti-money laundering functions. The FCA has been explicit that candidates who cannot commit sufficient time tend to be rejected during the approval process."
    ],
    tension: null,
    resolutions: [
      { label: "BuildMoat", title: "Where dual-hatting is unavoidable, build the infrastructure to support it", text: "If your firm cannot separate the roles, BuildMoat helps the individual manage both accountability streams through a single platform: separate evidence trails for SMF16 and SMF17 obligations, distinct regulatory change pipelines for conduct and financial crime, and clear documentation that demonstrates proportionate attention to both domains." },
      { label: "Best practice", title: "Make the case for separation with evidence", text: "Document the time allocation challenge. Track how many hours per week each function requires. When the numbers demonstrate that one person cannot cover both roles without gaps, that documented evidence becomes the business case for separation. Present it alongside Starling's enforcement outcome as a case study in what under-investment looks like." }
    ]
  },
  {
    n: 5,
    severity: "critical",
    title: "SAR backlogs, volume pressure, and quality erosion",
    roles: ["SMF17"],
    body: [
      "SAR filing volumes have increased dramatically. The average investigation time has expanded from 1.5 days to over 4 days per case due to manual processes, while resources have remained static. Transaction monitoring systems generate large volumes of alerts, and MLROs must prioritise and investigate efficiently to avoid backlogs that create personal criminal exposure.",
      "Common FCA enforcement triggers in this space include: poorly documented SAR decisions, generic or stale policies, training deficits, nominal MLRO arrangements where the MLRO has no genuine oversight of the SAR process, and failure to escalate. Every unfiled or poorly documented SAR is a potential POCA s.330 exposure."
    ],
    tension: null,
    resolutions: [
      { label: "BuildMoat", title: "Automate evidence collection and narrative structure", text: "BuildMoat's Submissions Co-pilot supports SAR preparation by automating evidence gathering from CDD systems, transaction records, and screening tools. It structures the narrative to the six-part format that law enforcement can action, and ensures the MLRO decision record is captured with rationale, sign-off, and cross-references." },
      { label: "BuildMoat", title: "Implement consent clock tracking with automated alerts", text: "For DAML cases, BuildMoat tracks the 7 working day notice period and 31 calendar day moratorium with automated notifications to the MLRO and the business. No missed deadlines. No manual calendar calculations." },
      { label: "Best practice", title: "Run monthly quality assurance on a structured sample", text: "QA 10 to 20% of case files monthly and 100% of high-risk cases using a standardised scorecard. Track quality trends over time. Report results to the board or risk committee quarterly. Systemic quality failures caught early are fixable. Caught by the FCA, they become enforcement actions." }
    ]
  },
  {
    n: 6,
    severity: "critical",
    title: "Evidencing \"reasonable steps\": the documentation gap",
    roles: ["SMF16", "SMF17"],
    body: [
      "Most decisions, challenges, and escalations happen verbally or in email threads. When the FCA asks \"show me your reasonable steps,\" the evidence does not exist in a structured, defensible form. This is the single most common failure pattern across SMF16 and SMF17 enforcement actions.",
      "Consider a scenario where an SMF16 leaves and is replaced. If the new SMF's Statement of Responsibilities is not updated for six months and a compliance failure occurs in that period, the firm faces regulatory censure. But if the governance framework flagged the SoR update delay, escalated it, and documented board oversight, the firm can demonstrate that controls were functioning. That is the difference between evidenced accountability and regulatory failure."
    ],
    tension: {
      label: "The gap that matters",
      text: "The FCA does not require perfection. It requires proportionate, informed, documented action. The word \"documented\" is the one that most firms fail on. If it was not recorded contemporaneously, with a date, a named owner, and a clear outcome, it does not exist for regulatory purposes."
    },
    resolutions: [
      { label: "BuildMoat", title: "Replace manual evidence collection with continuous capture", text: "BuildMoat's Evidence Management agent captures decisions, challenges, exceptions, and follow-up actions in real time, cross-references them, and stores them in a tamper-evident, audit-ready format. The evidence trail is built as you work, not reconstructed after the fact." },
      { label: "BuildMoat", title: "Produce quarterly evidence summaries automatically", text: "BuildMoat generates a quarterly Reasonable Steps Evidence Summary for each SMF holder: key decisions, challenges exercised, exceptions approved, actions tracked, MI reviewed, committees attended, training completed, and emerging risks flagged. Ready for FCA review or s.166 assessment." }
    ]
  },
  {
    n: 7,
    severity: "high",
    title: "Regulatory change overload and horizon scanning",
    roles: ["SMF16"],
    body: [
      "The pace of regulatory change bearing down on SMF16 holders is relentless. Consumer Duty multi-firm reviews. The Economic Crime and Corporate Transparency Act. MLR amendments addressing AI-enabled fraud, sanctions breaches, and proliferation financing. Failure to Prevent Fraud obligations effective from September 2025. HM Treasury's proposed Single Professional Services Supervisor model. FCA sector-specific Regulatory Priority Reports introduced in February 2026. And on the horizon: FCA AI governance guidance expected by end of 2026 and the Mills Review recommendations.",
      "Each of these requires identification, impact assessment, action planning, implementation, and evidence of closure. Most SMF16 holders manage this process with spreadsheets, emails, and institutional memory. That approach breaks down when the volume doubles."
    ],
    tension: null,
    resolutions: [
      { label: "BuildMoat", title: "Automated regulatory intelligence and change pipeline", text: "BuildMoat's Watch agent continuously monitors FCA, PRA, and other regulatory sources for changes relevant to your firm's permissions and business model. New items are automatically captured in a regulatory change register with classification, initial owner assignment, and impact assessment deadline. No more manual horizon scanning." },
      { label: "BuildMoat", title: "Map changes to obligations and owners automatically", text: "BuildMoat's Obligation Mapping agent connects regulatory changes to the firm's existing policy framework and identifies which SMF holders, business units, and controls are affected. The six-stage process from publication to evidenced closure runs on the platform, not in someone's inbox." }
    ]
  },
  {
    n: 8,
    severity: "high",
    title: "Technology competence gap and AI governance",
    roles: ["SMF16", "SMF17"],
    body: [
      "AI tools are entering compliance workflows at pace: transaction monitoring, SAR narrative drafting, CDD screening, customer vulnerability assessment. The FCA expects SMF holders to be able to articulate to regulators how any technology solution deployed within their area facilitates risk identification and mitigation. This requires a level of data and technological competence that many experienced compliance professionals did not develop in their earlier careers.",
      "The Treasury Select Committee's January 2026 report recommended that the FCA publish guidance on what level of assurance is expected from senior managers under SM&CR for harm caused through AI. The FCA has signalled that guidance on audit trails and human-in-the-loop protocols is likely in 2026. SMF holders need frameworks now, not when the guidance arrives."
    ],
    tension: null,
    resolutions: [
      { label: "BuildMoat", title: "Govern AI systems through the same accountability framework", text: "BuildMoat extends its accountability engine to cover AI governance: use case registers, model risk ownership, human oversight classification, audit trails for AI-assisted decisions, and escalation thresholds. The AI governance checklist built into the platform covers all 37 control points across accountability, human oversight, model controls, auditability, data access, and incident response." },
      { label: "Best practice", title: "Invest in targeted technical literacy", text: "SMF holders do not need to become data scientists. They need to understand: what data their AI systems use, how decisions are made, what bias testing has been conducted, who owns the model, and what the fallback process is when the system fails. Targeted training on these five areas, not a generic \"AI fundamentals\" course, is what closes the competence gap." }
    ]
  },
  {
    n: 9,
    severity: "high",
    title: "Talent pipeline and succession fragility",
    roles: ["SMF16", "SMF17"],
    body: [
      "Experienced UK MLROs and financial crime experts are increasingly leaving permanent roles to work as independent contractors and consultants. The motivation is straightforward: they want to reduce their personal liability exposure. The FCA's increasing competency scrutiny means replacement cycles run 6 to 12 months for approval, creating a dangerous gap when an SMF holder departs.",
      "The fit and proper requirements demand sustained professional development. Current expectations include 5 to 7 specialist courses annually covering AML, sanctions, conduct rules, and emerging risks. Finding candidates who meet this bar in a competitive market, at the compensation levels many firms are willing to pay, is a persistent challenge."
    ],
    tension: null,
    resolutions: [
      { label: "BuildMoat", title: "Build institutional knowledge that survives personnel changes", text: "When an SMF holder departs, their evidence trail, decision rationale, challenge records, and ongoing action items should not leave with them. BuildMoat stores the complete accountability record at the firm level, not the individual level. A successor can review the full history of decisions, open actions, and regulatory commitments from day one." },
      { label: "Best practice", title: "Reduce the personal risk that drives talent away", text: "If your firm struggles to attract and retain senior compliance talent, ask why. The answer is almost always some combination of: insufficient authority, inadequate resources, lack of board support, and compensation that does not reflect the liability. Fixing those structural issues is the only sustainable solution to the talent problem." }
    ]
  },
  {
    n: 10,
    severity: "critical",
    title: "FCA scrutiny and enforcement intensity",
    roles: ["SMF16", "SMF17"],
    body: [
      "The FCA has written to firms at least three times since 2021 about weaknesses in their AML systems and controls. It has commissioned 77 financial crime skilled persons reviews since 2019/20, with 23 in a single year. The 2024/25 Annual Report records 37 Final Notices, over £186 million in fines, and five criminal convictions. Financial crime was the leading source of enforcement activity.",
      "The enforcement actions against Starling Bank and Metro Bank were caused, in part, by inexperience and governance failings. The FCA described Starling's senior management team as lacking the required AML skills or experience. These are not abstract regulatory risks. These are career-ending outcomes for the named SMF holders."
    ],
    tension: {
      label: "The trend is clear",
      text: "More scrutiny. More s.166 reviews. More public naming of individuals. More enforcement actions with higher penalties. The FCA's 2025–2030 strategy commits to becoming a \"smarter regulator\" with AI-powered analytics applied to supervisory data. The bar is rising, and it is rising faster than most firms are preparing for."
    },
    resolutions: [
      { label: "BuildMoat", title: "Be supervisor-ready at all times, not just before a visit", text: "BuildMoat's platform maintains your evidence trail, regulatory change register, action log, and accountability map in a permanently supervisor-ready state. When the FCA asks to see your reasonable steps, you produce the evidence pack from the platform, not from a scrambled retrospective assembly." },
      { label: "Best practice", title: "Conduct internal s.166 simulations", text: "Run an annual internal exercise that simulates a skilled person review of your AML framework, regulatory change process, and SM&CR evidence. Identify the gaps before the FCA does. The cost of an internal simulation is a fraction of the cost of an actual s.166 review, and infinitely less than the enforcement action that follows a failed one." }
    ]
  }
];

const matrixRows = [
  { n: 1, title: "Personal criminal and regulatory liability", smf16: "primary", smf17: "primary-double", severity: "critical" },
  { n: 2, title: "Lack of board support and executive buy-in", smf16: "primary", smf17: "primary-double", severity: "critical" },
  { n: 3, title: "Role downgrading and under-resourcing", smf16: "empty", smf17: "primary-double", severity: "critical" },
  { n: 4, title: "Dual-hatting SMF16 and SMF17", smf16: "primary-double", smf17: "primary-double", severity: "high" },
  { n: 5, title: "SAR backlogs, volume, and quality", smf16: "empty", smf17: "primary-double", severity: "critical" },
  { n: 6, title: "Evidencing reasonable steps", smf16: "primary-double", smf17: "primary-double", severity: "critical" },
  { n: 7, title: "Regulatory change overload", smf16: "primary-double", smf17: "primary", severity: "high" },
  { n: 8, title: "Technology and AI competence gap", smf16: "primary", smf17: "primary-double", severity: "high" },
  { n: 9, title: "Talent pipeline and succession", smf16: "primary-double", smf17: "primary-double", severity: "high" },
  { n: 10, title: "FCA enforcement intensity", smf16: "primary", smf17: "primary-double", severity: "critical" }
];

function Dot({ type }: { type: string }) {
  if (type === "empty") return <span className="inline-block w-2 h-2 rounded-full border border-muted-foreground/40" />;
  if (type === "primary-double") return <span className="flex gap-0.5 items-center"><span className="inline-block w-2 h-2 rounded-full bg-foreground" /><span className="inline-block w-2 h-2 rounded-full bg-foreground" /></span>;
  return <span className="inline-block w-2 h-2 rounded-full bg-foreground" />;
}

function SeverityBadge({ severity }: { severity: string }) {
  if (severity === "critical") return <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400">Critical</span>;
  return <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400">High</span>;
}

function RoleTag({ role }: { role: string }) {
  if (role === "SMF16") return <span className="text-[10px] font-semibold tracking-wide px-2 py-0.5 rounded bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">{role}</span>;
  return <span className="text-[10px] font-semibold tracking-wide px-2 py-0.5 rounded bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-300">{role}</span>;
}

function ResolutionTag({ label }: { label: string }) {
  if (label === "BuildMoat") return <span className="inline-block text-[10px] font-semibold tracking-wide px-2 py-0.5 rounded bg-foreground text-background ml-2 align-middle">BuildMoat</span>;
  return <span className="inline-block text-[10px] font-semibold tracking-wide px-2 py-0.5 rounded bg-muted text-muted-foreground ml-2 align-middle">Best practice</span>;
}

export default function AccountabilityGap() {
  const { openDemoModal } = useDemoModal();
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="The AI Accountability Gap — SM&CR, FCA & Regulated AI"
        description="The accountability gap between AI activity and regulatory obligation is growing. Understand what SM&CR requires, where most firms fall short, and how to close it before regulators ask."
        canonical="/guides/accountability-gap"
      />
      <Navigation />

      {/* Hero */}
      <section className="bg-foreground text-background py-20 md:py-28 px-6 md:px-12 text-center">
        <p className="text-xs font-semibold tracking-[0.25em] uppercase text-background/50 mb-7">Reference Guide · SM&CR &amp; Financial Crime</p>
        <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold leading-[1.1] tracking-tight max-w-3xl mx-auto mb-6" data-testid="text-ag-headline">
          The Accountability Gap
        </h1>
        <p className="text-lg md:text-xl text-background/70 max-w-2xl mx-auto leading-relaxed mb-10">
          Why SMF16 and SMF17 holders are structurally exposed, and what closes the gap.
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-4">
          {[
            { num: "£186m", label: "FCA fines 2024/25" },
            { num: "23%", label: "Enforcement increase" },
            { num: "77", label: "s.166 reviews since 2019" },
            { num: "75%", label: "UK FS firms using AI" }
          ].map((s) => (
            <div key={s.num} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-background leading-none">{s.num}</div>
              <div className="text-xs text-background/50 mt-2 leading-snug max-w-[100px]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="px-6 md:px-16 lg:px-20 py-5 border-b border-foreground/10">
        <Link href="/resources">
          <span className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer text-sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Resources
          </span>
        </Link>
      </div>

      {/* Intro */}
      <div className="px-6 md:px-16 lg:px-20 py-14 md:py-16 border-b border-foreground/10">
        <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground leading-relaxed text-base md:text-[1.05rem]">
          <p>
            If you hold SMF16 (Compliance Oversight) or SMF17 (Money Laundering Reporting Officer) in a UK-regulated firm, you carry a weight that most of your colleagues do not fully appreciate. Under SM&amp;CR and POCA, your accountability is personal. Your liability is criminal. And the tools most firms give you to discharge that responsibility have not kept pace with either the regulatory expectation or the operational complexity.
          </p>
          <p>
            This page documents the ten pain points we hear most often from SMF16 and SMF17 holders across banks, insurers, fintechs, and wealth managers. For each one, we describe the reality, explain why it persists, and set out what resolves it - whether that is a BuildMoat platform capability, a structural governance change, or a best-practice approach that any firm can implement.
          </p>
          <p>
            We are not going to pretend that software solves everything. Some of these problems require board-level governance reform. Some require firms to pay for the seniority the role demands. We will be specific about which is which.
          </p>
        </div>
      </div>

      {/* Pain Points */}
      <div className="px-6 md:px-16 lg:px-20">
        <div className="max-w-3xl mx-auto">
          {painPoints.map((p, idx) => (
            <section key={p.n} className={`py-14 ${idx < painPoints.length - 1 ? "border-b border-foreground/10" : ""}`} data-testid={`section-pain-${p.n}`}>

              {/* Header */}
              <div className="flex items-start gap-4 mb-2">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-base font-bold flex-shrink-0 mt-0.5 ${
                  p.severity === "critical"
                    ? "bg-red-50 text-red-600 border-2 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-800"
                    : "bg-amber-50 text-amber-600 border-2 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800"
                }`}>
                  {p.n}
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold leading-snug">{p.title}</h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {p.roles.map(r => <RoleTag key={r} role={r} />)}
                    <SeverityBadge severity={p.severity} />
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed text-[0.97rem]">
                {p.body.map((para, i) => <p key={i}>{para}</p>)}
              </div>

              {/* Tension / Reality box */}
              {p.tension && (
                <div className="mt-6 border-l-4 border-red-500 bg-red-50 dark:bg-red-950/40 rounded-r-lg px-5 py-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-red-600 dark:text-red-400 mb-2">{p.tension.label}</p>
                  <p className="text-sm leading-relaxed text-foreground/80">{p.tension.text}</p>
                </div>
              )}

              {/* Resolution box */}
              <div className="mt-6 bg-muted/40 border border-foreground/10 rounded-lg p-6 md:p-7">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-green-600 dark:text-green-400 mb-4">How to resolve it</p>
                <div className="space-y-0">
                  {p.resolutions.map((r, i) => (
                    <div key={i} className={`py-4 ${i < p.resolutions.length - 1 ? "border-b border-foreground/10" : ""}`}>
                      <h5 className="text-sm font-semibold mb-1.5">
                        {r.title}
                        <ResolutionTag label={r.label} />
                      </h5>
                      <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Summary Matrix */}
      <div className="px-6 md:px-16 lg:px-20 py-14 border-t border-foreground/10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Pain point summary</h2>
          <p className="text-muted-foreground text-sm mb-8">Severity and role applicability across all ten issues.</p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse" data-testid="table-pain-summary">
              <thead>
                <tr className="border-b-2 border-foreground">
                  <th className="text-left py-2.5 px-3 text-[10px] font-semibold tracking-[0.15em] uppercase text-muted-foreground w-8">#</th>
                  <th className="text-left py-2.5 px-3 text-[10px] font-semibold tracking-[0.15em] uppercase text-muted-foreground">Pain point</th>
                  <th className="text-left py-2.5 px-3 text-[10px] font-semibold tracking-[0.15em] uppercase text-muted-foreground">SMF16</th>
                  <th className="text-left py-2.5 px-3 text-[10px] font-semibold tracking-[0.15em] uppercase text-muted-foreground">SMF17</th>
                  <th className="text-left py-2.5 px-3 text-[10px] font-semibold tracking-[0.15em] uppercase text-muted-foreground">Severity</th>
                </tr>
              </thead>
              <tbody>
                {matrixRows.map((row) => (
                  <tr key={row.n} className="border-b border-foreground/10">
                    <td className="py-3 px-3 text-muted-foreground text-sm">{row.n}</td>
                    <td className="py-3 px-3 font-medium text-sm">{row.title}</td>
                    <td className="py-3 px-3"><Dot type={row.smf16} /></td>
                    <td className="py-3 px-3"><Dot type={row.smf17} /></td>
                    <td className="py-3 px-3"><SeverityBadge severity={row.severity} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Where BuildMoat fits callout */}
          <div className="mt-8 bg-foreground text-background rounded-lg p-7 md:p-8">
            <h3 className="text-lg font-bold mb-3">Where BuildMoat fits</h3>
            <p className="text-background/75 text-sm leading-relaxed">
              BuildMoat directly addresses pain points 1, 2, 4, 5, 6, 7, 8, 9, and 10 through its three modules: Regulatory Intelligence (Watch and Obligation Mapping agents), SM&amp;CR Accountability Engine (Evidence Management agent), and Supervisory Submissions Co-pilot (Policy Drafting and Submissions agents). Pain points 2, 3, and 9 also require structural governance and investment changes that no software can substitute for. We are transparent about that distinction because your trust matters more than a sale.
            </p>
          </div>

          {/* Free Resources */}
          <div className="mt-10">
            <h3 className="text-xl font-bold mb-2">Free resources for SMF16 and SMF17 holders</h3>
            <p className="text-muted-foreground text-sm mb-6">Four practical resources that address many of these pain points directly. Each is available behind a free email sign-up.</p>
            <div className="space-y-3">
              {[
                { n: "1", title: "Reasonable Steps Evidence Pack", desc: "Five templates covering decisions, challenge, exceptions, follow-up, and quarterly summaries. Addresses pain points 1, 2, 6, and 10.", href: "/resources" },
                { n: "2", title: "SAR & AML Case File Quality Pack", desc: "Narrative standards, evidence referencing, consent clock tracking, and quality scorecard. Addresses pain points 1, 5, 6, and 10.", href: "/resources" },
                { n: "3", title: "SMF16/SMF17 Regulatory Change Playbook", desc: "Six-stage process from FCA publication to evidenced closure. Addresses pain points 6, 7, and 10.", href: "/resources" },
                { n: "4", title: "AI Governance Checklist for UK Financial Services", desc: "37 controls across 6 domains mapped to SM&CR, Consumer Duty, SYSC, and PRA SS1/23. Addresses pain points 1, 7, 8, and 10.", href: "/resources" }
              ].map((item) => (
                <Link key={item.n} href={item.href}>
                  <div className="flex items-start gap-4 bg-muted/30 border border-foreground/10 rounded-lg p-5 hover-elevate cursor-pointer" data-testid={`link-resource-${item.n}`}>
                    <div className="w-10 h-10 bg-foreground text-background rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">{item.n}</div>
                    <div>
                      <h4 className="text-sm font-semibold mb-1">{item.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-20 bg-foreground text-background text-center">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-5 max-w-2xl mx-auto">
          The accountability infrastructure for UK regulated firms
        </h2>
        <p className="text-background/70 text-lg max-w-xl mx-auto leading-relaxed mb-10">
          BuildMoat turns compliance evidence from a retrospective exercise into a continuous, auditable system. Regulatory intelligence. Accountability mapping. Evidence trails. Built for the SMF holder who refuses to be caught without proof.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="bg-background text-foreground font-medium px-8 group" data-testid="button-ag-cta-primary" onClick={openDemoModal}>
            Book a Conversation
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Link href="/resources">
            <Button size="lg" variant="outline" className="border-background/30 text-background font-medium px-8 bg-transparent" data-testid="button-ag-cta-resources">
              Download free resources
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
