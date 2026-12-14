import {
  CapabilitiesSection,
  ConversionSection,
  HeroSection,
  OutcomesSection,
  RegulatorySection,
} from "./HomeSections";

export type HomepageCommercialProps = {
  onBookDemo: () => void;
  onBookAssessment: () => void;
};

export default function HomepageCommercial({
  onBookDemo,
  onBookAssessment,
}: HomepageCommercialProps) {
  return (
    <main data-testid="homepage-commercial">
      <HeroSection onBookDemo={onBookDemo} onBookAssessment={onBookAssessment} />
      <OutcomesSection />
      <CapabilitiesSection />
      <RegulatorySection />
      <ConversionSection onBookDemo={onBookDemo} onBookAssessment={onBookAssessment} />
    </main>
  );
}
