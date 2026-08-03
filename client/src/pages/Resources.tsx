import { useState } from "react";
import { scrollToDemo } from "@/lib/scrollToDemo";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, FileText, Mail, ClipboardCheck, Building2, Download, Heart, TrendingUp, UserCog, RefreshCcw, Settings, Lightbulb, Shield, Brain, Zap, Scale, BookOpen, Briefcase, Search, Clock } from "lucide-react";
import DownloadGateModal from "@/components/DownloadGateModal";
import WaitlistModal from "@/components/WaitlistModal";
import heroImage from '@assets/pexels-pavel-danilyuk-7674852_1768731474746.jpg';

const resources = [
  {
    title: "SMF Diagnostic",
    description: "Find out where your SM&CR accountability gaps are in under 5 minutes. A free assessment for SMF16 and SMF17 holders navigating AI governance.",
    link: "/smf-diagnostic",
    isExternal: false,
    icon: ClipboardCheck,
    available: true
  },
  {
    title: "AI Skills Mapper",
    description: "Get a personalized AI Skills Development Report in 60 seconds. AI-powered assessment of your readiness, skills gaps, and a 30-day action plan.",
    link: "/ai-skills-mapper",
    isExternal: false,
    icon: Brain,
    available: true
  },
  {
    title: "The BuildMoat Newsletter",
    description: "The AI adoption newsletter for enterprise leaders.",
    link: "https://buildmoat.beehiiv.com",
    isExternal: true,
    icon: Mail,
    available: true
  },
];

const guides = [
  {
    title: "The AI Adoption Office",
    description: "A reference model for enterprise AI adoption. Learn how to build the permanent function that turns deployed AI into sustained behavior change.",
    link: "/guides/ai-adoption-office",
    icon: Building2,
    isExternal: false
  },
  {
    title: "Agent Productionization in the Enterprise",
    description: "A board-level perspective on scaling AI agents safely, credibly, and at pace. Why agent productionization is a leadership challenge, not a software problem.",
    link: "/guides/agent-productionization",
    icon: ClipboardCheck,
    isExternal: false
  },
  {
    title: "The New Economic Moats",
    description: "A field guide to the competitive advantages that hold up when AI can replicate your product overnight. The old moats are flooding - here's what replaces them.",
    link: "/guides/new-economic-moats",
    icon: Zap,
    isExternal: false
  },
  {
    title: "The Accountability Gap",
    description: "Ten structural challenges facing SMF16 and SMF17 holders - personal liability, documentation gaps, SAR pressure, regulatory overload - and what actually closes each one.",
    link: "/guides/accountability-gap",
    icon: Scale,
    isExternal: false
  }
];

const downloadables = [
  {
    id: "ai-anxiety-guide",
    title: "Navigating AI Anxiety",
    subtitle: "A Practical Guide for Employees",
    description: "If you're feeling anxious about how AI might change your work, your role, or your career, this guide will help you understand what you're experiencing, where to get support, and how to navigate this transition.",
    icon: Heart
  },
  {
    id: "ai-transformation-gap",
    title: "The AI Transformation Gap",
    subtitle: "Why 2026 Is the Year of Execution, Not Experiments",
    description: "Research shows 72% of organizations have adopted AI, but only 6% report significant impact. This ebook explains why this transformation gap exists and how to close it with the AI Adoption Office.",
    icon: TrendingUp
  },
  {
    id: "agent-governance-checklist",
    title: "AI Agent Governance Checklist",
    subtitle: "20-Point Audit for AI Agent Deployment Readiness",
    description: "A comprehensive 20-point checklist covering data privacy, EU AI Act compliance, error accountability, operational governance, and community governance for safe AI agent deployment.",
    icon: ClipboardCheck
  },
  {
    id: "ai-governance-checklist-uk-fs",
    title: "AI Governance Checklist for UK Financial Services",
    subtitle: "37 Control Points - FCA, PRA & SM&CR",
    description: "Mapped to Consumer Duty, SM&CR, SYSC, and PRA SS1/23. Use it as a gap analysis tool, a board reporting artefact, or a supervisory preparation document.",
    icon: Scale
  },
];

