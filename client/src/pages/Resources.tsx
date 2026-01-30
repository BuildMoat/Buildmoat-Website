import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, FileText, Mail, Book, ClipboardCheck, Users, Briefcase, HelpCircle, MessageSquare, Building2, Download, Heart, TrendingUp, UserCog, RefreshCcw, Settings, Lightbulb, Shield } from "lucide-react";
import DownloadGateModal from "@/components/DownloadGateModal";
import heroImage from '@assets/pexels-pavel-danilyuk-7674852_1768731474746.jpg';

const resources = [
  {
    title: "AI Consumption Gap Calculator",
    description: "Measure the gap between your AI spend and actual usage. Get personalized intervention recommendations.",
    link: "/ai-consumption-calculator",
    isExternal: false,
    icon: TrendingUp,
    available: true
  },
  {
    title: "AI Defensibility Assessment",
    description: "Measure your business exposure to AI commoditisation and discover how to build a moat in the AI era.",
    link: "/assessment",
    isExternal: false,
    icon: ClipboardCheck,
    available: true
  },
  {
    title: "AI Product Readiness Assessment",
    description: "Evaluate your product's defensibility against AI replication and get actionable recommendations.",
    link: "/product-assessment",
    isExternal: false,
    icon: FileText,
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
  {
    title: "MOAT Implementation Playbook",
    description: "Step-by-step guide to building your moat using the MOAT Framework.",
    link: "#",
    isExternal: false,
    icon: Book,
    available: false
  }
];

const guides = [
  {
    title: "The AI Adoption Office",
    description: "A reference model for enterprise AI adoption. Learn how to build the permanent function that turns deployed AI into sustained behavior change.",
    link: "/guides/ai-adoption-office",
    icon: Building2
  },
  {
    title: "Agent Productionization in the Enterprise",
    description: "A board-level perspective on scaling AI agents safely, credibly, and at pace. Why agent productionization is a leadership challenge, not a software problem.",
    link: "/guides/agent-productionization",
    icon: ClipboardCheck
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
  }
];

const personaGuides = [
  {
    id: "persona-head-of-ai",
    title: "Head of AI",
    subtitle: "From Shelfware Shame to Strategic Success",
    description: "Shelfware shame, pilot purgatory, tool fragmentation, executive skepticism, middle manager freeze—and how community solves each one.",
    icon: UserCog
  },
  {
    id: "persona-change-director",
    title: "Change Director",
    subtitle: "Breaking Through Culture Inertia",
    description: "Culture inertia, engagement theater, competing priorities, measurement ambiguity, invisible adoption—and how community solves each one.",
    icon: RefreshCcw
  },
  {
    id: "persona-vp-operations",
    title: "VP Operations",
    subtitle: "From Error Liability to Controlled Acceleration",
    description: "Error liability, black box anxiety, process integration chaos, shadow AI proliferation, scaling inconsistency—and how community solves each one.",
    icon: Settings
  },
  {
    id: "persona-head-of-innovation",
    title: "Head of Innovation",
    subtitle: "Escaping Pilot Purgatory",
    description: "Pilot purgatory, business unit skepticism, scale handoff failures, resource competition, metrics misalignment—and how community solves each one.",
    icon: Lightbulb
  },
  {
    id: "persona-risk-compliance",
    title: "Risk & Compliance Lead",
    subtitle: "From Prohibition to Participatory Governance",
    description: "PII panic, EU AI Act ambiguity, shadow AI underground, accountability vacuum, risk theater—and how community solves each one.",
    icon: Shield
  }
];

const pages = [
  {
    title: "Home",
    description: "Learn how we build human infrastructure that closes the AI adoption gap.",
    link: "/",
    icon: Users
  },
  {
    title: "About Us",
    description: "Meet our team and learn about our mission, values, and approach.",
    link: "/about",
    icon: Users
  },
  {
    title: "Services",
    description: "Explore our AI adoption services from assessments to full transformation programs.",
    link: "/services",
    icon: Briefcase
  },
  {
    title: "The MOAT Framework",
    description: "The methodology that turns 15% AI usage into 75% through human infrastructure.",
    link: "/moat-framework",
    icon: Book
  },
  {
    title: "30-Day Pilot",
    description: "Join the waitlist for our 30-Day AI Adoption Pilot program.",
    link: "/30-day-pilot",
    icon: ClipboardCheck
  },
  {
    title: "Workshop",
    description: "Sign up for our BuildMoat Workshop on AI adoption.",
    link: "/workshop",
    icon: Users
  },
  {
    title: "FAQ",
    description: "Answers to frequently asked questions about BuildMoat and the MOAT Framework.",
    link: "/faq",
    icon: HelpCircle
  },
  {
    title: "Contact",
    description: "Get in touch with our team to discuss your AI adoption challenges.",
    link: "/contact",
    icon: MessageSquare
  }
];

export default function Resources() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<{ id: string; title: string } | null>(null);

  const handleDownloadClick = (resourceId: string, resourceTitle: string) => {
    setSelectedResource({ id: resourceId, title: resourceTitle });
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <DownloadGateModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        resourceTitle={selectedResource?.title || ""}
        resourceId={selectedResource?.id || ""}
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
              
              return (
                <Link key={index} href={guide.link} data-testid={`link-guide-${index}`}>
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
                          <span>Read Guide</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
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

      {/* Site Pages Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              EXPLORE
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              Site Pages
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pages.map((page, index) => {
              const IconComponent = page.icon;
              
              return (
                <Link key={index} href={page.link} data-testid={`link-page-${index}`}>
                  <div className="bg-background p-6 hover-elevate h-full">
                    <IconComponent className="w-6 h-6 mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-bold mb-2">{page.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {page.description}
                    </p>
                    <div className="flex items-center gap-1 text-sm font-medium group">
                      <span>Visit</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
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
          
          <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
            <Button 
              size="lg"
              className="bg-background text-foreground font-medium px-8 py-6 text-base group hover:bg-background/90"
              data-testid="button-resources-book"
            >
              Book Your Assessment
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
