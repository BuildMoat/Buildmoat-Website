import { useEffect, useState } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clock, FileCheck2, Layers3, Loader2, ShieldCheck, ShoppingCart, Users, Workflow } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const includedItems = [
  ["AI Use-Case Accountability Record", "Editable DOCX and XLSX/Google Sheets-compatible templates, a printable PDF and a completed fictional example."],
  ["AI Autonomy Risk Matrix", "Workshop-ready PDF, editable slide deck and facilitation notes for classifying assist, recommend, initiate and execute workflows."],
  ["AI Governance RACI Template", "Editable responsibility map covering business, Technology, Data, Risk, Compliance, Legal, Audit and intervention authority."],
  ["Material AI Change-Control Template", "DOCX and XLSX templates for model, provider, prompt, data, tools, permissions, scope and autonomy changes."],
  ["AI Incident and Intervention Runbook", "Editable DOCX and printable PDF for containment, investigation, escalation, remediation, recovery and reactivation."],
  ["Executive and Board MI Template", "PowerPoint and XLSX templates for inventory, autonomy, changes, indicators, incidents, complaints, actions and decisions."],
  ["90-Day Implementation Plan", "Editable project plan and PDF organised around inventory, controls, evidence, intervention and reporting."],
  ["Implementation Guide", "A concise guide to running the one-day workshop and turning the outputs into a 90-day action plan."],
];

const outcomes = [
  ["Classify autonomy", "Decide whether the workflow assists, recommends, initiates or executes an action."],
  ["Define authority", "Record permitted actions, prohibited actions, thresholds and human-approval requirements."],
  ["Assign accountable ownership", "Clarify business ownership, executive sponsorship, Technology responsibilities and independent challenge."],
  ["Map system context", "Document models, data, prompts, tools, APIs, third parties and permissions."],
  ["Set an evidence standard", "Define the records needed to understand a material AI-enabled action later."],
  ["Prepare intervention", "Set escalation triggers, pause authorities, fallback arrangements and review routines."],
];

const agenda = [
  ["09:00–09:30", "Select the workflow and define the business outcome", "Confirm scope, owner, customer/process impact and intended benefit."],
  ["09:30–10:30", "Classify autonomy and authority", "Use the Autonomy Risk Matrix to identify boundaries and approval requirements."],
  ["10:45–12:00", "Map accountability and system context", "Complete the RACI and document model, data, tools, permissions and dependencies."],
  ["13:00–14:30", "Define controls and evidence", "Complete the Accountability Record and agree the evidence required for material actions."],
  ["14:45–15:45", "Design intervention and fallback", "Identify triggers, authority, pause/restrict options and recovery steps."],
  ["16:00–17:00", "Agree executive actions and next steps", "Use the 90-Day Plan and MI Template to assign owners, dates and decisions."],
];

const faqs = [
  ["Is this only for fully autonomous AI agents?", "No. It is relevant wherever AI materially influences a human decision, routes a customer or case, drafts sensitive communications, retrieves information, initiates workflow steps or executes bounded actions."],
  ["Can we use this for more than one workflow?", "Yes. The templates are designed to be reused internally. Start with one priority workflow to establish a practical standard, then apply it proportionately across other use cases."],
  ["Is the Kit appropriate for a small firm?", "Yes, provided the firm adapts the templates proportionately to the use case, customer impact, data sensitivity and operational consequence of failure."],
  ["Does purchasing the Kit include consultancy?", "No. The Kit is a self-service digital product. For tailored advice, independent challenge or facilitated workshops, request a confidential conversation."],
  ["Is this a regulatory compliance product?", "No. It is an operational governance toolkit. It does not provide legal advice, regulatory certification, audit assurance or a substitute for a firm’s own responsibilities."],
];

function useCheckout() {
  const [isBuying, setIsBuying] = useState(false);

  const startCheckout = async () => {
    trackEvent("starter_kit_cta_click", "paid-resource", "Get the Starter Kit");
    setIsBuying(true);
    try {
      const response = await fetch("/api/stripe/checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resourceId: "ai-accountability-starter-kit" }),
      });
      const data = await response.json();
      if (!response.ok || !data.url) {
        throw new Error(data.error || "Unable to start checkout");
      }
      trackEvent("starter_kit_checkout_started", "paid-resource", "ai-accountability-starter-kit", 495);
      window.location.href = data.url;
    } catch (error) {
      console.error(error);
      alert("Unable to start checkout. Please try again or contact BuildMoat.");
      setIsBuying(false);
    }
  };

  return { isBuying, startCheckout };
}

