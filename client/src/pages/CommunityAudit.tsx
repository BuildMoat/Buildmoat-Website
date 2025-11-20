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
    document.title = "Community Strategy Audit - Strengthen Your Existing Community | Build Moat";
    
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Transform your existing community into a defensible strategic moat using The MOAT Framework™. Deep analysis and 90-day roadmap for £1M-£50M businesses."
      );
    }

    if (ogTitle) {
      ogTitle.setAttribute("content", "Community Strategy Audit - Strengthen Your Existing Community");
    }

    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Transform your existing community into a defensible strategic moat using The MOAT Framework™. Deep analysis and 90-day roadmap for £1M-£50M businesses."
      );
    }

    if (twitterTitle) {
      twitterTitle.setAttribute("content", "Community Strategy Audit - Strengthen Your Existing Community");
    }

    if (twitterDescription) {
      twitterDescription.setAttribute(
        "content",
        "Transform your existing community into a defensible strategic moat using The MOAT Framework™."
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
  const whatWeDo = [
    {
      number: "1",
      title: "Assess the strategic strength of your current community",
      description: "We analyse your customer base, engagement patterns and behavioural signals to identify:",
      points: [
        "Hidden advocates",
        "Weak points in your community structure",
        "Opportunities to drive defensibility",
        "Gaps between activity and business outcomes"
      ]
    },
    {
      number: "2",
      title: "Apply The MOAT Framework™ to strengthen your foundations",
      description: "We help you build the four pillars within your existing community:",
      points: [
        "Mission Alignment – ensure members share the same beliefs",
        "Organic Leadership – activate advocates who recruit and teach",
        "Authentic Engagement – deepen peer-to-peer connection",
        "Tribal Identity – build belonging that keeps customers loyal"
      ]
    },
    {
      number: "3",
      title: "Build a roadmap for community-led growth",
      description: "You get a strategic plan that links community activity directly to:",
      points: [
        "Lower customer acquisition cost (CAC)",
        "Reduced churn",
        "Higher customer lifetime value",
        "Stronger competitive differentiation"
      ]
    },
    {
      number: "4",
      title: "Support leadership with metrics that matter",
      description: "Most communities lack clear measurement. We give you executive-grade community metrics, including:",
      points: [
        "Advocate identification rate",
        "Community defence score",
        "Organic referral percentage",
        "Tribal language adoption",
        "LTV difference between members and non-members"
      ]
    }
  ];

  const whatThisDelivers = [
    "A catalyst for organic growth",
    "A retention engine",
    "A source of identity-based loyalty",
    "A differentiator AI cannot copy",
    "A defensible moat in an increasingly competitive market"
  ];

  const hasButLacks = {
    has: [
      "Customer communities",
      "User groups",
      "Member networks",
      "Ambassadors or advocates",
      "Social or product-led audiences"
    ],
    lacks: [
      "A strategic plan",
      "Governance",
      "Clear metrics",
      "Executive alignment",
      "A path to defensibility"
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Hero Section */}
          <div className="mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6" data-testid="text-community-audit-headline">
              Strengthen Your Existing Community
            </h1>
            <p className="text-2xl md:text-3xl font-bold mb-8">
              Turn community activity into a defensible strategic moat.
            </p>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <p className="text-xl leading-relaxed mb-6 font-bold">
              Most organisations already have a community.
            </p>
            <p className="text-xl leading-relaxed mb-6 font-bold">
              Very few turn it into competitive advantage.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              You may have customers gathering around your product. You may have active user groups, advocates, events or online spaces. But without structure and strategic intent, these communities remain underused assets.
            </p>
            <p className="text-lg leading-relaxed">
              BuildMoat helps you transform them into AI-proof defensibility using The MOAT Framework™.
            </p>
          </div>

          {/* Why This Service Exists */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why This Service Exists</h2>
            <p className="text-lg leading-relaxed mb-4">
              AI is flattening traditional competitive advantages. Features, speed and efficiency can be copied.
            </p>
            <p className="text-xl font-bold mb-4">
              But your community cannot be replicated.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              The organisations that win are not the ones with the biggest audiences, but the ones with the strongest tribes.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              If you already have community activity, you're closer than most.
            </p>
            <p className="text-xl font-bold">
              We help you turn what you already have into a moat competitors cannot cross.
            </p>
          </div>

          {/* What We Do */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">What We Do for Organisations With Existing Communities</h2>
            <div className="space-y-8">
              {whatWeDo.map((item, index) => (
                <Card key={index} className="hover-elevate" data-testid={`what-we-do-${index}`}>
                  <CardContent className="p-8">
                    <div className="flex gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-sm bg-foreground text-background flex items-center justify-center text-2xl font-bold">
                          {item.number}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                        <p className="text-base leading-relaxed mb-4">{item.description}</p>
                        <div className="space-y-2">
                          {item.points.map((point, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                              <p className="text-base">{point}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-base leading-relaxed mt-6 text-muted-foreground">
              These metrics prove impact in a boardroom, not just in a Slack channel.
            </p>
          </div>

          {/* What This Delivers */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What This Delivers</h2>
            <p className="text-lg leading-relaxed mb-6">
              With stronger strategy and structure, your existing community becomes:
            </p>
            <div className="space-y-3 mb-6">
              {whatThisDelivers.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-xl font-bold">
              Community stops being "engagement" and becomes infrastructure.
            </p>
          </div>

          {/* Who This Is For */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Who This Is For</h2>
            <p className="text-lg leading-relaxed mb-6">
              This service is built for organisations that already have:
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Already Have</h3>
                  <div className="space-y-2">
                    {hasButLacks.has.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-foreground" />
                        <p className="text-base">{item}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate bg-muted/30">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">But Lack</h3>
                  <div className="space-y-2">
                    {hasButLacks.lacks.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 mt-0.5 flex-shrink-0 border-2 border-muted-foreground rounded-sm"></div>
                        <p className="text-base text-muted-foreground">{item}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <p className="text-xl font-bold">
              If your community is active but not strategic, this is for you.
            </p>
          </div>

          {/* The Next Step */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The Next Step</h2>
            <p className="text-xl leading-relaxed mb-8 font-bold">
              Your existing community is already an asset.<br />
              We help you turn it into a moat.
            </p>
            <p className="text-lg leading-relaxed mb-8">
              Choose your next step:
            </p>

            <div className="space-y-6">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">Book a Community Moat Audit</h3>
                      <p className="text-base text-muted-foreground mb-4">
                        A deep analysis of your current community and a 90-day roadmap for strengthening it.
                      </p>
                      <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
                        <Button variant="default" className="gap-2" data-testid="button-book-audit">
                          Book Community Audit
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
                      <h3 className="text-xl font-bold mb-2">Take the MOAT Readiness Assessment</h3>
                      <p className="text-base text-muted-foreground mb-4">
                        See how your community performs against the four pillars.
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
                        Explore how to evolve your community into a defensible advantage.
                      </p>
                      <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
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
