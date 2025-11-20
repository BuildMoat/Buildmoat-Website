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
          <Accordion type="multiple" defaultValue={["about-moat-framework"]} className="space-y-6">
            {/* Category 1: About The MOAT Framework */}
            <div className="border border-foreground/10 rounded-sm p-6" data-testid="category-moat-framework">
              <h2 className="text-2xl font-bold mb-6">About The MOAT Framework<sup>™</sup></h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="trademarked" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-trademarked">
                    Is The MOAT Framework<sup>™</sup> trademarked?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    Yes. The MOAT Framework™ is a trademark of BuildMoat. The acronym and structure (Mission Alignment, Organic Leadership, Authentic Engagement, Tribal Identity) are original to BuildMoat.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="what-is-moat-framework" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-moat-framework">
                    What is The MOAT Framework<sup>™</sup>?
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

                <AccordionItem value="buffett-moat" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-buffett-moat">
                    How is this different from Warren Buffett's economic moat concept?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>Buffett's idea helps investors identify defensible companies.</p>
                      <p className="font-semibold">The MOAT Framework<sup>™</sup> helps builders create defensible companies.</p>
                      <p>Both are useful, and they complement each other. Traditional moats matter less as AI removes structural advantages. Community moats matter more as identity and belonging become the real sources of defensibility.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="traditional-and-community" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-traditional-community">
                    Can traditional moats and community moats work together?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>Yes. The strongest companies combine both.</p>
                      <p>Apple and Tesla are examples. They have scale and technology advantages, but their real strength comes from community identity and loyal tribes.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="applies-to-every-company" className="border-b-0">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-applies-every-company">
                    Does The MOAT Framework<sup>™</sup> apply to every company?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>It applies to any company facing AI commoditization, rising competition or declining differentiation.</p>
                      <p className="font-semibold">It is less relevant for:</p>
                      <ul className="space-y-2 pl-6">
                        <li>Industries with no customer choice</li>
                        <li>Extremely regulated markets</li>
                        <li>Ultra-low-margin commodities</li>
                      </ul>
                      <p className="pt-3">It is most valuable where identity, belief and belonging influence customer decisions.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Category 2: Timeline & Results */}
            <div className="border border-foreground/10 rounded-sm p-6" data-testid="category-timeline-results">
              <h2 className="text-2xl font-bold mb-6">Timeline & Results</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="how-long" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-how-long">
                    How long does it take to build a community moat?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>Most companies begin to see early movement in 3 to 6 months.</p>
                      <p>A strong community moat forms within 12 to 18 months.</p>
                      <p>This is far faster than traditional moats, which often take 5 to 10 years.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="roi" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-roi">
                    What kind of ROI can we expect?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p className="font-semibold">Companies typically see:</p>
                      <ul className="space-y-2 pl-6">
                        <li>30 to 50 percent reduction in CAC</li>
                        <li>40 to 60 percent reduction in churn</li>
                        <li>2 to 3 times increase in LTV</li>
                        <li>Payback periods between 2 and 4 months</li>
                      </ul>
                      <p className="pt-3">These results come from replacing expensive acquisition with organic community-driven growth.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="measure" className="border-b-0">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-measure">
                    How do we measure a community moat?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p className="font-semibold">There are five core metrics:</p>
                      <ol className="space-y-2 pl-6 list-decimal">
                        <li><strong>Advocate Identification Rate</strong> – how many new advocates you uncover each month</li>
                        <li><strong>Community Defense Score</strong> – how often customers defend you publicly</li>
                        <li><strong>Organic Referral Percentage</strong> – how much growth is driven by the community</li>
                        <li><strong>Tribal Language Adoption</strong> – how often customers use shared identity language</li>
                        <li><strong>LTV Difference</strong> – the gap between community members and non-members</li>
                      </ol>
                      <p className="pt-3">These show the true strength of your community moat.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Category 3: Applicability & Fit */}
            <div className="border border-foreground/10 rounded-sm p-6" data-testid="category-applicability">
              <h2 className="text-2xl font-bold mb-6">Applicability & Fit</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="b2b" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-b2b">
                    Does this work for B2B companies?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>Yes. Some of the best examples are B2B companies.</p>
                      <p>Tools like Linear, Notion and Figma built their growth on community, not just features.</p>
                      <p>B2B communities often form strong identity because team culture is a big factor in product choice.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="transactional" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-transactional">
                    What if our industry is very transactional?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>Every industry has shared beliefs customers hold.</p>
                      <p>The goal is not to create "a community forum."</p>
                      <p>It is to uncover the deeper values and identity behind customer choices. Even industries like insurance, banking or utilities can build community when they focus on belief-led alignment.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="dont-want-community" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-dont-want">
                    What if our customers don't want community?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>Customers may not ask for community, but they always want belonging.</p>
                      <p>People want connection, recognition and shared identity. The right environment encourages this naturally. Most companies assume "customers don't want community" because they have never built a space where belonging happens.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="small-vs-big" className="border-b-0">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-small-vs-big">
                    Can small companies compete with big companies using this?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>Yes. In fact, small companies often have an advantage.</p>
                      <p>They can build community culture faster, with more authenticity, and without bureaucracy.</p>
                      <p>Community moats reward speed, clarity and belief — not size.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Category 4: Working With BuildMoat */}
            <div className="border border-foreground/10 rounded-sm p-6" data-testid="category-working-with">
              <h2 className="text-2xl font-bold mb-6">Working With BuildMoat</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="diy" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-diy">
                    Can we build this ourselves without external help?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>You can, but success rates vary.</p>
                      <p>The MOAT Audit gives a complete blueprint for DIY implementation, but many teams struggle because they:</p>
                      <ul className="space-y-2 pl-6">
                        <li>Miss most of their hidden advocates</li>
                        <li>Build superficial engagement instead of true connection</li>
                        <li>Over-focus on features instead of mission</li>
                        <li>Give up too early, before compounding begins</li>
                      </ul>
                      <p className="pt-3">Guided transformations have a higher success rate, but DIY is possible with discipline and commitment.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="biggest-mistake" className="border-b border-foreground/10">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline" data-testid="question-biggest-mistake">
                    What is the biggest mistake companies make?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pt-4 pb-2">
                    <div className="space-y-3">
                      <p>Treating community as a marketing tactic instead of a strategic foundation.</p>
                      <p>Community moats require long-term commitment, leadership alignment, and authenticity.</p>
                      <p>A "quick win" mindset does not work. A cultural commitment does.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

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

            {/* Category 5: Still Unsure? */}
            <div className="border border-foreground/10 rounded-sm p-6" data-testid="category-still-unsure">
              <h2 className="text-2xl font-bold mb-6">Still Unsure?</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="right-strategy" className="border-b-0">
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
              </Accordion>
            </div>
          </Accordion>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
