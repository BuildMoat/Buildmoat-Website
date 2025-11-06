import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-faq-headline">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Direct, honest answers — no jargon, no fluff.
            </p>
          </div>

          {/* FAQ Accordions */}
          <Accordion type="multiple" defaultValue={["about-buildmoat"]} className="space-y-6">
            {/* Category 1: About BuildMoat */}
            <div className="border border-foreground/10 rounded-sm p-6" data-testid="category-about-buildmoat">
              <h2 className="text-2xl font-bold mb-6">About BuildMoat</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="what-is-buildmoat" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-what-is-buildmoat">
                    What is BuildMoat?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    BuildMoat helps businesses build AI-proof competitive advantage through community. We don't run engagement campaigns or chase vanity metrics — we show you if community should be your strategic moat, and how to build it intentionally.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="what-is-moat-framework" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-moat-framework">
                    What is the MOAT Framework?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p><strong>M</strong> — Mission Alignment</p>
                      <p><strong>O</strong> — Organic Leadership</p>
                      <p><strong>A</strong> — Authentic Engagement</p>
                      <p><strong>T</strong> — Tribal Identity</p>
                      <p className="pt-3">It's a structured method for creating loyalty, advocacy, and defensibility that competitors can't copy.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="how-different" className="border-b-0">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-how-different">
                    How is BuildMoat different from traditional community consultants?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <p className="mb-3">Other consultants focus on engagement.</p>
                    <p className="font-semibold mb-2">We focus on competitive advantage:</p>
                    <ul className="space-y-2 pl-6">
                      <li>Lower CAC</li>
                      <li>Higher retention & LTV</li>
                      <li>Price immunity</li>
                      <li>Strong defensibility</li>
                    </ul>
                    <p className="pt-3">We speak business strategy, not community jargon.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Category 2: Community as a Competitive Moat */}
            <div className="border border-foreground/10 rounded-sm p-6" data-testid="category-competitive-moat">
              <h2 className="text-2xl font-bold mb-6">Community as a Competitive Moat</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="why-now" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-why-now">
                    Why does community matter now?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    Because AI is commoditizing everything — and customer acquisition costs are rising across every channel. Community built on shared identity is the one advantage AI cannot copy.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="ai-proof" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-ai-proof">
                    What makes community "AI-proof"?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <p className="mb-2">AI can replicate features, workflows, and content.</p>
                    <p>AI cannot replicate belonging, identity, or loyalty.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="right-for-every" className="border-b-0">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-right-for-every">
                    Is community right for every business?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    No. Community works when your customers share identity or belief — not when they buy strictly on price. If community isn't right for you, we say so clearly.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Category 3: Working With BuildMoat */}
            <div className="border border-foreground/10 rounded-sm p-6" data-testid="category-working-with">
              <h2 className="text-2xl font-bold mb-6">Working With BuildMoat</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="where-start" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-where-start">
                    Where do most organisations start?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    With a strategic diagnostic to determine whether community should be part of your competitive strategy — and what the first 90 days should look like.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="not-working" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-not-working">
                    What if we already have a community that isn't working?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    Then we reposition it around identity, purpose, and belonging — instead of tactics and incentives.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="how-long" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-how-long">
                    How long does it take to build a defensible moat?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    Expect 12–18 months for true defensibility. Community is not a campaign — it's a competitive strategy.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="platforms" className="border-b-0">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-platforms">
                    Do you build platforms or technology?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <p className="mb-2">We recommend and configure platforms, but the platform is only 10% of success.</p>
                    <p>The real moat is identity, leadership, and shared belief.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Category 4: Still Unsure? */}
            <div className="border border-foreground/10 rounded-sm p-6" data-testid="category-still-unsure">
              <h2 className="text-2xl font-bold mb-6">Still Unsure?</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="right-strategy" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-right-strategy">
                    How do we know if community is the right strategy for us?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <p className="mb-4">Book a 15-minute Moat Fit Call.</p>
                    <p className="mb-2">No selling. No pressure.</p>
                    <p className="mb-6">Just clarity.</p>
                    <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
                      <Button 
                        variant="default" 
                        className="rounded-full px-8"
                        data-testid="button-book-moat-call"
                      >
                        Book Moat Fit Call
                      </Button>
                    </a>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="outside-uk" className="border-b-0">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-outside-uk">
                    Do you work outside the UK?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    Yes — most work is delivered remotely.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </Accordion>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
