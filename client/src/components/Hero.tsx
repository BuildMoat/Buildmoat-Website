import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from '@assets/pexels-vlada-karpovich-8367809_1768728348637.jpg';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center grayscale"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-8" data-testid="text-hero-headline">
            You Spent Millions on AI.
            <br />
            <span className="text-3xl md:text-4xl lg:text-5xl xl:text-5xl text-white/70">15% of Your People Use It Daily.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 leading-relaxed mb-12 max-w-2xl mx-auto" data-testid="text-hero-description">
            We build the human infrastructure that closes the gap.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://calendly.com/emekaogb/30min" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="bg-white text-black font-medium px-8 py-6 text-base group hover:bg-white/90"
                data-testid="button-hero-book"
              >
                Book Assessment
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <a href="https://buildmoat.co.uk/moat-framework" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                variant="outline" 
                className="font-medium px-8 py-6 text-base border-white/50 text-white hover:bg-white/10"
                data-testid="button-hero-framework"
              >
                Learn Our Approach
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
