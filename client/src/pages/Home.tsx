import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import HowItWorks from "@/components/HowItWorks";
import EvidenceCapture from "@/components/EvidenceCapture";
import AccountabilityChain from "@/components/AccountabilityChain";
import WhoWeWorkWith from "@/components/WhoWeWorkWith";
import WhatYouGet from "@/components/WhatYouGet";
import WhyBuildMoat from "@/components/WhyBuildMoat";
import FinalCTA from "@/components/FinalCTA";
import DemoFormSection from "@/components/DemoFormSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="BuildMoat | AI Accountability, Without the Paper Trail"
        description="Continuously capture who approved, who acted and what happened — with evidence ready when you need it. AI accountability infrastructure for regulated UK financial services."
        canonical="/"
      />
      <Navigation />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <HowItWorks />
      <EvidenceCapture />
      <AccountabilityChain />
      <WhoWeWorkWith />
      <WhatYouGet />
      <WhyBuildMoat />
      <FinalCTA />
      <DemoFormSection />
      <Footer />
    </div>
  );
}
