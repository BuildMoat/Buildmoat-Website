import communityImage from '@assets/stock_images/community_group_disc_f5ad07c6.jpg';
import { Heart, Users, Lock } from 'lucide-react';

export default function DefensiveAdvantage() {
  return (
    <section className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-advantage-headline">
              The Defensive Advantage
            </h2>
            
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-xl" data-testid="text-advantage-intro">There is one advantage AI cannot replicate:</p>
              <p className="text-4xl md:text-5xl font-bold">Belonging.</p>
              
              <div className="pt-6 space-y-5">
                <div className="flex items-start gap-3">
                  <Heart className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p>Brands that create identity, community, and meaning build defensible positions</p>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p>Customers don't just buy from them — they belong to them</p>
                </div>
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p>Competitors cannot invade this territory</p>
                </div>
              </div>
              
              <p className="pt-6 font-bold text-2xl">This is a moat.</p>
            </div>
          </div>
          
          <div>
            <img 
              src={communityImage} 
              alt="Community and belonging" 
              className="w-full h-auto object-cover"
              data-testid="image-defensive-advantage"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