// Paid resources — mirror entries in server/routes.ts PAID_RESOURCES
// To add a new paid product: add an entry here and a matching entry in PAID_RESOURCES on the server
const paidDownloadables = [
  {
    id: "ai-literacy-toolkit",
    title: "AI Literacy Toolkit",
    subtitle: "Essential AI Knowledge for GRC Professionals in UK Financial Services",
    description: "Build your foundational understanding of LLMs, hallucination risks, and prompt engineering. Practical tools to move from AI-unaware to AI-literate within 90 days.",
    price: "£49",
    originalPrice: "£69",
    icon: Brain,
  },
  {
    id: "grc-career-playbook",
    title: "AI-Proof Your GRC Career Playbook",
    subtitle: "Your 12-Month Plan to Close the AI Gap",
    description: "The structured 12-month plan and practical tools to close your AI gaps and move into the AI-Ready tier. Frameworks, templates, and a career positioning strategy.",
    price: "£29",
    originalPrice: "£49",
    icon: BookOpen,
  },
  {
    id: "grc-career-course",
    title: "AI-Proof Your GRC Career Course",
    subtitle: "Formalise Your AI Expertise and Build Market Authority",
    description: "Comprehensive course for GRC professionals who want to lead AI governance, build market authority, and position themselves for the roles that are emerging in AI-era financial services.",
    price: "£299",
    icon: TrendingUp,
    comingSoon: true,
  },
  {
    id: "smf16-smf17-playbook",
    title: "The SMF16/SMF17 Regulatory Change Playbook",
    subtitle: "From FCA Publication to Closed Action Item",
    description: "Six stages with clear ownership and an evidence trail your supervisor can follow. Built for the compliance officer who needs to prove accountability, not just intent.",
    price: "£19.99",
    icon: BookOpen,
  },
  {
    id: "reasonable-steps-evidence-pack",
    title: "The Reasonable Steps Evidence Pack",
    subtitle: "Five Templates for SMF16/SMF17 Leaders",
    description: "Capture decisions, challenge, approvals, exceptions, and follow-up actions before the regulator asks. Decision logs, escalation records, approval trackers, and a regulatory-ready summary sheet.",
    price: "£19.99",
    icon: Briefcase,
  },
  {
    id: "sar-aml-quality-pack",
    title: "The SAR & AML Case File Quality Pack",
    subtitle: "Narrative Quality Standards for MLROs",
    description: "What a strong SAR case file actually looks like. Narrative quality standards, evidence referencing, deadline tracking, and an internal quality scorecard. Built for law enforcement readiness, not defensive filing.",
    price: "£19.99",
    icon: Search,
  },
  {
    id: "smf-mlro-pain-point-library",
    title: "The SMF16, SMF17 & MLRO Pain Point Library",
    subtitle: "Ten Structural Challenges for Senior Compliance Leaders",
    description: "A frank breakdown of the ten recurring pain points that define the SMF16, SMF17, and MLRO roles — personal liability, documentation burden, SAR volume, regulatory change overload, and more.",
    price: "£19.99",
    icon: UserCog,
  },
];

const personaGuides = [
  {
    id: "persona-head-of-ai",
    title: "Head of AI",
    subtitle: "From Shelfware Shame to Strategic Success",
    description: "Shelfware shame, pilot purgatory, tool fragmentation, executive skepticism, middle manager freeze - and how community solves each one.",
    icon: UserCog
  },
  {
    id: "persona-change-director",
    title: "Change Director",
    subtitle: "Breaking Through Culture Inertia",
    description: "Culture inertia, engagement theater, competing priorities, measurement ambiguity, invisible adoption - and how community solves each one.",
    icon: RefreshCcw
  },
  {
    id: "persona-vp-operations",
    title: "VP Operations",
    subtitle: "From Error Liability to Controlled Acceleration",
    description: "Error liability, black box anxiety, process integration chaos, shadow AI proliferation, scaling inconsistency - and how community solves each one.",
    icon: Settings
  },
  {
    id: "persona-head-of-innovation",
    title: "Head of Innovation",
    subtitle: "Escaping Pilot Purgatory",
    description: "Pilot purgatory, business unit skepticism, scale handoff failures, resource competition, metrics misalignment - and how community solves each one.",
    icon: Lightbulb
  },
  {
    id: "persona-risk-compliance",
    title: "Risk & Compliance Lead",
    subtitle: "From Prohibition to Participatory Governance",
    description: "PII panic, EU AI Act ambiguity, shadow AI underground, accountability vacuum, risk theater - and how community solves each one.",
    icon: Shield
  }
];

