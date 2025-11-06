import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from '@assets/stock_images/ai_artificial_intell_c7ed1240.jpg';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/90"></div>
      </div>
      
      <div className="relative z-10 px-6 lg:px-12 max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8 text-white tracking-tight" data-testid="text-hero-headline">
          AI is commoditising your category.<br />Build a moat before you need one.
        </h1>
        <p className="text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto text-white/90" data-testid="text-hero-description">
          We help founder-led businesses build AI-proof competitive moats by turning customers into communities competitors cannot copy.
        </p>
        <a href="https://calendly.com/emekaogb/moat-fit-call" target="_blank" rel="noopener noreferrer">
          <Button 
            variant="default" 
            className="text-base px-10 py-6 rounded-full"
            data-testid="button-hero-cta"
          >
            Book a Moat Fit Call
          </Button>
        </a>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <p className="text-white/60 text-sm">Trusted by 200+ teams worldwide.</p>
      </div>
    </section>
  );
}
