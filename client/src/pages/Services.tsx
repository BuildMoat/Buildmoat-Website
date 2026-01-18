import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Clock, Users, Zap, Building2, Rocket } from "lucide-react";
import heroImage from '@assets/pexels-tima-miroshnichenko-6914042_1768697629858.jpg';

export default function Services() {
  const services = [
    {
      number: "01",
      title: "AI Adoption Assessment",
      duration: "30 minutes. Free.",
      tagline: "Diagnose where your AI adoption is breaking down.",
      deliverables: [
        "Current adoption gaps identified",
        "Root cause analysis (technology vs. human infrastructure)",
        "Recommended service approach",
        "90-day roadmap outline"
      ],
      outcome: "Clear picture of what's blocking adoption and how to fix it.",
      cta: "Book Assessment",
      ctaLink: "https://calendly.com/emekaogb/ai-adoption-assessment",
      icon: Zap
    },
    {
      number: "02",
      title: "Agent Readiness Workshop",
      duration: "Half-day strategic session.",
      tagline: "Prepare for autonomous AI before chaos hits.",
      deliverables: [
        "Agent operating model (ownership, escalation, scope)",
        "Decision matrix (what agents do vs. what humans decide)",
        "Community of practice launch plan",
        "Champion identification framework"
      ],
      bestFor: "Organizations piloting or deploying AI agents without governance structures.",
      cta: "Book Workshop",
      ctaLink: "https://calendly.com/emekaogb/agent-readiness-workshop",
      icon: Users
    },
    {
      number: "03",
      title: "30-Day Behavioral Pilot",
      duration: "Fast validation. Real results.",
      tagline: "Test one workflow. Measure adoption. Scale what works.",
      deliverables: [
        "Champion identification (5-10 early adopters)",
        "Workflow-specific playbook creation",
        "Weekly peer learning sessions",
        "Usage tracking and success metrics",
        "Scale-up roadmap"
      ],
      outcome: "Proof that community-driven adoption works in your context.",
      bestFor: "Teams wanting quick validation before larger investment.",
      cta: "Book Pilot",
      ctaLink: "https://calendly.com/emekaogb/30-day-pilot",
      icon: Clock
    },
    {
      number: "04",
      title: "AI Adoption Office Setup",
      duration: "90 days. Full infrastructure.",
      tagline: "Build the internal function that owns behavior change at scale.",
      deliverables: [
        "Office charter (mandate, metrics, governance)",
        "Champion network across departments",
        "Peer learning infrastructure",
        "Team-specific enablement playbooks",
        "Measurement framework"
      ],
      outcome: "Sustainable infrastructure for continuous AI adoption, not one-time projects.",
      timeline: "90-120 days",
      bestFor: "Enterprises ready to build permanent adoption capability.",
      cta: "Book Discovery Call",
      ctaLink: "https://calendly.com/emekaogb/30min",
      icon: Building2
    },
    {
      number: "05",
      title: "Transformation Program",
      duration: "6-12 months. Enterprise-wide.",
      tagline: "Comprehensive human infrastructure for AI at scale.",
      deliverables: [
        "Adoption office setup",
        "Multiple behavioral pilots across functions",
        "Champion networks (50-200+ advocates)",
        "Participatory governance design",
        "Cross-platform workflow integration",
        "Executive reporting and defensibility metrics"
      ],
      outcome: "15% → 75%+ daily usage. Community infrastructure that compounds into competitive advantage.",
      timeline: "6-12 months",
      bestFor: "Organizations ready for full AI transformation with defensibility built in.",
      cta: "Book Discovery Call",
      ctaLink: "https://calendly.com/emekaogb/30min",
      icon: Rocket
    }
  ];

  const pathFinder = [
    { situation: "Exploring options, need clarity", startHere: "AI Adoption Assessment" },
    { situation: "Piloting agents, need governance", startHere: "Agent Readiness Workshop" },
    { situation: "Want quick proof of concept", startHere: "30-Day Behavioral Pilot" },
    { situation: "Ready to build permanent capability", startHere: "AI Adoption Office Setup" },
    { situation: "Need enterprise-wide transformation", startHere: "Transformation Program" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section - Spacemade Style */}
      <section className="relative min-h-[80vh] flex items-end">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-[0.2em] text-white/60 mb-6">
              OUR SERVICES
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6" data-testid="text-services-headline">
              Human Infrastructure for AI Adoption
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              Five ways to close the gap between deployment and daily usage.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-0">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="py-16 md:py-20 border-b border-foreground/10 first:pt-0"
                data-testid={`service-card-${index}`}
              >
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                  {/* Number & Icon */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                      <span className="text-5xl md:text-6xl font-bold text-foreground/10">
                        {service.number}
                      </span>
                      <service.icon className="w-8 h-8 text-foreground/40 lg:mt-4" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="lg:col-span-6 space-y-6">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold mb-2">{service.title}</h2>
                      <p className="text-lg font-medium text-muted-foreground">{service.duration}</p>
                    </div>
                    
                    <p className="text-xl leading-relaxed">{service.tagline}</p>
                    
                    <div className="space-y-3 pt-4">
                      <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground">YOU GET:</p>
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <p className="text-base text-muted-foreground">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Outcome & CTA */}
                  <div className="lg:col-span-4 space-y-6">
                    {service.outcome && (
                      <div className="p-6 bg-muted/30 space-y-2">
                        <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground">OUTCOME:</p>
                        <p className="text-base font-medium leading-relaxed">{service.outcome}</p>
                      </div>
                    )}
                    
                    {service.timeline && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">Timeline: <span className="font-medium text-foreground">{service.timeline}</span></p>
                      </div>
                    )}
                    
                    {service.bestFor && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground">BEST FOR:</p>
                        <p className="text-sm text-muted-foreground">{service.bestFor}</p>
                      </div>
                    )}
                    
                    <a href={service.ctaLink} target="_blank" rel="noopener noreferrer">
                      <Button 
                        className="w-full bg-foreground text-background font-medium py-6 group"
                        data-testid={`button-service-${index}`}
                      >
                        {service.cta}
                        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Which Path Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-medium tracking-[0.2em] text-background/60 mb-6">
              FIND YOUR PATH
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              Which Path Is Right for You?
            </h2>
          </div>
          
          <div className="space-y-0">
            {pathFinder.map((path, index) => (
              <div 
                key={index} 
                className="grid md:grid-cols-2 gap-4 md:gap-8 py-6 border-b border-background/20 last:border-b-0"
              >
                <p className="text-lg text-background/70">{path.situation}</p>
                <p className="text-xl font-bold">{path.startHere}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
            START HERE
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8">
            Start with an assessment.
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-2xl mx-auto">
            30 minutes. No pitch. Just diagnosis.
          </p>
          
          <a href="https://calendly.com/emekaogb/ai-adoption-assessment" target="_blank" rel="noopener noreferrer">
            <Button 
              size="lg"
              className="bg-foreground text-background font-medium px-10 py-6 text-lg group"
              data-testid="button-services-final-cta"
            >
              Book Your Assessment
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