export default function Resources() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<{ id: string; title: string } | null>(null);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistProduct, setWaitlistProduct] = useState<{ id: string; title: string } | null>(null);

  const handleDownloadClick = (resourceId: string, resourceTitle: string) => {
    setSelectedResource({ id: resourceId, title: resourceTitle });
    setModalOpen(true);
  };

  const handleWaitlistClick = (productId: string, productTitle: string) => {
    setWaitlistProduct({ id: productId, title: productTitle });
    setWaitlistOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Resources | Evidencing AI Accountability"
        description="Free AI accountability resources for regulated financial services professionals. AI Skills Mapper, accountability gap guides, compliance tools, and practical frameworks for SM&CR-governed AI."
        canonical="/resources"
      />
      <Navigation />
      
      <DownloadGateModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        resourceTitle={selectedResource?.title || ""}
        resourceId={selectedResource?.id || ""}
      />

      <WaitlistModal
        open={waitlistOpen}
        onOpenChange={setWaitlistOpen}
        productTitle={waitlistProduct?.title || ""}
        productId={waitlistProduct?.id || ""}
      />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-end">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-[0.2em] text-white/60 mb-6">
              RESOURCES
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6" data-testid="text-resources-headline">
              Tools & Insights
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              Everything you need to understand AI adoption and build human infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              ASSESSMENTS & TOOLS
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              Interactive Resources
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {resources.map((resource, index) => {
              const IconComponent = resource.icon;
              
              const cardContent = (
                <div 
                  className={`bg-muted/30 p-8 hover-elevate h-full ${!resource.available ? 'opacity-60' : ''}`}
                  data-testid={`card-resource-${index}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-foreground text-background p-3 flex-shrink-0">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold">{resource.title}</h3>
                        {!resource.available && (
                          <span className="text-xs bg-muted px-2 py-1">Coming Soon</span>
                        )}
                      </div>
                      <p className="text-muted-foreground mb-4">
                        {resource.description}
                      </p>
                      {resource.available && (
                        <div className="flex items-center gap-1 font-medium group">
                          <span>{resource.isExternal ? 'Subscribe' : 'Get Started'}</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );

              if (!resource.available) {
                return <div key={index}>{cardContent}</div>;
              }

              if (resource.isExternal) {
                return (
                  <a 
                    key={index} 
                    href={resource.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                    data-testid={`link-resource-${index}`}
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <Link key={index} href={resource.link} data-testid={`link-resource-${index}`}>
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              GUIDES
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              Reference Materials
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {guides.map((guide, index) => {
              const IconComponent = guide.icon;
              const isPdf = guide.isExternal && guide.link.endsWith("pdf") || guide.link.startsWith("/api/");
              
              const cardContent = (
                <div className="bg-background p-8 hover-elevate h-full">
                  <div className="flex items-start gap-4">
                    <div className="bg-foreground text-background p-3 flex-shrink-0">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{guide.title}</h3>
                      <p className="text-muted-foreground mb-4">
                        {guide.description}
                      </p>
                      <div className="flex items-center gap-1 font-medium group">
                        {isPdf ? (
                          <>
                            <Download className="w-4 h-4" />
                            <span>Download PDF</span>
                          </>
                        ) : (
                          <>
                            <span>Read Guide</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );

              if (guide.isExternal) {
                return (
                  <a key={index} href={guide.link} target="_blank" rel="noopener noreferrer" className="block" data-testid={`link-guide-${index}`}>
                    {cardContent}
                  </a>
                );
              }

              return (
                <Link key={index} href={guide.link} data-testid={`link-guide-${index}`}>
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Premium Resources Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6">
              PREMIUM RESOURCES
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-background mb-4">
              Paid Downloads
            </h2>
            <p className="text-lg text-background/70 leading-relaxed max-w-2xl">
              In-depth tools and frameworks for GRC professionals who want to lead in the AI era. PDF delivered to your inbox immediately after purchase.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {paidDownloadables.map((item, index) => {
              const IconComponent = item.icon;

              if (item.comingSoon) {
                return (
                  <div key={item.id} className="bg-background/10 p-8 flex flex-col h-full opacity-90" data-testid={`card-paid-resource-${index}`}>
                    <div className="flex items-start gap-4 mb-6 flex-1">
                      <div className="bg-background/40 text-foreground p-3 flex-shrink-0">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-xl font-bold text-background leading-tight">{item.title}</h3>
                          <span className="flex items-center gap-1 text-xs font-semibold text-background bg-background/20 px-2 py-1 uppercase tracking-wide">
                            <Clock className="w-3 h-3" /> Coming Soon
                          </span>
                        </div>
                        <p className="text-sm text-background/60 mb-3">{item.subtitle}</p>
                        <p className="text-background/60 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleWaitlistClick(item.id, item.title)}
                      className="flex items-center gap-2 font-medium text-background hover:text-background/70 transition-colors text-left"
                      data-testid={`button-waitlist-${item.id}`}
                    >
                      <span>Join Waiting List</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              }

              return (
                <Link key={item.id} href={`/resources/products/${item.id}`} data-testid={`link-paid-resource-${index}`}>
                  <div className="bg-background/10 p-8 flex flex-col h-full hover-elevate cursor-pointer" data-testid={`card-paid-resource-${index}`}>
                    <div className="flex items-start gap-4 mb-6 flex-1">
                      <div className="bg-background text-foreground p-3 flex-shrink-0">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-xl font-bold text-background leading-tight">{item.title}</h3>
                          <div className="flex items-center gap-2" data-testid={`text-price-${item.id}`}>
                            {item.originalPrice && (
                              <span className="text-sm text-background/40 line-through">{item.originalPrice}</span>
                            )}
                            <span className="text-sm font-bold text-background bg-background/20 px-3 py-1">
                              {item.price}{item.originalPrice ? " Sale" : ""}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-background/60 mb-3">{item.subtitle}</p>
                        <p className="text-background/70 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 font-medium text-background group">
                      <span>View &amp; Buy</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <p className="mt-8 text-center text-background/50 text-sm">
            Secure payment via Stripe. PDF delivered by email within minutes of purchase.
          </p>
        </div>
      </section>

      {/* Downloadable Resources Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              DOWNLOADS
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              Free Resources
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {downloadables.map((item, index) => {
              const IconComponent = item.icon;
              
              return (
                <button 
                  key={index} 
                  onClick={() => handleDownloadClick(item.id, item.title)}
                  className="block text-left w-full"
                  data-testid={`button-download-${index}`}
                >
                  <div className="bg-muted/30 p-8 hover-elevate h-full">
                    <div className="flex items-start gap-4">
                      <div className="bg-foreground text-background p-3 flex-shrink-0">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{item.subtitle}</p>
                        <p className="text-muted-foreground mb-4">
                          {item.description}
                        </p>
                        <div className="flex items-center gap-2 font-medium group">
                          <Download className="w-4 h-4" />
                          <span>Get Free PDF</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Persona Pain Point Libraries Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              PERSONA GUIDES
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-4">
              Pain Point Libraries
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              One-pagers for each key persona, capturing the 5 blockers they face and how community-driven AI adoption solves each one.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personaGuides.map((item, index) => {
              const IconComponent = item.icon;
              
              return (
                <button 
                  key={index} 
                  onClick={() => handleDownloadClick(item.id, item.title)}
                  className="block text-left w-full"
                  data-testid={`button-persona-${index}`}
                >
                  <div className="bg-background p-6 hover-elevate h-full">
                    <div className="flex items-start gap-4">
                      <div className="bg-foreground text-background p-3 flex-shrink-0">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{item.subtitle}</p>
                        <p className="text-sm text-muted-foreground mb-4">
                          {item.description}
                        </p>
                        <div className="flex items-center gap-2 text-sm font-medium group">
                          <Download className="w-4 h-4" />
                          <span>Get Free PDF</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
            Ready to close the adoption gap?
          </h2>
          <p className="text-xl text-background/80 leading-relaxed mb-12 max-w-2xl mx-auto">
            Book a 30-minute assessment to diagnose your AI adoption gaps and get personalized recommendations.
          </p>
          
          <Button 
            size="lg"
            className="bg-background text-foreground font-medium px-8 py-6 text-base group hover:bg-background/90"
            data-testid="button-resources-book"
            onClick={scrollToDemo}
          >
            Book Your Assessment
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
