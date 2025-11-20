import frameworkImage from '@assets/stock_images/framework_planning,__f7a7a00c.jpg';
import { Target, Users as UsersIcon, Sparkles, Flag, RefreshCw } from 'lucide-react';

export default function OurApproach() {
  const framework = [
    { 
      icon: Target,
      title: "Identity & Purpose", 
      description: "Define the shared belief that binds members together" 
    },
    { 
      icon: UsersIcon,
      title: "Organic Leadership", 
      description: "Build community that scales without central control" 
    },
    { 
      icon: Sparkles,
      title: "Authentic Engagement", 
      description: "Create genuine connection, not tactics" 
    },
    { 
      icon: Flag,
      title: "Tribal Identity", 
      description: "Turn customers into advocates and loyal defenders" 
    },
    { 
      icon: RefreshCw,
      title: "Stewardship & Evolution", 
      description: "Guide without controlling, adapt continuously" 
    },
  ];

  return (
    <section className="py-20 px-6 lg:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1">
            <img 
              src={frameworkImage} 
              alt="MOAT Framework visualization" 
              className="w-full h-auto object-cover"
              data-testid="image-framework"
            />
          </div>
          
          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-approach-headline">
              Our Approach
            </h2>
            
            <div className="space-y-6 text-lg leading-relaxed mb-10">
              <p className="text-xl" data-testid="text-approach-intro">We don't "grow communities."</p>
              <p className="font-semibold text-xl">We design competitive moats around shared identity and belief.</p>
            </div>
            
            <div className="space-y-5">
              <p className="font-bold mb-6">The MOAT Framework<sup>™</sup>:</p>
              {framework.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-start gap-3" data-testid={`framework-item-${index}`}>
                    <Icon className="w-5 h-5 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="pt-8 space-y-3">
              <p className="text-muted-foreground">This is not community management.</p>
              <p className="font-bold text-xl">This is strategic defensibility.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
