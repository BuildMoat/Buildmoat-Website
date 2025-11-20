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
          Build The Moat AI Cannot Cross
        </h1>
        <p className="text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto text-white/90" data-testid="text-hero-description">
          Strategic consulting to help £1M-£50M businesses build community-based competitive moats that reduce CAC by 30-50% and achieve category leadership.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/assessment">
            <Button 
              variant="default" 
              className="text-base px-10 py-6 rounded-full border-4 border-white"
              data-testid="button-hero-assessment"
            >
              Take MOAT Readiness Assessment
            </Button>
          </Link>
          <Link href="/community-audit">
            <Button 
              variant="outline" 
              className="text-base px-10 py-6 rounded-full border-4 border-white bg-white/10 backdrop-blur-md text-white hover:bg-white/20"
              data-testid="button-hero-community-audit"
            >
              Audit Your Community Strategy
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
