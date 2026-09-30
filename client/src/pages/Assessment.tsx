import { useState, useEffect, useRef } from "react";
import { scrollToDemo } from "@/lib/scrollToDemo";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Brain, Settings, Shield, TrendingUp, ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";

// ─── Brand colors ───
const NAVY = "#081B2F";
const CHARCOAL = "#0F2438";
const CONCRETE = "#F3F4F7";
const STEEL = "#C4CCD8";
const GREY = "#6B7280";

// ─── Types ───
type Phase = 0 | 1 | 2 | 3;

interface Option { text: string; score: number; }
interface Question { text: string; isKnowledgeCheck: boolean; options: Option[]; }
interface SectionDef { id: string; name: string; icon: typeof Brain; questions: Question[]; }

// ─── Sections & Questions ───
const sections: SectionDef[] = [
  {
    id: "literacy", name: "AI Literacy", icon: Brain,
    questions: [
      {
        text: "Which of these best describes what a Large Language Model (LLM) does?",
        isKnowledgeCheck: true,
        options: [
          { text: "It stores a database of facts and retrieves correct answers", score: 1 },
          { text: "It predicts the next most likely token in a sequence based on patterns learned from training data", score: 4 },
          { text: "It searches the internet in real time to find answers", score: 0 },
          { text: "It follows a set of programmed rules to generate responses", score: 1 },
        ],
      },
      {
        text: "If a colleague asked you what 'hallucination' means in an AI context, could you explain it clearly?",
        isKnowledgeCheck: false,
        options: [
          { text: "I have not heard this term before", score: 0 },
          { text: "I have a vague sense but could not explain it confidently", score: 1 },
          { text: "I could explain it but not why it matters for compliance", score: 2 },
          { text: "I could explain it and articulate why it creates regulatory risk", score: 4 },
        ],
      },
      {
        text: "How frequently have you used AI tools (Claude, ChatGPT, Copilot, Gemini) for work tasks in the last 3 months?",
        isKnowledgeCheck: false,
        options: [
          { text: "Never", score: 0 },
          { text: "A few times, out of curiosity", score: 1 },
          { text: "Weekly, for specific tasks like drafting or research", score: 3 },
          { text: "Daily, as part of my regular workflow", score: 4 },
        ],
      },
      {
        text: "What is 'retrieval-augmented generation' (RAG)?",
        isKnowledgeCheck: true,
        options: [
          { text: "An AI model that generates images from text descriptions", score: 0 },
          { text: "A technique that grounds LLM responses in specific documents or data to reduce hallucination", score: 4 },
          { text: "A method for training AI models on proprietary data", score: 1 },
          { text: "I have not encountered this term", score: 0 },
        ],
      },
    ],
  },
  {
    id: "role", name: "AI in Your Role", icon: Settings,
    questions: [
      {
        text: "Can you identify specific tasks in your current role where AI could assist or already assists?",
        isKnowledgeCheck: false,
        options: [
          { text: "No, I have not thought about this", score: 0 },
          { text: "I can think of 1-2 tasks but have not acted on it", score: 1 },
          { text: "I can identify 3+ tasks and have experimented with AI for some", score: 3 },
          { text: "I have mapped my role against AI capabilities and actively use AI for multiple tasks", score: 4 },
        ],
      },
      {
        text: "Has your firm deployed any AI or machine learning tools in your compliance, risk, or governance function?",
        isKnowledgeCheck: false,
        options: [
          { text: "I do not know", score: 0 },
          { text: "No, not that I am aware of", score: 1 },
          { text: "Yes, but I am not involved in their oversight or governance", score: 2 },
          { text: "Yes, and I have a role in overseeing, validating, or governing their use", score: 4 },
        ],
      },
      {
        text: "Does your firm have a policy on using AI tools (including generative AI) in your function?",
        isKnowledgeCheck: false,
        options: [
          { text: "I do not know if one exists", score: 0 },
          { text: "I believe there is one but I have not read it", score: 1 },
          { text: "I have read it and understand the restrictions", score: 3 },
          { text: "I helped draft or review it", score: 4 },
        ],
      },
      {
        text: "Have you ever validated, challenged, or documented a review of an AI-generated output in a professional context?",
        isKnowledgeCheck: false,
        options: [
          { text: "No, I have not done this", score: 0 },
          { text: "I have informally checked AI outputs but not documented it", score: 1 },
          { text: "I have reviewed AI outputs and noted errors or limitations", score: 3 },
          { text: "I have a systematic approach to validating AI outputs and documenting my review", score: 4 },
        ],
      },
    ],
  },
  {
    id: "risk", name: "AI Risk Awareness", icon: Shield,
    questions: [
      {
        text: "Which of these is NOT a risk specific to using AI in financial services?",
        isKnowledgeCheck: true,
        options: [
          { text: "Model bias leading to discriminatory lending decisions", score: 0 },
          { text: "AI systems exceeding their allocated cloud computing budget", score: 4 },
          { text: "Hallucinated regulatory citations in AI-drafted compliance reports", score: 0 },
          { text: "Lack of explainability in automated decisions affecting consumers", score: 0 },
        ],
      },
      {
        text: "Under the SM&CR framework, can a Senior Manager delegate personal accountability to an AI system?",
        isKnowledgeCheck: true,
        options: [
          { text: "Yes, if the AI system is validated and approved by the regulator", score: 0 },
          { text: "Yes, if there is a documented audit trail", score: 0 },
          { text: "No. Personal accountability cannot be delegated to software under SM&CR", score: 4 },
          { text: "I am not sure how SM&CR applies to AI", score: 1 },
        ],
      },
      {
        text: "How familiar are you with the EU AI Act and its risk classification framework?",
        isKnowledgeCheck: false,
        options: [
          { text: "I have not heard of it", score: 0 },
          { text: "I know it exists but have not read any detail", score: 1 },
          { text: "I understand the four risk tiers and can identify which AI uses would be classified as high-risk", score: 3 },
          { text: "I could assess my firm's AI deployments against the Act's requirements and identify compliance gaps", score: 4 },
        ],
      },
      {
        text: "Could you draft a risk assessment for an AI tool being deployed in your team?",
        isKnowledgeCheck: false,
        options: [
          { text: "No, I would not know where to start", score: 0 },
          { text: "I could write a general risk assessment but not one specific to AI risks", score: 1 },
          { text: "I could draft one covering key AI risks like bias, explainability, and data quality", score: 3 },
          { text: "I have done this before and could do it again, including mapping to SM&CR accountability", score: 4 },
        ],
      },
    ],
  },
  {
    id: "career", name: "Career Positioning", icon: TrendingUp,
    questions: [
      {
        text: "Does your CV or LinkedIn profile mention AI, machine learning, or AI governance in any capacity?",
        isKnowledgeCheck: false,
        options: [
          { text: "No, not at all", score: 0 },
          { text: "I mention 'digital transformation' or similar but nothing AI-specific", score: 1 },
          { text: "I mention AI tools or AI awareness", score: 2 },
          { text: "I specifically position AI governance, AI risk, or AI oversight as a skill area", score: 4 },
        ],
      },
      {
        text: "Have you completed any AI-related training, certification, or structured learning in the last 12 months?",
        isKnowledgeCheck: false,
        options: [
          { text: "No", score: 0 },
          { text: "I have watched some videos or read articles but nothing structured", score: 1 },
          { text: "I have completed at least one structured course (online or in-person)", score: 3 },
          { text: "I have completed a formal certification (ISO 42001, AI-related GARP module, or equivalent)", score: 4 },
        ],
      },
      {
        text: "If asked about AI governance in a job interview tomorrow, how would you perform?",
        isKnowledgeCheck: false,
        options: [
          { text: "I would struggle to say anything meaningful", score: 0 },
          { text: "I could talk at a high level but lack specific examples or depth", score: 1 },
          { text: "I could discuss frameworks, risks, and examples from my own experience", score: 3 },
          { text: "I could lead the conversation, reference specific regulatory requirements, and describe governance work I have done", score: 4 },
        ],
      },
      {
        text: "Do you have a deliberate plan for developing AI-related skills over the next 12 months?",
        isKnowledgeCheck: false,
        options: [
          { text: "No, I have not thought about it", score: 0 },
          { text: "I intend to learn more but have no specific plan", score: 1 },
          { text: "I have identified what I need to learn but have not started", score: 2 },
          { text: "I have a plan with specific milestones, courses, and timelines", score: 4 },
        ],
      },
    ],
  },
];

