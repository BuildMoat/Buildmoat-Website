import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export default function ProductTransformation() {
  const whatYouGain = [
    {
      title: "Strategic Clarity",
      items: [
        "Audit revealing which features AI will commoditize vs. what builds lasting moats",
        "MOAT baseline scorecard across Mission, Leadership, Engagement, and Identity",
        "12-month community roadmap aligned with business goals"
      ]
    },
    {
      title: "Team Capability",
      items: [
        "Product Managers certified in The MOAT Framework<sup>™</sup>",
        "Enhanced Agile playbook (user stories, backlog, sprint planning)",
        "Design pattern library for community-driven features",
        "Self-sufficient teams sustaining MOAT practices"
      ]
    },
    {
      title: "Measurable Impact",
      items: [
        "15–25 community features shipped",
        "Live dashboard tracking connection, contribution, and leadership metrics",
        "Proven uplift in retention, referrals, and pricing power",
        "Transformation report with ROI"
      ]
    },
    {
      title: "Competitive Advantage",
      items: [
        "Network effects that scale with growth",
        "Tribal identity creating emotional switching costs",
        "Organic leadership that AI cannot replicate",
        "Distinct market positioning beyond feature parity"
      ]
    }
  ];

  const idealFor = [
    "Product-led SaaS organizations with £5M+ ARR",
    "Teams of 3–15 product managers",
    "Facing commoditization or price pressure",
    "Seeing competitors replicate features faster with AI",
    "Struggling to differentiate beyond features",
    "Ready to embed defensibility into Agile delivery"
  ];

  const notAFitIf = [
    "Pre-product-market fit",
    "No Agile foundation in place",
    "Seeking short-term tactical fixes"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4" data-testid="text-product-transformation-headline">
              Product MOAT-Enhanced Agile Transformation
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground mb-8">
              12-Week Embedded Programme
            </p>
          </div>

          {/* The Challenge */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
            <p className="text-lg leading-relaxed mb-4">
              Your product teams are shipping features faster than ever. But AI is commoditizing them just as quickly.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Competitors replicate your roadmap in months. Your features become table stakes before they drive revenue. Differentiation feels impossible when everyone has access to the same AI tools.
            </p>
            <p className="text-lg leading-relaxed">
              You don't need to ship more features. You need to build community infrastructure that creates genuine moats—network effects, tribal identity, and organic leadership that AI cannot replicate.
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">What It Is</h2>
            <p className="text-xl leading-relaxed mb-4 font-bold">
              A 12-week embedded programme that transforms product teams from shipping features to building defensible community moats.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              We work directly inside your Agile workflows—sprint planning, backlog grooming, user stories, standups—to systematically replace commoditizable features with community-building infrastructure.
            </p>
            <p className="text-lg leading-relaxed">
              This isn't a separate "community initiative." It's a complete transformation of how your product teams think, plan, and ship—embedding The MOAT Framework<sup>™</sup> directly into your existing practices.
            </p>
          </div>

          {/* What You Gain */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">What You Gain</h2>
            <div className="space-y-6">
              {whatYouGain.map((section, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                    <div className="space-y-2">
                      {section.items.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <p className="text-base">{item}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Investment */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">Investment</h2>
            <div className="space-y-6">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">Core Programme</h3>
                    <span className="text-2xl font-bold">£120,000</span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">12 weeks embedded with your product teams</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">Up to 50 team members</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">Includes all MOAT Framework<sup>™</sup> training and certification</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">Enhanced Agile playbook and design patterns</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">Enterprise Programme</h3>
                    <span className="text-2xl font-bold">£180,000</span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">16 weeks for deeper transformation</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">Up to 100 team members</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">Extended coaching and support</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">Multi-team coordination and alignment</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-3">Flexible Payment Options</h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">Upfront payment (5% discount)</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">Milestone-based payments</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <p className="text-base">Monthly installments</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Ideal For */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Ideal For</h2>
            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="space-y-3">
                  {idealFor.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" />
                      <p className="text-base">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Not A Fit If */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Not A Fit If</h2>
            <Card className="border-destructive/20">
              <CardContent className="p-6">
                <div className="space-y-3">
                  {notAFitIf.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 mt-0.5 flex-shrink-0 rounded-full border-2 border-destructive" />
                      <p className="text-base text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="border-t pt-12">
            <div className="text-center">
              <p className="text-xl mb-6">
                Ready to transform your product teams from feature factories to moat builders?
              </p>
              <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  className="rounded-full px-12 group"
                  data-testid="button-book-discovery-call"
                >
                  <span>Book Your Discovery Call</span>
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <p className="text-sm text-muted-foreground mt-4">
                30-minute exploratory call to assess fit and answer questions
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
