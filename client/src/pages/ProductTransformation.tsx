import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

export default function ProductTransformation() {
  const whatYouGain = [
    {
      title: "Strategic Clarity",
      description: "Audit revealing which capabilities AI will commoditise versus what builds lasting moats."
    },
    {
      title: "Team Capability",
      description: "Product Managers certified in The MOAT Framework™ with an enhanced Agile playbook for defensibility."
    },
    {
      title: "Measurable Impact",
      description: "15-25 defensibility features shipped with live dashboard tracking."
    },
    {
      title: "Competitive Advantage",
      description: "Network effects that scale with growth and tribal identity creating switching costs competitors cannot overcome."
    }
  ];

  const idealFor = [
    "Product-led SaaS organisations with £5M+ ARR",
    "Teams of 3-15 product managers",
    "Facing commoditisation or price pressure",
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
              Product Defensibility Programme
            </h1>
            <p className="text-2xl md:text-3xl font-bold mb-4">
              Transform product teams from shipping features to building moats
            </p>
            <p className="text-xl text-muted-foreground">
              12-Week Embedded Programme
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-12">
            <Card className="border-l-4 border-l-foreground">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed mb-4">
                  A 12-week embedded programme that equips product teams to build defensibility into everything they ship. Integrated seamlessly into your existing Agile practices.
                </p>
                <p className="text-lg leading-relaxed font-bold">
                  Your competitors' AI can replicate features. It cannot replicate the identity layers, contribution loops, and network effects your teams will learn to build.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* The Challenge */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
            <p className="text-lg leading-relaxed mb-4">
              Your product teams are shipping features faster than ever. But AI is commoditising them just as quickly.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Competitors replicate your roadmap in months. Your features become table stakes before they drive revenue. Differentiation feels impossible when everyone has access to the same AI tools.
            </p>
            <p className="text-lg leading-relaxed">
              You don't need to ship more features. You need to build defensibility infrastructure that creates genuine moats: network effects, tribal identity, and organic leadership that AI cannot replicate.
            </p>
          </div>

          {/* What You Gain */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">What You Gain</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {whatYouGain.map((item, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-base text-muted-foreground">{item.description}</p>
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
                  <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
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
                      <p className="text-base">Includes all MOAT Framework™ training and certification</p>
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
                  <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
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

              <Card>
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

          {/* Best For */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Best For</h2>
            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="space-y-3">
                  {idealFor.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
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
            <Card>
              <CardContent className="p-6">
                <div className="space-y-3">
                  {notAFitIf.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 mt-0.5 flex-shrink-0 rounded-full border-2 border-muted-foreground" />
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