const allQuestions = sections.flatMap(s => s.questions);

// ─── Scoring helpers ───
function calcSectionScore(idx: number, answers: number[]): number {
  const sum = answers.slice(idx * 4, idx * 4 + 4).reduce((a, b) => a + b, 0);
  return Math.round((sum / 16) * 100);
}

function calcTotalScore(answers: number[]): number {
  const scores = [0, 1, 2, 3].map(i => calcSectionScore(i, answers));
  return Math.round(scores.reduce((a, b) => a + b, 0) / 4);
}

// ─── Tier helpers ───
type Tier = "AI-Ready" | "Competent" | "Aware" | "Unaware";

function getTier(score: number): Tier {
  if (score >= 80) return "AI-Ready";
  if (score >= 55) return "Competent";
  if (score >= 30) return "Aware";
  return "Unaware";
}

const TIER_STYLE: Record<Tier, { bg: string; color: string; text: string }> = {
  "AI-Ready":  { bg: "#e6f4ea", color: "#1a7431", text: "AI-Ready" },
  "Competent": { bg: "#e8f0fa", color: "#1a5276", text: "Competent" },
  "Aware":     { bg: "#fef3e2", color: "#9a6700", text: "Aware" },
  "Unaware":   { bg: "#fef2f2", color: "#b91c1c", text: "Unaware" },
};

