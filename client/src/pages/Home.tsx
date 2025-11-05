import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import StrategicThreat from "@/components/StrategicThreat";
import DefensiveAdvantage from "@/components/DefensiveAdvantage";
import OurApproach from "@/components/OurApproach";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <StrategicThreat />
      <DefensiveAdvantage />
      <OurApproach />
      <Footer />
    </div>
  );
}
