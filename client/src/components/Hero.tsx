import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from '@assets/BuildMoat-YT-Banner-2_1768089744415.png';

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
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white tracking-tight" data-testid="text-hero-headline">
          You Spent Millions on AI.<br />
          15% of Your People Use It Daily.
        </h1>
        <p className="text-xl md:text-2xl leading-relaxed mb-12 max-w-3xl mx-auto text-white/90" data-testid="text-hero-description">
          We build the human infrastructure that closes the gap.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/services">
            <Button 
              size="lg"
              variant="default" 
              className="backdrop-blur-md bg-white text-black font-bold border-2 border-white rounded-full hover:bg-black hover:text-white transition-colors duration-300 px-10 py-6 text-lg"
              data-testid="button-hero-services"
            >
              Learn More
            </Button>
          </Link>
          <Link href="/assessment">
            <Button 
              size="lg"
              variant="outline" 
              className="backdrop-blur-md bg-black/40 text-white font-bold border-2 border-white rounded-full hover:bg-white hover:text-black transition-colors duration-300 px-10 py-6 text-lg"
              data-testid="button-hero-assessment"
            >
              Take Defensibility Assessment
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