const TIER_DESCRIPTIONS: Record<Tier, string> = {
  "AI-Ready":  "You are in the top tier. You have the literacy, the awareness, and the positioning to lead AI governance in your organisation. Your focus now should be on visibility, thought leadership, and deepening your specialism.",
  "Competent": "You have a solid foundation. You understand AI concepts, you are aware of the risks, and you have started positioning yourself. But there are gaps between your awareness and your ability to demonstrate expertise in a hiring or promotion context.",
  "Aware":     "You know AI is changing your field but you have not yet taken structured action. You may use AI tools occasionally but lack the governance vocabulary, risk awareness, and career positioning to differentiate yourself in the market.",
  "Unaware":   "You are at significant career risk. AI is already transforming GRC functions in UK financial services and you have not started adapting. This is not a criticism of your competence in traditional GRC. It is a factual assessment of your readiness for where the field is heading.",
};

const TIER_PRODUCTS: Record<Tier, { name: string; price: string; cta: string }> = {
  "AI-Ready":  { name: "AI-Proof Your GRC Career Course", price: "£299", cta: "The AI-Proof Your GRC Career Course is designed for professionals at your level who want to formalise their expertise and build market authority." },
  "Competent": { name: "AI-Proof Your GRC Career Playbook", price: "£39",  cta: "The AI-Proof Your GRC Career Playbook gives you the structured 12-month plan and practical tools to close these gaps and move into the AI-Ready tier." },
  "Aware":     { name: "AI Literacy Toolkit", price: "£19",  cta: "Start with the AI Literacy Toolkit to build your foundation, then progress to the Playbook for your career strategy." },
  "Unaware":   { name: "AI Literacy Toolkit", price: "£19",  cta: "The AI Literacy Toolkit is your starting point. It gives you the essential knowledge and practical tools to move from Unaware to Aware within 90 days." },
};

const GAP_ADVICE: Record<string, string> = {
  literacy: "Your AI literacy needs attention. You should build foundational understanding of how AI systems work, including LLMs, hallucination risks, and prompt engineering. Start with a structured course and begin using AI tools daily.",
  role:     "AI is not yet integrated into your daily work. Start by identifying 3 tasks AI could assist with this week, and experiment with using Claude or ChatGPT for regulatory research, policy drafting, or report summarisation.",
  risk:     "Your AI risk awareness is a gap. You need to understand how AI-specific risks (bias, explainability, accountability) map to existing regulatory frameworks like SM&CR and the EU AI Act. This is essential for your credibility.",
  career:   "Your career positioning does not reflect AI capability. Update your CV and LinkedIn profile, complete at least one AI-related certification, and develop your positioning statement for the AI + GRC intersection.",
};