function PriceCard({ onBuy, isBuying }: { onBuy: () => void; isBuying: boolean }) {
  return (
    <aside className="lg:w-80 lg:sticky lg:top-24 self-start">
      <div className="bg-background/10 border border-background/15 p-7">
        <p className="text-xs uppercase tracking-[0.16em] text-background/55 mb-3">Digital implementation toolkit</p>
        <div className="flex items-end gap-2 mb-5">
          <span className="text-4xl font-bold">£495</span>
          <span className="text-background/60 mb-1">+ VAT</span>
        </div>
        <button
          onClick={onBuy}
          disabled={isBuying}
          className="w-full flex items-center justify-center gap-2 bg-background text-foreground font-semibold py-4 px-5 hover-elevate disabled:opacity-60"
          data-testid="button-starter-kit-buy"
        >
          {isBuying ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShoppingCart className="w-4 h-4" />}
          <span>{isBuying ? "Redirecting..." : "Get the Starter Kit — £495 + VAT"}</span>
        </button>
        <p className="text-xs text-background/45 text-center mt-3">Instant digital access after successful payment.</p>
      </div>
    </aside>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border-b border-border py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold">
        <span>{question}</span>
        <ChevronDown className="w-5 h-5 flex-shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <p className="text-muted-foreground leading-relaxed mt-4 max-w-3xl">{answer}</p>
    </details>
  );
}

