import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import HowItWorks from "@/components/HowItWorks";
import WhatYouGet from "@/components/WhatYouGet";
import WhoWeWorkWith from "@/components/WhoWeWorkWith";
import FinalCTA from "@/components/FinalCTA";
import DemoFormSection from "@/components/DemoFormSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="BuildMoat | Evidencing AI Accountability"
        description="BuildMoat is the accountability infrastructure layer for AI in regulated UK financial services. Named ownership, human oversight, and audit-ready evidence for SM&CR, Consumer Duty, FCA, and EU AI Act."
        canonical="/"
      />
      <Navigation />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <HowItWorks />
      <WhoWeWorkWith />
      <WhatYouGet />
      <FinalCTA />
      <DemoFormSection />
      <Footer />
    </div>
  );
}
