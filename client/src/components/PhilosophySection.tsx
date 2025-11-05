import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import philosophyImage from '@assets/stock_images/community_group_disc_f5ad07c6.jpg';

export default function PhilosophySection() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <p className="text-sm uppercase tracking-widest mb-6 font-medium text-muted-foreground">
              our philosophy
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              We turn imagination into compelling communities that inspire, connect, and engage.
            </h2>
            <p className="text-lg leading-relaxed mb-12 text-muted-foreground">
              From concept to creation, we design moats that people remember. AI cannot replicate the power of belonging.
            </p>
            
            <div className="grid grid-cols-3 gap-8 mb-12">
              <div>
                <p className="text-5xl font-bold mb-2">15+</p>
                <p className="text-sm text-muted-foreground">Years of experience</p>
              </div>
              <div>
                <p className="text-5xl font-bold mb-2">150+</p>
                <p className="text-sm text-muted-foreground">Projects completed</p>
              </div>
              <div>
                <p className="text-5xl font-bold mb-2">95%</p>
                <p className="text-sm text-muted-foreground">Retention rate</p>
              </div>
            </div>
            
            <Link href="/about">
              <button className="group flex items-center gap-2 text-base font-medium hover-elevate px-4 py-2" data-testid="link-learn-more">
                <span>learn more</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
          
          <div>
            <img 
              src={philosophyImage} 
              alt="Community philosophy" 
              className="w-full h-auto object-cover"
              data-testid="image-philosophy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
