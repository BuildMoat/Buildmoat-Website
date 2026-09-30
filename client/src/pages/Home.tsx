import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import HowItWorks from "@/components/HowItWorks";
import WhatYouGet from "@/components/WhatYouGet";
import WhyBuildMoat from "@/components/WhyBuildMoat";
import DemoFormSection from "@/components/DemoFormSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="BuildMoat | The agentic AI control and assurance platform."
        description="Runtime control and evidence for autonomous AI. Turn written policy into live technical guardrails, contain agent failures and prove accountable oversight."
        canonical="/"
      />
      <Navigation />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <HowItWorks />
      <WhatYouGet />
      <WhyBuildMoat />
      <DemoFormSection />
      <Footer />
    </div>
  );
}