// ─── Bar color by score ───
function barColor(pct: number): string {
  if (pct >= 75) return "#1a7431";
  if (pct >= 50) return "#1a5276";
  if (pct >= 25) return "#9a6700";
  return "#b91c1c";
}

// ─── Radar SVG ───
function RadarChart({ scores }: { scores: number[] }) {
  const cx = 160, cy = 160, r = 110;
  const angles = [-90, 0, 90, 180];
  const labels = ["AI Literacy", "AI in Role", "AI Risk", "Career"];

  function pt(angle: number, value: number) {
    const rad = (angle * Math.PI) / 180;
    const d = r * (value / 100);
    return { x: cx + d * Math.cos(rad), y: cy + d * Math.sin(rad) };
  }

  const gridLevels = [25, 50, 75, 100];
  const dataPoints = scores.map((s, i) => pt(angles[i], s));
  const polygon = dataPoints.map(p => `${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox="0 0 320 320" className="w-full max-w-xs mx-auto">
      {/* Grid */}
      {gridLevels.map(lvl => {
        const pts = angles.map(a => pt(a, lvl));
        return (
          <polygon
            key={lvl}
            points={pts.map(p => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke={STEEL}
            strokeWidth="1"
          />
        );
      })}
      {/* Axes */}
      {angles.map((angle, i) => {
        const end = pt(angle, 100);
        return <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke={STEEL} strokeWidth="1" />;
      })}
      {/* Data area */}
      <polygon points={polygon} fill="#1a5276" fillOpacity="0.15" stroke="#1a5276" strokeWidth="2" />
      {/* Data points */}
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="5" fill="#1a5276" />
      ))}
      {/* Labels */}
      {angles.map((angle, i) => {
        const labelPt = pt(angle, 115);
        const anchor = i === 1 ? "start" : i === 3 ? "end" : "middle";
        const dy = i === 0 ? -8 : i === 2 ? 16 : 4;
        return (
          <text
            key={i}
            x={labelPt.x}
            y={labelPt.y + dy}
            textAnchor={anchor}
            fontSize="11"
            fill={GREY}
            fontFamily="Inter, sans-serif"
          >
            {labels[i]} ({scores[i]}%)
          </text>
        );
      })}
    </svg>
  );
}

// ─── Main Component ───
export default function Assessment() {
  const [phase, setPhase] = useState<Phase>(0);
  const [answers, setAnswers] = useState<number[]>(Array(16).fill(-1));
  const [currentQ, setCurrentQ] = useState(0);
  const [visible, setVisible] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [hoveredOption, setHoveredOption] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const sectionIdx = Math.floor(currentQ / 4);
  const questionInSection = currentQ % 4;
  const section = sections[sectionIdx];
  const question = allQuestions[currentQ];
  const progress = ((currentQ) / 16) * 100;

  // Derived results (computed after answers are complete)
  const sectionScores = [0, 1, 2, 3].map(i => calcSectionScore(i, answers));
  const totalScore = calcTotalScore(answers);
  const tier = getTier(totalScore);
  const tierStyle = TIER_STYLE[tier];
  const product = TIER_PRODUCTS[tier];

  const gaps = [0, 1, 2, 3]
    .map(i => ({ idx: i, score: sectionScores[i], id: sections[i].id, name: sections[i].name, icon: sections[i].icon }))
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  function transition(fn: () => void) {
    setVisible(false);
    setTimeout(() => {
      fn();
      setSelectedOption(null);
      setHoveredOption(null);
      setVisible(true);
    }, 300);
  }

  function handleAnswer(score: number, optionIdx: number) {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const newAnswers = [...answers];
    newAnswers[currentQ] = score;
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQ < 15) {
        transition(() => setCurrentQ(currentQ + 1));
      } else {
        transition(() => setPhase(2));
      }
    }, 400);
  }

  function handlePrev() {
    if (currentQ === 0) return;
    transition(() => setCurrentQ(currentQ - 1));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPhase(3);

    // Fire API in background - do not block
    const payload = {
      name,
      email,
      role,
      totalScore,
      tier,
      sectionScores: {
        literacy: sectionScores[0],
        role: sectionScores[1],
        risk: sectionScores[2],
        career: sectionScores[3],
      },
    };

    fetch("/api/assessment-submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(err => console.error("Assessment submit error:", err));
  }

  useEffect(() => {
    if (phase === 3 && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [phase]);

  // ─── Phase 0: Landing ───
  if (phase === 0) {
    return (
      <div className="dark-grid-surface min-h-screen" style={{ backgroundColor: CHARCOAL }}>
        <SEO
          title="Self-Assessment | Evidencing AI Accountability"
          description="Assess your firm's AI accountability posture against SM&CR and FCA obligations. Free self-assessment to identify gaps in your AI governance, oversight, and evidence trails."
          canonical="/assessment"
        />
        <Navigation />
        <div className="max-w-2xl mx-auto px-6 pt-32 pb-20 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-5" style={{ color: STEEL }}>AI Readiness Assessment</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-5">
            How ready are you for AI in financial services?
          </h1>
          <p className="text-lg leading-relaxed mb-14" style={{ color: STEEL }}>
            Take the 5-minute assessment. Get your personalised AI Readiness Score across four dimensions and find out where you stand compared to your peers.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {sections.map(s => (
              <div key={s.id} className="rounded-lg p-5 text-left border" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(196,204,216,0.15)" }}>
                <div className="flex items-center gap-3 mb-2">
                  <s.icon className="w-5 h-5" style={{ color: STEEL }} />
                  <span className="text-sm font-semibold text-white">{s.name}</span>
                </div>
                <p className="text-xs" style={{ color: STEEL }}>4 questions</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => setPhase(1)}
            className="w-full py-4 text-base font-semibold rounded-md mb-4 transition-opacity hover:opacity-90"
            style={{ background: "white", color: NAVY }}
            data-testid="button-start-assessment"
          >
            Start assessment
          </button>
          <p className="text-xs" style={{ color: GREY }}>Takes approximately 5 minutes. Your results are private.</p>
        </div>
      </div>
    );
  }

  // ─── Phase 1: Quiz ───
  if (phase === 1) {
    return (
      <div className="min-h-screen bg-white">
        {/* Progress bar */}
        <div className="fixed top-0 left-0 right-0 z-50 h-1" style={{ background: CONCRETE }}>
          <div
            className="h-full transition-all duration-500"
            style={{ width: `${progress}%`, background: NAVY }}
          />
        </div>

        {/* Header */}
        <div className="sticky top-1 bg-white border-b z-40 px-6 py-4">
          <div className="max-w-2xl mx-auto flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <section.icon className="w-4 h-4" style={{ color: GREY }} />
              <span className="text-sm font-semibold" style={{ color: NAVY }}>{section.name}</span>
              <span className="text-sm" style={{ color: GREY }}>- Question {questionInSection + 1} of 4</span>
            </div>
            <span className="text-xs font-medium px-3 py-1 rounded-full" style={{ background: CONCRETE, color: GREY }}>
              {currentQ + 1} / 16
            </span>
          </div>
        </div>

        {/* Question */}
        <div className="max-w-2xl mx-auto px-6 pt-12 pb-20">
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(-10px)",
              transition: "opacity 300ms ease, transform 300ms ease",
            }}
          >
            {question.isKnowledgeCheck && (
              <span
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-5"
                style={{ background: "#e8f0fa", color: "#1a5276" }}
              >
                Knowledge check
              </span>
            )}
            <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-snug" style={{ color: NAVY }}>
              {question.text}
            </h2>

            <div className="space-y-3">
              {question.options.map((opt, i) => {
                const isSelected = selectedOption === i;
                const isOtherSelected = selectedOption !== null && !isSelected;
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(opt.score, i)}
                    onMouseEnter={() => setHoveredOption(i)}
                    onMouseLeave={() => setHoveredOption(null)}
                    disabled={selectedOption !== null}
                    className="w-full text-left rounded-lg px-5 py-4 text-sm leading-relaxed transition-all duration-150"
                    style={{
                      border: isSelected ? `1.5px solid ${NAVY}` : `1.5px solid ${hoveredOption === i && !isOtherSelected ? NAVY : STEEL}`,
                      background: isSelected ? NAVY : hoveredOption === i && !isOtherSelected ? CONCRETE : "white",
                      color: isSelected ? "white" : isOtherSelected ? GREY : NAVY,
                      opacity: isOtherSelected ? 0.5 : 1,
                      cursor: selectedOption !== null ? "default" : "pointer",
                    }}
                    data-testid={`option-${i}`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>

            {currentQ > 0 && (
              <button
                onClick={handlePrev}
                className="mt-8 flex items-center gap-1 text-sm transition-opacity hover:opacity-60"
                style={{ color: GREY }}
                data-testid="button-prev-question"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous question
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── Phase 2: Email capture ───
  if (phase === 2) {
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    return (
      <div className="dark-grid-surface min-h-screen flex items-center justify-center px-6 py-20" style={{ backgroundColor: CHARCOAL }}>
        <div className="max-w-md w-full">
          <div className="mb-2 flex justify-center">
            <CheckCircle className="w-10 h-10 text-white/40" />
          </div>
          <h2 className="text-3xl font-bold text-white text-center mb-3 mt-4">Your AI Readiness Score is ready</h2>
          <p className="text-base text-center mb-10 leading-relaxed" style={{ color: STEEL }}>
            Enter your details below to see your personalised results, including your score across all four dimensions, your biggest gaps, and your recommended next step.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label htmlFor="assessment-capture-name" className="sr-only">Your name</label>
            <input
              id="assessment-capture-name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-4 py-3 text-sm rounded-md outline-none"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(196,204,216,0.2)", color: "white" }}
              data-testid="input-capture-name"
            />
            <label htmlFor="assessment-capture-email" className="sr-only">Work email address</label>
            <input
              id="assessment-capture-email"
              type="email"
              required
              placeholder="Work email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 text-sm rounded-md outline-none"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(196,204,216,0.2)", color: "white" }}
              data-testid="input-capture-email"
            />
            <label htmlFor="assessment-capture-role" className="sr-only">Your role</label>
            <input
              id="assessment-capture-role"
              type="text"
              placeholder="Your role (e.g. Compliance Manager)"
              value={role}
              onChange={e => setRole(e.target.value)}
              className="w-full px-4 py-3 text-sm rounded-md outline-none"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(196,204,216,0.2)", color: "white" }}
              data-testid="input-capture-role"
            />
            <button
              type="submit"
              disabled={!emailValid}
              className="w-full py-4 text-base font-semibold rounded-md transition-opacity"
              style={{
                background: "white",
                color: NAVY,
                opacity: emailValid ? 1 : 0.5,
                cursor: emailValid ? "pointer" : "not-allowed",
              }}
              data-testid="button-see-results"
            >
              See my results
            </button>
            <p className="text-xs text-center" style={{ color: GREY }}>
              We will send your full results report to this email. No spam. Unsubscribe any time.
            </p>
          </form>
        </div>
      </div>
    );
  }

  // ─── Phase 3: Results ───
  return (
    <div ref={resultsRef}>
      {/* Score header */}
      <div className="dark-grid-surface px-6 py-16 text-center" style={{ backgroundColor: CHARCOAL }}>
        <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-6" style={{ color: STEEL }}>
          BuildMoat AI Readiness Assessment
        </p>
        <div className="text-7xl font-bold text-white mb-2" style={{ lineHeight: 1 }}>{totalScore}</div>
        <p className="text-sm mb-5" style={{ color: STEEL }}>out of 100</p>
        <span
          className="inline-block text-sm font-semibold px-5 py-2 rounded-full mb-4"
          style={{ background: tierStyle.bg, color: tierStyle.color }}
        >
          {tierStyle.text}
        </span>
        {name && <p className="text-base mt-2" style={{ color: STEEL }}>{name}</p>}
      </div>

      <div className="bg-white px-6 py-14">
        <div className="max-w-5xl mx-auto">

          {/* Radar + breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase mb-6" style={{ color: GREY }}>Score breakdown</p>
              <RadarChart scores={sectionScores} />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase mb-6" style={{ color: GREY }}>Section scores</p>
              <div className="space-y-5">
                {sections.map((s, i) => (
                  <div key={s.id}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <s.icon className="w-4 h-4" style={{ color: GREY }} />
                        <span className="text-sm font-medium" style={{ color: NAVY }}>{s.name}</span>
                      </div>
                      <span className="text-sm font-semibold" style={{ color: barColor(sectionScores[i]) }}>{sectionScores[i]}%</span>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: CONCRETE }}>
                      <div
                        className="h-2 rounded-full transition-all duration-700"
                        style={{ width: `${sectionScores[i]}%`, background: barColor(sectionScores[i]) }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tier summary */}
          <div
            className="rounded-lg p-7 mb-10 border"
            style={{ background: tierStyle.bg, borderColor: tierStyle.color + "33" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.1em] mb-3" style={{ color: tierStyle.color }}>What your score means</p>
            <p className="text-sm leading-relaxed" style={{ color: NAVY }}>{TIER_DESCRIPTIONS[tier]}</p>
          </div>

          {/* 3 Biggest gaps */}
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase mb-6" style={{ color: GREY }}>Your 3 biggest gaps</p>
            <div className="space-y-4">
              {gaps.map((gap, rank) => (
                <div
                  key={gap.id}
                  className="rounded-lg p-6 border-l-4"
                  style={{
                    background: CONCRETE,
                    borderLeftColor: gap.score < 30 ? "#b91c1c" : "#9a6700",
                    border: `1px solid ${STEEL}`,
                    borderLeft: `4px solid ${gap.score < 30 ? "#b91c1c" : "#9a6700"}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold" style={{ color: GREY }}>{rank + 1}.</span>
                      <gap.icon className="w-4 h-4" style={{ color: GREY }} />
                      <span className="text-sm font-semibold" style={{ color: NAVY }}>{gap.name}</span>
                    </div>
                    <span className="text-sm font-semibold" style={{ color: barColor(gap.score) }}>{gap.score}%</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: GREY }}>{GAP_ADVICE[gap.id]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended next step */}
          <div className="rounded-lg p-8 mb-10" style={{ background: NAVY }}>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase mb-4 text-white/50">Recommended next step</p>
            <h3 className="text-2xl font-bold text-white mb-3">{product.name}</h3>
            <p className="text-sm leading-relaxed mb-7 text-white/65">{product.cta}</p>
            <div className="flex flex-wrap gap-3">
              <button
                className="px-6 py-3 text-sm font-semibold rounded-md transition-opacity hover:opacity-90"
                style={{ background: "white", color: NAVY }}
                data-testid="button-get-product"
                onClick={scrollToDemo}
              >
                Get the {product.name} - {product.price}
              </button>
              <button
                className="px-6 py-3 text-sm font-semibold rounded-md transition-opacity hover:opacity-80"
                style={{ background: "transparent", color: "white", border: `1px solid ${STEEL}` }}
                data-testid="button-book-review-results"
                onClick={scrollToDemo}
              >
                Book accountability review (free)
              </button>
            </div>
          </div>

          {/* Peer comparison */}
          <div className="rounded-lg p-7 mb-14" style={{ background: CONCRETE, border: `1px solid ${STEEL}` }}>
            <p className="text-base font-semibold mb-3" style={{ color: NAVY }}>How you compare</p>
            <p className="text-sm leading-relaxed" style={{ color: GREY }}>
              Based on industry data, only 14% of GRC professionals have integrated AI into their frameworks. If you scored above 55, you are already ahead of the majority of your peers. But 'ahead of the majority' is not the same as 'ready.' The firms hiring for AI governance roles are looking for candidates in the 80+ range.
            </p>
          </div>

          {/* Retake */}
          <div className="text-center mb-4">
            <button
              onClick={() => { setPhase(0); setAnswers(Array(16).fill(-1)); setCurrentQ(0); setName(""); setEmail(""); setRole(""); }}
              className="text-sm underline transition-opacity hover:opacity-60"
              style={{ color: GREY }}
              data-testid="button-retake"
            >
              Retake the assessment
            </button>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="py-10 text-center border-t" style={{ borderColor: STEEL }}>
        <p className="text-sm font-semibold mb-1" style={{ color: NAVY }}>BuildMoat</p>
        <p className="text-xs" style={{ color: GREY }}>buildmoat.co.uk - The Adoption Gap Newsletter</p>
      </div>
    </div>
  );
}
