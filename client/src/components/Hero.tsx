import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from '@assets/stock_images/modern_business_meet_b14e661b.jpg';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
      </div>
      
      <div className="relative z-10 px-6 lg:px-12 max-w-6xl mx-auto text-center">
        <p className="text-white text-sm uppercase tracking-widest mb-8 font-medium" data-testid="text-hero-label">
          Strategic Community Consultancy
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-8 text-white tracking-tight" data-testid="text-hero-headline">
          We build brands with clarity, strategy, and bold design.
        </h1>
        <p className="text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto text-white/90" data-testid="text-hero-description">
          From startups to global brands, we've helped teams elevate their presence with purposeful community strategy. Every detail we craft drives connection and impact.
        </p>
        <Link href="/contact">
          <Button 
            variant="default" 
            className="text-base px-10 py-6"
            data-testid="button-hero-cta"
          >
            Book a Moat Fit Call
          </Button>
        </Link>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <p className="text-white/60 text-sm">Trusted by 200+ teams worldwide.</p>
      </div>
    </section>
  );
}
