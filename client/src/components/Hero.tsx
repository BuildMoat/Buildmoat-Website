import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import heroImage from '@assets/pexels-cottonbro-3202239_1768697629858.jpg';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row">
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-20 py-20 lg:py-0 bg-background">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight mb-8" data-testid="text-hero-headline">
            You Spent Millions on AI.
            <br />
            <span className="text-muted-foreground">15% of Your People Use It Daily.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12" data-testid="text-hero-description">
            We build the human infrastructure that closes the gap.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="bg-foreground text-background font-medium px-8 py-6 text-base group"
                data-testid="button-hero-book"
              >
                Book Assessment
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <Link href="/framework">
              <Button 
                size="lg"
                variant="outline" 
                className="font-medium px-8 py-6 text-base"
                data-testid="button-hero-framework"
              >
                Learn Our Approach
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      <div className="flex-1 relative min-h-[50vh] lg:min-h-screen">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
      </div>
    </section>
  );
}
