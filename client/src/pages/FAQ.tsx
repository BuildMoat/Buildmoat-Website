import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { trackEvent } from "@/lib/analytics";

export default function FAQ() {
  const faqItems = [
    {
      question: "What problem does BuildMoat solve?",
      answer: "Organizations spend millions on AI tools but only 15-20% of people use them daily. The problem isn't technology. It's missing human infrastructure. BuildMoat builds the community layer that drives behavior change at scale: champion networks, peer learning systems, and adoption infrastructure."
    },
    {
      question: "What is human infrastructure for AI?",
      answer: "It's the organizational systems that make AI adoption actually work: Champion networks (peers who demonstrate value), Communities of practice (spaces for sharing and learning), Peer learning rituals (ongoing, not one-time), Operating models (who owns what, escalation rules), and Tribal identity (cultural norms around AI use). Technology gets deployed. Behavior gets adopted through human infrastructure."
    },
    {
      question: "Why do most AI adoption programs fail?",
      answer: "They focus on technology, training, and policies. They skip the community layer. Typical approach: Deploy tools → Run training → Set policies → Hope for adoption. What actually works: Identify champions → Build peer learning → Create identity → Adoption spreads organically. Mandates create compliance (stops when pressure stops). Community creates culture (continues because \"it's how we work\")."
    },
    {
      question: "What is The MOAT Framework?",
      answer: "MOAT v2.0 is our proprietary human infrastructure framework that moves organisations from 15% to 70%+ daily AI usage. M - Mindset & Anxiety Reduction (reduce fear, build voluntary experimentation). O - Operations & Workflow Integration (embed AI into existing tools and daily work). A - Adoption Habits & Peer-Led Scaling (build habits through champions, not mandates). T - Transformation & Lasting Moat (turn adoption into a permanent competitive advantage). Every BuildMoat service applies this framework to specific AI adoption challenges."
    },
    {
      question: "What does BuildMoat actually do?",
      answer: "We build the human infrastructure that turns AI investments into daily habits. We don't: Deploy technology, Run training workshops, or Write policies. We do: Identify and empower champions, Build peer learning systems, Create communities of practice, Design adoption infrastructure, and Measure behavior change. Result: 15% → 75%+ daily usage in 90-180 days."
    },
    {
      question: "How is BuildMoat different from change management firms?",
      answer: "Change management firms run programs. We build infrastructure. They do: Project-based engagements, Training workshops, Communication plans, Stakeholder management. We do: Permanent adoption capability, Champion networks, Peer learning systems, Community infrastructure. Their work ends when the project ends. Our work creates systems that compound."
    },
    {
      question: "Who is BuildMoat for?",
      answer: "Enterprise AI leaders across Financial Services, Technology, and Consulting. You're a fit if: You've invested in AI but see low daily usage, You're piloting agents without clear governance, Frontline teams are resistant or using shadow AI, You need infrastructure, not more tools. Typical roles: Head of AI, Change Directors, VP Operations, Head of Innovation, Risk Leads."
    },
    {
      question: "What services do you offer?",
      answer: "Five specialized services, all powered by The MOAT Framework: Agent Readiness - Governance for autonomous AI (90 days), AI Adoption Offices - Permanent adoption capability (90-120 days), Workflow Design - From model debates to daily usage (60-90 days), Behavioral Pilots - Frontline-led adoption (30-60 days), Participatory Governance - Community-created rules (90 days). Plus transformation programs (6-12 months) combining multiple services."
    },
    {
      question: "How do I choose the right service?",
      answer: "Start with a free 30-minute assessment. We'll diagnose where adoption is breaking down and recommend the right approach. Quick guide: Need quick validation? → Behavioral Pilot. Piloting agents? → Agent Readiness. Need permanent capability? → Adoption Office. Teams debate tools? → Workflow Design. Shadow AI issues? → Participatory Governance. Enterprise-wide? → Transformation Program."
    },
    {
      question: "How long does it take to see results?",
      answer: "30 days: Early adoption signals (champion activity, peer sharing). 90 days: Measurable behavior change (usage rates climbing). 180 days: Sustained adoption (75%+ daily usage, self-reinforcing). 12+ months: Infrastructure compounds (competitive advantage). Timelines vary by service and starting point, but the pattern is consistent."
    },
    {
      question: "What results can I expect?",
      answer: "Typical outcomes (90-180 days): 15-20% daily usage → 75%+ daily usage, Zero champions → 50-200 active advocates, Siloed adoption → Cross-functional learning, Training dependency → Peer-driven spread, Compliance mindset → Cultural identity. Longer-term (12+ months): Self-sustaining adoption infrastructure, Lower training costs and higher usage rates, Community becomes competitive advantage, Capability that compounds over time."
    },
    {
      question: "Can we implement The MOAT Framework ourselves?",
      answer: "Yes, if you have: Internal change/community expertise, Executive commitment and resources, Time to learn and iterate, Willingness to measure and adjust. We offer: Self-directed (Download framework, implement yourself), Guided (Workshops + ongoing advisory), Full-service (We build it with you). Most organizations choose guided or full-service for speed and proven methodology."
    },
    {
      question: "Do you only work on AI adoption?",
      answer: "MOAT applies to two areas. Primary: Internal AI adoption (most common) - Build human infrastructure that drives daily AI usage at scale. Secondary: External community defensibility (strategic) - Build customer/partner communities that create competitive advantages. The framework works for both. Same methodology, different application."
    },
    {
      question: "Does this work in regulated industries?",
      answer: "Yes. Especially well. Regulated industries (financial services, healthcare, manufacturing) face unique challenges: Frontline professional skepticism, Risk paralysis, Compliance complexity, Union concerns. Our Behavioral Pilots service is designed specifically for these contexts - co-designed with frontline experts, not imposed by IT. Case study: Deloitte UK went from 25% to 75% adoption in audit practice using community infrastructure."
    },
    {
      question: "Do you work internationally?",
      answer: "Yes. We work with organizations across UK, Europe, North America, and APAC. Services delivered remotely or on-site as needed. The MOAT Framework translates across geographies - human infrastructure principles are universal."
    },
    {
      question: "How do you measure success?",
      answer: "We track behavior change, not vanity metrics. Adoption metrics: Daily active users (%), Time saved per user/week, Peer stories shared monthly, Organic referral rate. Infrastructure metrics: Champion emergence rate, Community participation, Cross-team collaboration, Identity language adoption. Business impact: Usage trajectory (15% → 75%+), Productivity gains, Reduced training dependency, Capability retention."
    },
    {
      question: "What does a typical engagement look like?",
      answer: "Discovery (Week 1-2): Diagnose where adoption is breaking down, identify root causes, recommend service approach. Foundation (Weeks 3-6): Identify champions, design peer learning infrastructure, launch communities of practice. Activation (Weeks 7-12): Scale champion networks, measure behavior change, adjust based on data. Sustainment (Month 4+): Transfer ownership to internal teams, ongoing advisory as needed. Exact structure depends on service chosen."
    },
    {
      question: "How much does it cost?",
      answer: "The AI Authority & Value Assessment is free and takes about five minutes to complete. It explores one agent workflow, its commercial opportunity, delegated authority, controls, evidence and institutional accountability. The results are indicative, not a compliance determination or deployment approval."
    },
    {
      question: "What's the first step?",
      answer: "Start the free AI Authority & Value Assessment and answer questions about one agent workflow. You will see personalised findings across seven dimensions and receive a detailed report with a recommended next step."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="FAQs — AI Accountability, SM&CR & FCA Compliance"
        description="Answers to common questions about AI accountability in regulated financial services, SM&CR obligations, named individual responsibilities, human oversight requirements, and how BuildMoat works."
        canonical="/faq"
      />
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-faq-headline">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Direct, honest answers about AI adoption and how BuildMoat can help.
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="border border-foreground/10 px-6"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline py-6" data-testid={`question-${index}`}>
                  {index + 1}. {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground pb-6">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <p className="text-xl font-bold mb-4">Still have questions?</p>
            <p className="text-muted-foreground mb-6">Email: hello@buildmoat.co.uk</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment" onClick={() => trackEvent("authority_assessment_cta_clicked", "assessment", "faq_footer")}>
                <Button
                  variant="default"
                  className="px-8"
                  data-testid="button-book-assessment"
                >
                  Start AI Authority &amp; Value Assessment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  variant="outline" 
                  className="px-8"
                  data-testid="button-contact"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
