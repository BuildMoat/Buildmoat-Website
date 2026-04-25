import { useState } from "react";
import { useParams, Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ShoppingCart, Loader2, Check, Brain, BookOpen, TrendingUp, FileText, Users, Target, Zap, Shield, Clock } from "lucide-react";
import NotFound from "@/pages/not-found";

interface ProductSection {
  heading: string;
  items: string[];
}

interface Product {
  id: string;
  title: string;
  subtitle: string;
  price: string;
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
    price: "£19",
    eyebrow: "PREMIUM RESOURCE",
    tagline: "Move from AI-unaware to AI-literate — and stay there.",
    description:
      "You're being asked to govern, audit, and advise on AI systems. That's difficult if you're still unsure how they actually work. This toolkit gives you the foundational knowledge you need — explained in the language of compliance and risk, not computer science.",
    icon: Brain,
    audience: [
      "Compliance officers reviewing AI-related policies for the first time",
      "Risk managers asked to assess AI vendor proposals",
      "SMF16/SMF17 holders with AI systems in their accountability scope",
      "MLROs navigating AI-powered transaction monitoring",
      "GRC professionals who want to contribute meaningfully in AI governance conversations",
    ],
    whatsInside: [
      {
        heading: "Module 1 — How LLMs Actually Work",
        items: [
          "Plain-English explanation of large language models",
          "Why AI systems hallucinate — and what that means for your firm",
          "The difference between deterministic and probabilistic systems",
          "Why you cannot test AI the same way you test traditional software",
        ],
      },
      {
        heading: "Module 2 — Prompt Engineering for GRC",
        items: [
          "How to write prompts that produce reliable, auditable outputs",
          "Common prompt failure modes and how to catch them",
          "Practical prompt templates for regulatory research, gap analysis, and policy drafting",
          "How to document and version-control prompts for evidence purposes",
        ],
      },
      {
        heading: "Module 3 — AI Risk in a Regulatory Context",
        items: [
          "The FCA and PRA's current position on AI governance",
          "Consumer Duty implications of AI-driven decisions",
          "How SM&CR accountability maps to AI system ownership",
          "Key vocabulary: model risk, explainability, bias, drift, and proxies",
        ],
      },
      {
        heading: "Module 4 — Your 90-Day AI Literacy Plan",
        items: [
          "Self-assessment: where you sit on the AI literacy spectrum today",
          "A prioritised reading and learning list by role",
          "A 30-60-90 day tracker to embed AI literacy into your working week",
          "Conversation starters for your next AI governance meeting",
        ],
      },
    ],
    outcomes: [
      "Understand what AI systems are doing under the hood — without needing a technical background",
      "Speak confidently in AI governance committees and regulatory conversations",
      "Identify the right questions to ask when reviewing AI vendor proposals",
      "Know where hallucination risk creates compliance exposure",
      "Build a personal AI literacy plan that fits your role and time",
    ],
    format: "PDF — immediate download after purchase",
    length: "Approx. 60 pages",
  },

  "grc-career-playbook": {
    id: "grc-career-playbook",
    title: "AI-Proof Your GRC Career Playbook",
    subtitle: "Your 12-Month Plan to Close the AI Gap",
    price: "£39",
    eyebrow: "PREMIUM RESOURCE",
    tagline: "The structured plan for GRC professionals who don't want to be left behind.",
    description:
      "The AI gap in GRC is widening fast. Professionals who close it in the next 12 months will define the next generation of senior roles. Those who don't will spend the next decade defending why they didn't. This playbook is a concrete, week-by-week plan for closing that gap — built around your current role, not a generic career guide.",
    icon: BookOpen,
    audience: [
      "Mid-senior GRC professionals who know AI is changing their field but aren't sure where to start",
      "Compliance managers who want to move into AI governance roles",
      "Risk professionals preparing for SM&CR accountability in AI-adjacent areas",
      "Anyone who has read about AI literacy but hasn't turned it into a career strategy",
    ],
    whatsInside: [
      {
        heading: "Part 1 — Where You Are Now",
        items: [
          "The AI Readiness Spectrum for GRC professionals",
          "Self-assessment: your current AI knowledge, exposure, and positioning",
          "The four roles that are emerging in AI-era financial services compliance",
          "What the AI-Ready tier actually looks like — with real role examples",
        ],
      },
      {
        heading: "Part 2 — The 12-Month Plan",
        items: [
          "Months 1–3: Build the foundation (literacy, vocabulary, internal visibility)",
          "Months 4–6: Develop the skills (governance frameworks, vendor assessment, evidence creation)",
          "Months 7–9: Build the portfolio (projects, credentials, external presence)",
          "Months 10–12: Position for the next role (job search strategy, interview preparation, salary negotiation)",
        ],
      },
      {
        heading: "Part 3 — Tools and Templates",
        items: [
          "AI Skills Gap tracker — map your current state against role requirements",
          "Portfolio project ideas — AI governance work you can do inside your current firm",
          "LinkedIn positioning guide — how to signal AI expertise without overclaiming",
          "Learning resource library — curated by role and time commitment",
          "Monthly review template — keep the plan live and adjusted to real progress",
        ],
      },
      {
        heading: "Part 4 — The Career Positioning Strategy",
        items: [
          "How to make your AI work visible to senior leadership",
          "Building credibility with technical teams when you're not technical",
          "The credentials worth pursuing — and the ones that won't move the needle",
          "How to use regulatory change as a career opportunity",
        ],
      },
    ],
    outcomes: [
      "A clear 12-month roadmap with monthly milestones and weekly focus areas",
      "A skills gap assessment tied to real AI governance roles",
      "A portfolio of work that demonstrates AI expertise to future employers",
      "A positioning strategy that works on LinkedIn, in job applications, and in interviews",
      "Confidence that you're moving toward the right roles — not just staying busy",
    ],
    format: "PDF — immediate download after purchase",
    length: "Approx. 90 pages with embedded worksheets",
  },

  "grc-career-course": {
    id: "grc-career-course",
    title: "AI-Proof Your GRC Career Course",
    subtitle: "Formalise Your AI Expertise and Build Market Authority",
    price: "£299",
    eyebrow: "PREMIUM COURSE",
    tagline: "For GRC professionals who want to lead in the AI era — not just survive it.",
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
        heading: "Part 1 — The AI Governance Landscape",
        items: [
          "The current UK regulatory position on AI: FCA, PRA, ICO, and the emerging AI Act alignment",
          "How global AI regulation compares — and why the UK divergence matters for your firm",
          "The model risk management framework and how it applies to LLMs",
          "Building an AI governance function from scratch: structure, mandate, and reporting lines",
          "What good AI governance looks like at board level — and how to get there",
        ],
      },
      {
        heading: "Part 2 — Technical Depth for Non-Technical Leaders",
        items: [
          "LLM architecture for governance professionals: what you need to know and what you don't",
          "Bias, fairness, and proxy discrimination in AI-driven decisions",
          "Explainability requirements and how to operationalise them under Consumer Duty",
          "AI system auditing: what you're assessing, what evidence you need, and what good looks like",
          "Vendor AI due diligence: the 40 questions every AI procurement review should answer",
        ],
      },
      {
        heading: "Part 3 — Building Your AI Governance Practice",
        items: [
          "How to lead an AI governance programme without a technical background",
          "Designing an AI risk register that holds up to regulatory scrutiny",
          "SM&CR accountability mapping for AI systems: who owns what and how to document it",
          "Creating the evidence trail that protects you personally under personal liability",
          "Running an AI governance committee: agenda, cadence, and escalation structure",
        ],
      },
      {
        heading: "Part 4 — Market Authority and Career Strategy",
        items: [
          "How to build external credibility as an AI governance leader",
          "Speaking, writing, and thought leadership — a practical framework for busy professionals",
          "Building a consulting practice around AI governance: clients, pricing, and positioning",
          "The AI governance roles being created now — and how to position for them",
          "Personal brand strategy for senior GRC professionals in the AI era",
        ],
      },
      {
        heading: "Part 5 — Tools, Templates, and Frameworks",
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
    format: "PDF — immediate download after purchase",
    length: "Approx. 200 pages with templates, frameworks, and worksheets",
  },
};

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [isBuying, setIsBuying] = useState(false);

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
                  <span className="text-3xl font-bold text-background" data-testid="text-product-price">{product.price}</span>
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
                      <span>Buy — {product.price}</span>
                    </>
                  )}
                </button>
                <p className="text-xs text-background/40 text-center">Secure payment via Stripe</p>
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

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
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
                  <span>Buy — {product.price}</span>
                </>
              )}
            </button>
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
