import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import StrategicThreatNew from "@/components/StrategicThreatNew";
import DefensiveAdvantageNew from "@/components/DefensiveAdvantageNew";
import OurApproachNew from "@/components/OurApproachNew";
import WhoWeWorkWith from "@/components/WhoWeWorkWith";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <StrategicThreatNew />
      <DefensiveAdvantageNew />
      <OurApproachNew />
      <WhoWeWorkWith />
      <FinalCTA />
      <Footer />
    </div>
  );
}
