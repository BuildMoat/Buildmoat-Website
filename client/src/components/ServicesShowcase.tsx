import { Link } from "wouter";
import serviceImage from '@assets/stock_images/confident_business_l_1b6467d1.jpg';

export default function ServicesShowcase() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-widest mb-4 font-medium text-muted-foreground">
            services
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl">
            Building digital identities that inspire and connect.
          </h2>
        </div>

        <p className="text-lg leading-relaxed mb-16 text-muted-foreground max-w-3xl">
          We deliver community strategy, framework design, and implementation solutions that not only bring ideas to life but also help your business stand out, connect with your audience, and grow with impact.
        </p>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <img 
              src={serviceImage} 
              alt="Community strategy" 
              className="w-full h-auto object-cover aspect-[4/3]"
              data-testid="image-service"
            />
          </div>
          
          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Community Strategy
            </h3>
            <p className="text-lg leading-relaxed mb-8 text-muted-foreground">
              We craft distinctive community moats that capture who you are and connect with your audience through authentic shared identity.
            </p>
            
            <div className="flex flex-wrap gap-x-12 gap-y-4 text-sm uppercase tracking-wide">
              <span>Identity Design</span>
              <span>Cultural Signals</span>
              <span>Participation Architecture</span>
              <span>Value Stack</span>
              <span>Stewardship</span>
            </div>
          </div>
        </div>

        <div className="text-center pt-12 border-t border-foreground/10">
          <p className="text-lg leading-relaxed mb-8 max-w-3xl mx-auto">
            From discovery to launch, we craft every project with intention: aligning creativity with strategy to deliver meaningful results that last, evolve, and connect.
          </p>
          <Link href="/solutions">
            <button className="inline-flex items-center gap-2 text-base font-medium hover-elevate px-6 py-3" data-testid="link-view-services">
              <span>view all services</span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
