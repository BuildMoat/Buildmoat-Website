import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, FileText, Mail, Book, ClipboardCheck } from "lucide-react";

const resources = [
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
    description: "Weekly strategies for building defensibility into your business before AI makes it irrelevant.",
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

export default function Resources() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-resources-headline">
              Resources
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Tools and insights to help you build defensibility into your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {resources.map((resource, index) => {
              const IconComponent = resource.icon;
              
              const cardContent = (
                <Card 
                  className={`hover-elevate h-full ${!resource.available ? 'opacity-60' : ''}`}
                  data-testid={`card-resource-${index}`}
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="bg-foreground text-background p-3 rounded-sm flex-shrink-0">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-bold">{resource.title}</h3>
                          {!resource.available && (
                            <span className="text-xs bg-muted px-2 py-1 rounded-sm">Coming Soon</span>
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
                  </CardContent>
                </Card>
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
      </main>
      <Footer />
    </div>
  );
}
