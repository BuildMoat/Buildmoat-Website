import strategicImage from '@assets/stock_images/business_strategy,_d_00b0add3.jpg';
import { Shield, TrendingDown, Copy } from 'lucide-react';

export default function StrategicThreat() {
  return (
    <section className="py-20 px-6 lg:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1">
            <img 
              src={strategicImage} 
              alt="Strategic threat visualization" 
              className="w-full h-auto object-cover"
              data-testid="image-strategic-threat"
            />
          </div>
          
          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-threat-headline">
              The Strategic Threat
            </h2>
            
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-xl font-semibold" data-testid="text-threat-intro">AI is collapsing differentiation.</p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Copy className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p>Features can be copied overnight</p>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingDown className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p>Pricing can be undercut instantly</p>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 mt-1 flex-shrink-0" />
                  <p>Speed can be matched by anyone</p>
                </div>
              </div>
              
              <p className="pt-4 text-muted-foreground">Most businesses respond by trying to out-market the competition.</p>
              <p className="font-bold text-xl">This is a losing game.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
