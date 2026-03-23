import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { useEffect } from "react";

export default function CommunityAudit() {
  // SEO: Set page title and meta description with cleanup
  useEffect(() => {
    // Save original values
    const originalTitle = document.title;
    const metaDescription = document.querySelector('meta[name="description"]');
    const originalDescription = metaDescription?.getAttribute("content") || "";
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const originalOgTitle = ogTitle?.getAttribute("content") || "";
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const originalOgDescription = ogDescription?.getAttribute("content") || "";
    const twitterTitle = document.querySelector('meta[property="twitter:title"]');
    const originalTwitterTitle = twitterTitle?.getAttribute("content") || "";
    const twitterDescription = document.querySelector('meta[property="twitter:description"]');
    const originalTwitterDescription = twitterDescription?.getAttribute("content") || "";

    // Set new values
    document.title = "AI Defensibility Diagnostic - 60-Minute Strategic Diagnostic | BuildMoat";
    
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Identify where your business is exposed to AI commoditisation and what defensibility layers you need to build. 60-minute diagnostic with personalised Moat Roadmap."
      );
    }

    if (ogTitle) {
      ogTitle.setAttribute("content", "AI Defensibility Diagnostic - 60-Minute Strategic Diagnostic");
    }

    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Identify where your business is exposed to AI commoditisation and what defensibility layers you need to build. 60-minute diagnostic with personalised Moat Roadmap."
      );
    }

    if (twitterTitle) {
      twitterTitle.setAttribute("content", "AI Defensibility Diagnostic - 60-Minute Strategic Diagnostic");
    }

    if (twitterDescription) {
      twitterDescription.setAttribute(
        "content",
        "Strategic diagnostic to identify vulnerabilities and build defensible competitive advantage."
      );
    }

    // Cleanup: Restore original values when component unmounts
    return () => {
      document.title = originalTitle;
      if (metaDescription) metaDescription.setAttribute("content", originalDescription);
      if (ogTitle) ogTitle.setAttribute("content", originalOgTitle);
      if (ogDescription) ogDescription.setAttribute("content", originalOgDescription);
      if (twitterTitle) twitterTitle.setAttribute("content", originalTwitterTitle);
      if (twitterDescription) twitterDescription.setAttribute("content", originalTwitterDescription);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Hero Section */}
          <div className="mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-4" data-testid="text-moat-audit-headline">
              AI Defensibility Diagnostic
            </h1>
            <p className="text-3xl md:text-4xl font-bold mb-8">
              £500 | 60-Minute Strategic Diagnostic
            </p>
          </div>

          {/* The Challenge */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The Challenge</h2>
            <p className="text-lg leading-relaxed mb-4">
              You sense your business is exposed. Competitors can copy your product. AI can replicate your content. Customers have no real reason to stay. You know you need something defensible, but you're not sure what that looks like for your business, or where to even start building it.
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What It Is</h2>
            <p className="text-lg leading-relaxed mb-4">
              A 60-minute diagnostic session to identify exactly where your business is vulnerable and what you must build to create a defensible moat.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Whether you're starting from zero or already have an audience, customers, or community, we'll assess your current position against the MOAT Framework and map the path from exposed to protected.
            </p>
            
            <h3 className="text-2xl font-bold mb-6">The MOAT Framework</h3>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-bold mb-2">Mission Alignment</h4>
                  <p className="text-base">A cause worth belonging to</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-bold mb-2">Organic Leadership + Ownership Architecture</h4>
                  <p className="text-base">The founder leads naturally while the community feels co-owned. This creates both warmth and structure.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-bold mb-2">Authentic Engagement + Audience Activation</h4>
                  <p className="text-base">Real human connection meets smart participation engineering. This turns interaction into compounding behaviour.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-bold mb-2">Tribal Identity + Trust Transformations</h4>
                  <p className="text-base">A shared identity combined with the emotional transformation that locks people in. This is where defensibility is born.</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-accent/5 border-l-4 border-l-foreground">
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed">
                  Come prepared to look at your business honestly. Leave with clarity, direction, and next-step actions.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* What You'll Gain */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">What You'll Gain</h2>
            <div className="space-y-6">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-3">Vulnerability Assessment</h3>
                  <p className="text-base leading-relaxed">
                    A clear-eyed view of where your business is exposed: the gaps competitors and AI can exploit, and the assets you're underutilising.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-3">Defensibility Audit</h3>
                  <p className="text-base leading-relaxed">
                    An evaluation of what you already have that could become a moat, and what's missing from your competitive foundation.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-3">Personalised Moat Roadmap</h3>
                  <p className="text-base leading-relaxed">
                    The exact steps needed to turn your audience, customers, or members into a competitive advantage that cannot be copied. Sequenced, specific, and actionable.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Who This Is For */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Who This Is For</h2>
            <p className="text-lg leading-relaxed mb-6">
              Founders and business leaders who:
            </p>
            <div className="space-y-3 mb-6">
              {[
                "Feel exposed to competition or AI disruption but aren't sure how to respond",
                "Have an audience or customer base that isn't translating into defensibility",
                "Are starting from zero and want to build strategically from day one",
                "Need clarity before committing time and resources to community building"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* The Session Process */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">The Session Process</h2>
            <div className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-2">Vulnerability Assessment</h3>
                  <p className="text-base">Where your business is exposed and what's at risk</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-2">Defensibility Audit</h3>
                  <p className="text-base">What you have, what's missing, what's possible</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-2">Roadmap Development</h3>
                  <p className="text-base">Personalised action plan with sequenced next steps</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* What Happens Next */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What Happens Next</h2>
            <p className="text-lg leading-relaxed mb-4">
              You'll leave with your personalised Moat Roadmap: a clear document outlining your vulnerabilities, your defensibility opportunities, and the exact steps to start building a competitive advantage that competitors and AI cannot replicate.
            </p>
            <p className="text-xl font-bold leading-relaxed">
              No more guessing. No more feeling exposed. Just clarity and a path forward.
            </p>
          </div>

          {/* Investment Summary */}
          <div className="mb-16">
            <Card className="mb-12 bg-muted/30">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Investment</p>
                    <p className="text-2xl font-bold">£500</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Duration</p>
                    <p className="text-2xl font-bold">60 minutes</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Format</p>
                    <p className="text-2xl font-bold">Virtual</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">Deliverable</p>
                    <p className="text-2xl font-bold">Personalised Roadmap</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="mb-16">
            <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="rounded-full px-10 py-6 text-lg"
                data-testid="button-book-moat-audit"
              >
                Book Your AI Defensibility Diagnostic
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>

          {/* Next Steps */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Next Steps</h2>
            
            <div className="space-y-6">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">Ready to get started?</h3>
                      <p className="text-base text-muted-foreground mb-4">
                        Book your 60-minute AI Defensibility Diagnostic to identify where you're exposed and map your defensibility path.
                      </p>
                      <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
                        <Button variant="default" className="gap-2" data-testid="button-book-audit">
                          Book Accountability Review
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">Want to explore your options first?</h3>
                      <p className="text-base text-muted-foreground mb-4">
                        Take the MOAT Readiness Assessment to see how your business scores against the four pillars.
                      </p>
                      <Link href="/assessment">
                        <Button variant="outline" className="gap-2" data-testid="button-take-assessment">
                          Take Assessment
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">Speak with a BuildMoat Advisor</h3>
                      <p className="text-base text-muted-foreground mb-4">
                        Have questions about the MOAT Audit or want to discuss your specific situation first?
                      </p>
                      <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="gap-2" data-testid="button-speak-advisor">
                          Book Consultation
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
