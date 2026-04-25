import { useState } from "react";
import { useParams, Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ShoppingCart, Loader2, Check, Brain, BookOpen, TrendingUp, FileText, Users, Target, Zap, Shield, Clock, Bell, Briefcase, Search, UserCog, Scale } from "lucide-react";
import NotFound from "@/pages/not-found";
import WaitlistModal from "@/components/WaitlistModal";

interface ProductSection {
  heading: string;
  items: string[];
}

interface Product {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  comingSoon?: boolean;
  eyebrow: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  audience: string[];
  whatsInside: ProductSection[];
  outcomes: string[];
  format: string;
  length: string;
}

const products: Record<string, Product> = {
  "ai-literacy-toolkit": {
    id: "ai-literacy-toolkit",
    title: "AI Literacy Toolkit",
    subtitle: "Essential AI Knowledge for GRC Professionals in UK Financial Services",
    price: "£49",
    originalPrice: "£69",
    eyebrow: "PREMIUM RESOURCE",
    tagline: "Practical AI fluency for regulated financial services professionals, without technical jargon or reckless shortcuts.",
    description:
      "You work in compliance, risk, AML, financial crime, controls, or operations. AI tools are entering your world whether you invited them or not. This toolkit gives you the vocabulary, frameworks, and practical prompts to engage with AI on your terms, safely and credibly within a regulated environment.",
    icon: Brain,
    audience: [
      "Compliance analysts, AML specialists, and financial crime investigators",
      "Risk managers and controls professionals in regulated firms",
      "Governance officers and operations professionals in financial services",
      "Anyone in the first or second line of defence who needs to understand AI as a user and risk-aware practitioner",
      "SMF holders with AI systems in their accountability scope",
    ],
    whatsInside: [
      {
        heading: "Stage 1: Understand",
        items: [
          "The AI Jargon Buster: 60 essential AI terms explained in plain English with financial services context",
          "AI Safe-Use Principles for Financial Services: 8 principles for using AI responsibly in a regulated environment",
          "The Traffic Light Use-Case Framework: assess whether an AI use case is low, medium, or high risk",
        ],
      },
      {
        heading: "Stage 2: Apply",
        items: [
          "The AI Prompt Library for GRC Professionals: 60 tested, role-specific prompts across compliance, AML, risk, financial crime, and controls",
          "The Output Validation Checklist: a repeatable checklist for verifying every AI output before you use it",
          "The AI Pilot Proposal Template: a ready-made template for proposing a safe AI use case to your manager or team",
        ],
      },
      {
        heading: "Stage 3: Grow",
        items: [
          "The AI Literacy Self-Assessment: score yourself honestly and identify your priority gaps",
          "The Personal AI Upskilling Roadmap: a 30/90-day plan to build AI fluency into your working week",
          "The 'How to Talk About AI' Cheat Sheet: practical language for interviews, performance reviews, and conversations with your manager",
          "The Quick Reference Card: a one-page summary of everything that matters most",
        ],
      },
    ],
    outcomes: [
      "A working AI vocabulary you can use in meetings, vendor reviews, and regulatory conversations",
      "Confidence to use AI tools safely without breaching data protection or firm policy",
      "60 ready-to-use prompts mapped to your specific function and role",
      "A personal upskilling plan with clear 30 and 90-day milestones",
      "The language to talk about AI competently in interviews and performance reviews",
    ],
    format: "PDF, immediate download after purchase",
    length: "Full toolkit with 10 components across 3 stages",
  },

  "grc-career-playbook": {
    id: "grc-career-playbook",
    title: "AI-Proof Your GRC Career Playbook",
    subtitle: "Your 12-Month Plan to Close the AI Gap",
    price: "£29",
    originalPrice: "£49",
    eyebrow: "PREMIUM RESOURCE",
    tagline: "The structured plan for GRC professionals who don't want to be left behind.",
    description:
      "The AI gap in GRC is widening fast. Professionals who close it in the next 12 months will define the next generation of senior roles. Those who don't will spend the next decade defending why they didn't. This playbook is a concrete, week-by-week plan for closing that gap, built around your current role, not a generic career guide.",
    icon: BookOpen,
    audience: [
      "Mid-senior GRC professionals who know AI is changing their field but aren't sure where to start",
      "Compliance managers who want to move into AI governance roles",
      "Risk professionals preparing for SM&CR accountability in AI-adjacent areas",
      "Anyone who has read about AI literacy but hasn't turned it into a career strategy",
    ],
    whatsInside: [
      {
        heading: "Part 1: Where You Are Now",
        items: [
          "The AI Readiness Spectrum for GRC professionals",
          "Self-assessment: your current AI knowledge, exposure, and positioning",
          "The four roles that are emerging in AI-era financial services compliance",
          "What the AI-Ready tier actually looks like, with real role examples",
        ],
      },
      {
        heading: "Part 2: The 12-Month Plan",
        items: [
          "Months 1–3: Build the foundation (literacy, vocabulary, internal visibility)",
          "Months 4–6: Develop the skills (governance frameworks, vendor assessment, evidence creation)",
          "Months 7–9: Build the portfolio (projects, credentials, external presence)",
          "Months 10–12: Position for the next role (job search strategy, interview preparation, salary negotiation)",
        ],
      },
      {
        heading: "Part 3: Tools and Templates",
        items: [
          "AI Skills Gap tracker, map your current state against role requirements",
          "Portfolio project ideas, AI governance work you can do inside your current firm",
          "LinkedIn positioning guide, how to signal AI expertise without overclaiming",
          "Learning resource library, curated by role and time commitment",
          "Monthly review template, keep the plan live and adjusted to real progress",
        ],
      },
      {
        heading: "Part 4: The Career Positioning Strategy",
        items: [
          "How to make your AI work visible to senior leadership",
          "Building credibility with technical teams when you're not technical",
          "The credentials worth pursuing, and the ones that won't move the needle",
          "How to use regulatory change as a career opportunity",
        ],
      },
    ],
    outcomes: [
      "A clear 12-month roadmap with monthly milestones and weekly focus areas",
      "A skills gap assessment tied to real AI governance roles",
      "A portfolio of work that demonstrates AI expertise to future employers",
      "A positioning strategy that works on LinkedIn, in job applications, and in interviews",
      "Confidence that you're moving toward the right roles, not just staying busy",
    ],
    format: "PDF, immediate download after purchase",
    length: "Approx. 90 pages with embedded worksheets",
  },

  "grc-career-course": {
    id: "grc-career-course",
    title: "AI-Proof Your GRC Career Course",
    subtitle: "Formalise Your AI Expertise and Build Market Authority",
    price: "£299",
    eyebrow: "PREMIUM COURSE",
    tagline: "For GRC professionals who want to lead in the AI era, not just survive it.",
    description:
      "This is the comprehensive programme for experienced GRC professionals who want to move beyond literacy into genuine market authority. It covers AI governance frameworks, the regulatory landscape, senior-level positioning, and how to build the kind of external credibility that creates options: better roles, advisory work, speaking opportunities, and consulting mandates.",
    icon: TrendingUp,
    audience: [
      "Senior GRC professionals (7+ years) aiming for Director or MD-level roles",
      "SMF16/SMF17 holders who want to lead AI governance at their firm",
      "Compliance and risk leaders building out AI governance functions",
      "GRC professionals exploring advisory or consulting careers in AI governance",
      "Heads of Department who want to position their team as AI-ready",
    ],
    whatsInside: [
      {
        heading: "Part 1: The AI Governance Landscape",
        items: [
          "The current UK regulatory position on AI: FCA, PRA, ICO, and the emerging AI Act alignment",
          "How global AI regulation compares, and why the UK divergence matters for your firm",
          "The model risk management framework and how it applies to LLMs",
          "Building an AI governance function from scratch: structure, mandate, and reporting lines",
          "What good AI governance looks like at board level, and how to get there",
        ],
      },
      {
        heading: "Part 2: Technical Depth for Non-Technical Leaders",
        items: [
          "LLM architecture for governance professionals: what you need to know and what you don't",
          "Bias, fairness, and proxy discrimination in AI-driven decisions",
          "Explainability requirements and how to operationalise them under Consumer Duty",
          "AI system auditing: what you're assessing, what evidence you need, and what good looks like",
          "Vendor AI due diligence: the 40 questions every AI procurement review should answer",
        ],
      },
      {
        heading: "Part 3: Building Your AI Governance Practice",
        items: [
          "How to lead an AI governance programme without a technical background",
          "Designing an AI risk register that holds up to regulatory scrutiny",
          "SM&CR accountability mapping for AI systems: who owns what and how to document it",
          "Creating the evidence trail that protects you personally under personal liability",
          "Running an AI governance committee: agenda, cadence, and escalation structure",
        ],
      },
      {
        heading: "Part 4: Market Authority and Career Strategy",
        items: [
          "How to build external credibility as an AI governance leader",
          "Speaking, writing, and thought leadership, a practical framework for busy professionals",
          "Building a consulting practice around AI governance: clients, pricing, and positioning",
          "The AI governance roles being created now, and how to position for them",
          "Personal brand strategy for senior GRC professionals in the AI era",
        ],
      },
      {
        heading: "Part 5: Tools, Templates, and Frameworks",
        items: [
          "AI Governance Framework template (board-ready)",
          "AI Risk Register template with scoring methodology",
          "Vendor Due Diligence Questionnaire (40 questions)",
          "SM&CR AI Accountability Mapping worksheet",
          "AI Governance Committee Charter template",
          "Personal Market Authority 12-month plan",
        ],
      },
    ],
    outcomes: [
      "A deep, credible understanding of AI governance that goes beyond compliance literacy",
      "A complete AI governance framework ready to implement at your firm",
      "A personal market authority strategy that creates options outside your current employer",
      "A professional portfolio of AI governance work that is visible and credible",
      "Confidence in board-level and regulatory conversations about AI risk",
      "The positioning to compete for Director and above roles in AI-era financial services",
    ],
    format: "Self-paced online course",
    length: "Approx. 200 pages with templates, frameworks, and worksheets",
    comingSoon: true,
  },

  "smf16-smf17-playbook": {
    id: "smf16-smf17-playbook",
    title: "The SMF16/SMF17 Regulatory Change Playbook",
    subtitle: "From FCA Publication to Closed Action Item",
    price: "£19.99",
    eyebrow: "COMPLIANCE TOOLKIT",
    tagline: "Prove accountability, not just intent — with a six-stage process and a supervisor-ready evidence trail.",
    description:
      "Every FCA publication creates an obligation. This playbook gives SMF16 and SMF17 holders a structured six-stage process — from reading the document to closing the action item — with clear ownership at each step and an evidence trail your supervisor or regulator can follow. Built for the compliance officer who needs to show they acted, not just that they were aware.",
    icon: Scale,
    audience: [
      "SMF16 (Compliance Oversight) and SMF17 (Money Laundering Reporting) function holders",
      "Chief Compliance Officers managing regulatory change programmes",
      "Compliance managers who report to an SMF16 or SMF17 holder",
      "Legal and risk teams responsible for regulatory horizon scanning",
      "Firms preparing for FCA supervisory visits or attestation requests",
    ],
    whatsInside: [
      {
        heading: "The Six-Stage Regulatory Change Process",
        items: [
          "Stage 1: Initial publication triage — what to read, what to escalate, and when",
          "Stage 2: Impact assessment — mapping the change to your firm's activities and obligations",
          "Stage 3: Ownership allocation — who is accountable for each action item",
          "Stage 4: Implementation planning — timelines, milestones, and sign-off gates",
          "Stage 5: Evidence capture — what to document and in what format",
          "Stage 6: Closure and attestation — confirming completion with a regulatory-ready record",
        ],
      },
      {
        heading: "Supporting Templates and Tools",
        items: [
          "Regulatory change log template with ownership and status tracking",
          "Impact assessment framework mapped to SM&CR responsibilities",
          "Evidence checklist for each stage of the process",
          "Supervisor sign-off template for escalated changes",
          "Closure memo template suitable for board or audit committee reporting",
        ],
      },
    ],
    outcomes: [
      "A repeatable process for handling every FCA, PRA, or ICO publication",
      "Clear documentation that demonstrates personal accountability under SM&CR",
      "Reduced risk of supervisory findings related to regulatory change management",
      "Confidence in your evidence trail if you face a regulatory enquiry or attestation",
      "A framework you can embed into your team's operating rhythm immediately",
    ],
    format: "PDF, immediate download after purchase",
    length: "Concise reference format — designed to be used, not filed",
  },

  "reasonable-steps-evidence-pack": {
    id: "reasonable-steps-evidence-pack",
    title: "The Reasonable Steps Evidence Pack",
    subtitle: "Five Templates for SMF16/SMF17 Leaders",
    price: "£19.99",
    eyebrow: "EVIDENCE TEMPLATES",
    tagline: "Capture the decisions, challenge, and approvals that prove you took reasonable steps — before the regulator asks.",
    description:
      "Under SM&CR, 'reasonable steps' is not a vague standard — it requires documented evidence of what you knew, what you decided, and why. This pack gives SMF16 and SMF17 holders five ready-to-use templates that capture the substance of their oversight activity: decisions, escalations, approvals, exceptions, and regulatory follow-up. Built for the moments when documentation matters most.",
    icon: Briefcase,
    audience: [
      "SMF16 (Compliance Oversight) and SMF17 (MLRO) function holders",
      "Senior compliance managers building their personal evidence files",
      "Firms implementing or strengthening their SM&CR documentation framework",
      "Legal and risk teams advising SMF holders on personal liability exposure",
      "Internal audit functions reviewing SM&CR governance quality",
    ],
    whatsInside: [
      {
        heading: "The Five Templates",
        items: [
          "Decision Log — record material decisions with context, rationale, and approval",
          "Escalation Record — document issues raised, to whom, and the outcome",
          "Approval Tracker — log sign-offs with dates, authority level, and conditions",
          "Exception Register — capture policy exceptions with justification and review dates",
          "Regulatory Readiness Summary — a one-page overview suitable for supervisory visits",
        ],
      },
      {
        heading: "Usage Guidance",
        items: [
          "When to use each template and what level of detail is appropriate",
          "How to integrate the templates into existing committee and reporting structures",
          "Common mistakes in SM&CR documentation and how to avoid them",
          "What regulators look for when reviewing reasonable steps evidence",
          "How to structure your personal evidence file for supervisory readiness",
        ],
      },
    ],
    outcomes: [
      "A structured personal evidence file that demonstrates ongoing oversight",
      "Reduced personal liability exposure through consistent documentation practice",
      "Templates your team can adopt immediately without legal or consulting input",
      "Confidence that your records will hold up to regulatory or legal scrutiny",
      "A documentation habit that becomes part of your operating rhythm, not an afterthought",
    ],
    format: "PDF, immediate download after purchase",
    length: "Five templates with usage guidance — practical and immediately deployable",
  },

  "sar-aml-quality-pack": {
    id: "sar-aml-quality-pack",
    title: "The SAR & AML Case File Quality Pack",
    subtitle: "Narrative Quality Standards for MLROs",
    price: "£19.99",
    eyebrow: "AML TOOLKIT",
    tagline: "Build SAR case files that hold up to law enforcement scrutiny — not just internal review.",
    description:
      "A poorly constructed SAR or AML case file is a liability — to your firm, to your personal accountability as MLRO, and to the law enforcement agencies that depend on quality intelligence. This pack sets out what a strong case file looks like, with narrative quality standards, evidence referencing guidelines, deadline tracking, and an internal scorecard. Built for law enforcement readiness, not defensive filing.",
    icon: Search,
    audience: [
      "MLROs and Deputy MLROs responsible for SAR quality and AML case management",
      "AML analysts and investigators building or reviewing case files",
      "SMF17 holders accountable for financial crime risk management",
      "Compliance teams preparing for NCA, FCA, or internal audit review",
      "Firms implementing or upgrading their AML quality assurance framework",
    ],
    whatsInside: [
      {
        heading: "Narrative Quality Standards",
        items: [
          "What a well-written SAR narrative includes — and what undermines it",
          "How to structure the grounds for suspicion clearly and credibly",
          "Evidence referencing standards: what to cite, how to link it, and what counts",
          "Common narrative failures and how to identify them in your team's output",
          "The difference between a defensive SAR and an intelligence-grade SAR",
        ],
      },
      {
        heading: "Case File Management Tools",
        items: [
          "Deadline tracking framework for SAR submission windows and internal review stages",
          "Internal quality scorecard for MLRO or supervisor review of completed files",
          "Evidence checklist — what a complete case file contains before submission",
          "Escalation decision log — recording the rationale when a SAR is or is not filed",
          "Quality improvement tracker — monitoring trends in case file quality over time",
        ],
      },
    ],
    outcomes: [
      "SAR narratives that communicate clearly and withstand law enforcement scrutiny",
      "A consistent case file standard across your AML function",
      "A quality scorecard that enables structured MLRO oversight of filing decisions",
      "Reduced risk of supervisory findings related to SAR quality or process gaps",
      "Confidence that your case files reflect genuine analysis, not defensive compliance",
    ],
    format: "PDF, immediate download after purchase",
    length: "Practical reference format — standards, tools, and scorecards in one document",
  },

  "smf-mlro-pain-point-library": {
    id: "smf-mlro-pain-point-library",
    title: "The SMF16, SMF17 & MLRO Pain Point Library",
    subtitle: "Ten Structural Challenges for Senior Compliance Leaders",
    price: "£19.99",
    eyebrow: "LEADERSHIP REFERENCE",
    tagline: "A frank breakdown of the ten recurring pain points that define the SMF16, SMF17, and MLRO roles — and what actually addresses each one.",
    description:
      "This is not a guide to compliance theory. It is an honest account of the structural problems that make the SMF16, SMF17, and MLRO roles genuinely difficult: personal liability without control, documentation burden that never ends, SAR volume that overwhelms capacity, regulatory change that arrives faster than implementation can follow. Written for regulated firms and the advisers who serve them.",
    icon: UserCog,
    audience: [
      "SMF16 and SMF17 holders navigating the structural pressures of their roles",
      "MLROs managing the operational and regulatory demands of financial crime oversight",
      "NEDs and board members who want to understand what these roles actually face",
      "Advisers, consultants, and law firms supporting senior compliance leaders",
      "Firms reviewing the support structures around their senior compliance function",
    ],
    whatsInside: [
      {
        heading: "The Ten Pain Points",
        items: [
          "Personal liability without operational control — carrying accountability for decisions you didn't make",
          "Documentation burden — the gap between what is required and what is realistic",
          "SAR volume and quality — managing output without enough time or resource",
          "Regulatory change overload — staying current when the pace of change is constant",
          "Board and executive engagement — getting the right attention on compliance risk",
          "Resource constraints — doing more with teams that haven't grown with the obligation",
          "Evidence gaps — the discovery that records don't support the story you'd need to tell",
          "Horizon scanning — knowing what's coming before it becomes an urgent problem",
          "Adviser dependency — relying on external support for functions that should be internal",
          "Role isolation — the challenge of leading functions that others don't fully understand",
        ],
      },
      {
        heading: "For Each Pain Point",
        items: [
          "A clear description of the structural root cause",
          "Why conventional responses tend to under-deliver",
          "What actually helps — practical, implementable approaches",
          "Indicators that the pain point is getting worse, not better",
          "How to raise the issue with the board or executive team effectively",
        ],
      },
    ],
    outcomes: [
      "A clear-eyed picture of where the structural pressure points actually sit in your role",
      "Language and frameworks to articulate these challenges to boards and executives",
      "Practical approaches to each pain point that go beyond standard compliance advice",
      "A reference document for advisers, consultants, and firms who work with senior compliance leaders",
      "A starting point for building the support infrastructure these roles actually require",
    ],
    format: "PDF, immediate download after purchase",
    length: "Structured reference format — one pain point per section, designed for dip-in use",
  },
};

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [isBuying, setIsBuying] = useState(false);
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  const product = id ? products[id] : null;

  if (!product) {
    return <NotFound />;
  }

  const handleBuy = async () => {
    setIsBuying(true);
    try {
      const res = await fetch("/api/stripe/checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resourceId: product.id }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Unable to start checkout. Please try again.");
        return;
      }
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setIsBuying(false);
    }
  };

  const IconComponent = product.icon;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <WaitlistModal
        open={waitlistOpen}
        onOpenChange={setWaitlistOpen}
        productTitle={product.title}
        productId={product.id}
      />

      {/* Hero */}
      <section className="bg-foreground text-background pt-32 pb-20 px-8 md:px-16 lg:px-20">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm text-background/50 hover:text-background/80 transition-colors mb-10"
            data-testid="link-back-to-resources"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Resources
          </Link>

          <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6">
            {product.eyebrow}
          </p>

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-background mb-5" data-testid="text-product-title">
                {product.title}
              </h1>
              <p className="text-xl text-background/60 mb-6">{product.subtitle}</p>
              <p className="text-lg text-background/80 leading-relaxed max-w-2xl">
                {product.tagline}
              </p>
            </div>

            {/* Sticky buy card */}
            <div className="lg:w-72 flex-shrink-0">
              <div className="bg-background/10 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-background text-foreground p-3">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  {product.comingSoon ? (
                    <div className="flex flex-col" data-testid="text-product-price">
                      <span className="text-sm font-semibold bg-background/20 text-background px-2 py-0.5 uppercase tracking-wide inline-flex items-center gap-1 self-start mb-1">
                        <Clock className="w-3 h-3" /> Coming Soon
                      </span>
                      <span className="text-2xl font-bold text-background">{product.price}</span>
                    </div>
                  ) : (
                    <div className="flex flex-col" data-testid="text-product-price">
                      {product.originalPrice && (
                        <span className="text-sm text-background/40 line-through">{product.originalPrice}</span>
                      )}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-3xl font-bold text-background">{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-xs font-semibold bg-background text-foreground px-2 py-0.5 uppercase tracking-wide">Sale</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-background/70">
                    <FileText className="w-4 h-4 flex-shrink-0" />
                    <span>{product.format}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-background/70">
                    <Clock className="w-4 h-4 flex-shrink-0" />
                    <span>{product.length}</span>
                  </div>
                </div>

                {product.comingSoon ? (
                  <>
                    <button
                      onClick={() => setWaitlistOpen(true)}
                      className="flex items-center justify-center gap-2 w-full bg-background text-foreground font-semibold py-4 px-6 transition-opacity hover-elevate mb-3"
                      data-testid="button-buy-hero"
                    >
                      <Bell className="w-4 h-4" />
                      <span>Join Waiting List</span>
                    </button>
                    <p className="text-xs text-background/40 text-center">Be first to know when it launches</p>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleBuy}
                      disabled={isBuying}
                      className="flex items-center justify-center gap-2 w-full bg-background text-foreground font-semibold py-4 px-6 transition-opacity hover-elevate disabled:opacity-60 mb-3"
                      data-testid="button-buy-hero"
                    >
                      {isBuying ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Redirecting...</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          <span>Buy for {product.price}</span>
                        </>
                      )}
                    </button>
                    <p className="text-xs text-background/40 text-center">Secure payment via Stripe</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 px-8 md:px-16 lg:px-20 bg-background border-b border-border">
        <div className="max-w-5xl mx-auto">
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
            {product.description}
          </p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-foreground text-background p-2">
                  <Users className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold">Who this is for</h2>
              </div>
              <ul className="space-y-4">
                {product.audience.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-foreground text-background p-2">
                  <Target className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold">What you'll walk away with</h2>
              </div>
              <ul className="space-y-4">
                {product.outcomes.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section className="py-20 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <div className="bg-foreground text-background p-2">
              <Zap className="w-5 h-5" />
            </div>
            <h2 className="text-3xl font-bold">What's inside</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {product.whatsInside.map((section, i) => (
              <div key={i} className="bg-muted/30 p-8">
                <h3 className="font-bold text-lg mb-5">{section.heading}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-foreground flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6">READY TO START</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{product.title}</h2>
          <p className="text-xl text-background/70 mb-10">{product.subtitle}</p>

          {!product.comingSoon && product.originalPrice && (
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-background/40 line-through text-lg">{product.originalPrice}</span>
              <span className="text-background text-2xl font-bold">{product.price}</span>
              <span className="text-xs font-semibold bg-background text-foreground px-2 py-0.5 uppercase tracking-wide">Sale</span>
            </div>
          )}
          {product.comingSoon && (
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-xs font-semibold bg-background/20 text-background px-3 py-1 uppercase tracking-wide inline-flex items-center gap-1">
                <Clock className="w-3 h-3" /> Coming Soon
              </span>
              <span className="text-background text-xl font-bold">{product.price} when launched</span>
            </div>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
            {product.comingSoon ? (
              <button
                onClick={() => setWaitlistOpen(true)}
                className="flex items-center justify-center gap-2 bg-background text-foreground font-semibold py-4 px-10 transition-opacity hover-elevate"
                data-testid="button-buy-bottom"
              >
                <Bell className="w-4 h-4" />
                <span>Join Waiting List</span>
              </button>
            ) : (
              <button
                onClick={handleBuy}
                disabled={isBuying}
                className="flex items-center justify-center gap-2 bg-background text-foreground font-semibold py-4 px-10 transition-opacity hover-elevate disabled:opacity-60"
                data-testid="button-buy-bottom"
              >
                {isBuying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Redirecting...</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Buy for {product.price}</span>
                  </>
                )}
              </button>
            )}
            <Link
              href="/resources"
              className="flex items-center gap-2 text-background/60 hover:text-background transition-colors font-medium"
              data-testid="link-back-bottom"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Resources
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-background/40 flex-wrap gap-y-2">
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4" /> Secure payment via Stripe</span>
            <span className="flex items-center gap-1.5"><FileText className="w-4 h-4" /> {product.format}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {product.length}</span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