export default function StarterKitPage() {
  const { isBuying, startCheckout } = useCheckout();

  useEffect(() => {
    trackEvent("starter_kit_page_view", "paid-resource", "ai-accountability-starter-kit");
    if (new URLSearchParams(window.location.search).get("checkout") === "cancelled") {
      trackEvent("starter_kit_purchase_cancelled", "paid-resource", "ai-accountability-starter-kit");
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="AI Accountability Starter Kit for Financial Services | BuildMoat"
        description="A practical governance toolkit for financial-services teams defining AI authority, accountability, evidence, change controls and intervention for material workflows."
        canonical="/resources/ai-accountability-starter-kit"
        ogTitle="AI Accountability Starter Kit | BuildMoat"
        ogDescription="Define authority, ownership, evidence and intervention for a priority AI-enabled workflow."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: "AI Accountability Starter Kit",
        description: "A practical governance pack for material AI-enabled workflows.",
        brand: { "@type": "Brand", name: "BuildMoat" },
        offers: { "@type": "Offer", price: "495", priceCurrency: "GBP", availability: "https://schema.org/InStock", url: "https://buildmoat.co.uk/resources/ai-accountability-starter-kit" },
      }) }} />
      <Navigation />

      <section className="bg-foreground text-background pt-32 pb-20 px-8 md:px-16 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <Link href="/resources" className="inline-flex items-center gap-2 text-sm text-background/55 hover:text-background mb-10">
            <ArrowLeft className="w-4 h-4" /> Back to Resources
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">
            <div className="max-w-3xl">
              <p className="text-sm font-medium tracking-[0.2em] text-background/55 mb-6">PAID IMPLEMENTATION KIT</p>
              <h1 className="text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight mb-6" data-testid="heading-starter-kit">
                Build an accountable AI workflow in one working day
              </h1>
              <p className="text-xl md:text-2xl text-background/65 leading-relaxed">
                A practical governance pack for financial-services teams that need to define authority, ownership, evidence and intervention for a material AI-enabled use case.
              </p>
            </div>
            <PriceCard onBuy={startCheckout} isBuying={isBuying} />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background px-8 py-8 md:px-16 lg:px-20">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm font-medium">
          {[
            [FileCheck2, "Practical templates, not policy theory"],
            [ShieldCheck, "Designed for regulated financial-services teams"],
            [Workflow, "Suitable for one priority workflow"],
            [Layers3, "Files released after purchase"],
          ].map(([Icon, text]) => (
            <div key={text as string} className="flex items-start gap-3">
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{text as string}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-8 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm tracking-[0.2em] text-muted-foreground mb-5">THE PROBLEM</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">You have an AI workflow. Now make its accountability explicit.</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">Many teams can build or procure an AI-enabled workflow before they have agreed the operating conditions around it. The result is uncertainty about authority, ownership, system access, evidence and intervention.</p>
          <p className="text-lg text-muted-foreground leading-relaxed">The AI Accountability Starter Kit gives a cross-functional team a practical structure to answer those questions for one priority workflow.</p>
        </div>
      </section>

      <section className="py-20 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] text-muted-foreground mb-5">ONE-DAY OUTCOMES</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">What you can establish in one working day</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {outcomes.map(([title, text]) => (
              <div key={title} className="bg-background p-7">
                <Check className="w-5 h-5 mb-5" />
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 md:px-16 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-5"><FileCheck2 className="w-6 h-6" /><p className="text-sm tracking-[0.2em] text-muted-foreground">WHAT IS INCLUDED</p></div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">The complete AI Accountability Starter Kit</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-3xl">Eight practical components. Editable files are included in the post-purchase bundle.</p>
          <div className="border-t border-border">
            {includedItems.map(([title, text], index) => (
              <div key={title} className="grid md:grid-cols-[64px_1fr_1.5fr] gap-4 py-6 border-b border-border">
                <span className="text-sm text-muted-foreground">0{index + 1}</span>
                <h3 className="font-bold">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-3 mb-5"><Users className="w-6 h-6" /><p className="text-sm tracking-[0.2em] text-muted-foreground">WHO IT IS FOR</p></div>
            <h2 className="text-3xl font-bold tracking-tight mb-7">Built for the people who need AI adoption to be governable</h2>
            <ul className="space-y-4 text-muted-foreground">
              {["Compliance and Risk leaders", "SMF holders and senior executives", "AI, Technology and Product leaders", "Business owners of customer, compliance or operational AI processes"].map((item) => <li key={item} className="flex items-start gap-3"><Check className="w-5 h-5 text-foreground flex-shrink-0" />{item}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-sm tracking-[0.2em] text-muted-foreground mb-5">USE IT WHEN</p>
            <h2 className="text-3xl font-bold tracking-tight mb-7">One of these is true</h2>
            <ul className="space-y-4 text-muted-foreground">
              {["A live or planned AI workflow has unclear ownership or approval boundaries.", "Risk or Compliance needs a structured basis for challenging a priority use case.", "Leadership is asking whether an AI workflow can be defended after an incident or audit.", "A tool is evolving from drafting and research into recommendation or workflow initiation.", "Teams are debating AI policy in the abstract and need to make decisions on one real workflow."].map((item) => <li key={item} className="flex items-start gap-3"><Check className="w-5 h-5 text-foreground flex-shrink-0" />{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 md:px-16 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] text-muted-foreground mb-5">SUGGESTED AGENDA</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10">A practical one-day working session</h2>
          <div className="border-t border-border">
            {agenda.map(([time, title, text]) => (
              <div key={time} className="grid md:grid-cols-[140px_1fr_1.4fr] gap-4 py-5 border-b border-border">
                <span className="font-semibold text-sm">{time}</span><h3 className="font-bold">{title}</h3><p className="text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm tracking-[0.2em] text-background/55 mb-5">IMPORTANT BOUNDARIES</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">What it is not</h2>
          <p className="text-lg text-background/70 leading-relaxed mb-6">The AI Accountability Starter Kit is an operational governance resource. It does not provide legal advice, regulatory certification, audit assurance or a substitute for a firm’s own governance, risk-management, data-protection and compliance responsibilities.</p>
          <p className="text-lg text-background/70 leading-relaxed">It does not guarantee that an AI-enabled workflow is safe, fair, suitable or free from error. The FCA’s approach to AI is principles-based, outcomes-focused and technology-neutral. The Kit helps teams apply existing governance expectations proportionately to AI-enabled workflows.</p>
        </div>
      </section>

      <section className="py-20 px-8 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm tracking-[0.2em] text-muted-foreground mb-5">HOW IT FITS</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">A practical first step, with support when needed</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">The Kit helps a team establish a baseline for one workflow. Firms that need independent challenge, a review across multiple use cases or a decision-ready executive roadmap can progress to BuildMoat’s AI Accountability Diagnostic.</p>
          <Link href="/smf-diagnostic" className="inline-flex items-center gap-2 font-semibold hover:gap-3 transition-all" data-testid="link-starter-kit-diagnostic">Explore the free SMF Accountability Diagnostic <ArrowRight className="w-4 h-4" /></Link>
          <div className="mt-5"><Link href="/resources/ai-use-case-accountability-record" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground" data-testid="link-starter-kit-record">View the free Accountability Record <ArrowRight className="w-4 h-4" /></Link></div>
        </div>
      </section>

      <section className="py-20 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm tracking-[0.2em] text-muted-foreground mb-5">FAQ</p>
          <h2 className="text-3xl font-bold tracking-tight mb-7">Questions about the Kit</h2>
          {faqs.map(([question, answer]) => <FAQItem key={question} question={question} answer={answer} />)}
        </div>
      </section>

      <section className="py-24 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-3xl mx-auto text-center">
          <Clock className="w-8 h-8 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Start with one material workflow</h2>
          <p className="text-xl text-background/70 leading-relaxed mb-9">Give your team a practical way to define AI authority, accountability, evidence and intervention before the workflow gains greater operational influence.</p>
          <button onClick={startCheckout} disabled={isBuying} className="inline-flex items-center gap-2 bg-background text-foreground font-semibold py-4 px-8 hover-elevate disabled:opacity-60" data-testid="button-starter-kit-bottom-buy">
            {isBuying ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShoppingCart className="w-4 h-4" />}
            Get the Starter Kit — £495 + VAT
          </button>
          <p className="text-sm text-background/45 mt-5">Digital product. Instant access following successful payment.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}