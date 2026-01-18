import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import HowWeWork from "@/components/HowWeWork";
import WhoWeWorkWith from "@/components/WhoWeWorkWith";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ProblemSection />
      <HowWeWork />
      <WhoWeWorkWith />
      <FinalCTA />
      <Footer />
    </div>
  );
}
