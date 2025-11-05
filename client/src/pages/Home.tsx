import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PhilosophySection from "@/components/PhilosophySection";
import WorksSection from "@/components/WorksSection";
import ServicesShowcase from "@/components/ServicesShowcase";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <PhilosophySection />
      <WorksSection />
      <ServicesShowcase />
      <TestimonialsSection />
      <PricingSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}
