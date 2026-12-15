import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import HomepageCommercial from "@/components/homepage-commercial";
import Footer from "@/components/Footer";
import { useDemoModal } from "@/contexts/DemoModalContext";
import { useLocation } from "wouter";

export default function Home() {
  const { openDemoModal } = useDemoModal();
  const [, navigate] = useLocation();

  return (
    <div className="home-page min-h-screen bg-[#f3f4ef]">
      <SEO
        title="BuildMoat | Authority Infrastructure for Agentic AI"
        description="Authority infrastructure for regulated financial services. Delegate business authority to AI agents, enforce approved limits before execution and retain accountability as autonomy scales."
        canonical="/"
      />
      <Navigation />
      <HomepageCommercial
        onBookDemo={openDemoModal}
        onBookAssessment={() => navigate("/contact?intent=authority-value-assessment")}
      />
      <Footer />
    </div>
  );
}
