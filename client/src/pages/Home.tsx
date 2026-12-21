import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import HomepageCommercial from "@/components/homepage-commercial";
import Footer from "@/components/Footer";
import { useDemoModal } from "@/contexts/DemoModalContext";
import { useLocation } from "wouter";
import { trackEvent } from "@/lib/analytics";

export default function Home() {
  const { openDemoModal } = useDemoModal();
  const [, navigate] = useLocation();

  return (
    <div className="home-page min-h-screen bg-[#f3f4ef]">
      <SEO
        title="BuildMoat | Delegate AI Authority. Retain Accountability."
        description="Unlock greater value from AI investments by delegating business authority to agents, enforcing approved limits and retaining institutional accountability."
        canonical="/"
      />
      <Navigation
        ctaLabel="Request a demo"
        onCtaClick={openDemoModal}
      />
      <HomepageCommercial
        onBookDemo={openDemoModal}
        onBookAssessment={() => {
          trackEvent("authority_assessment_cta_clicked", "assessment", "homepage");
          navigate("/assessment");
        }}
      />
      <Footer />
    </div>
  );
}
