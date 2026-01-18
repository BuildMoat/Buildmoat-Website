export default function WhoWeWorkWith() {
  const fitCriteria = [
    "You've invested in AI but see low adoption",
    "You're piloting agents without clear governance",
    "Frontline teams are resistant or using shadow AI",
    "You need human infrastructure, not just more tools"
  ];

  const roles = [
    "Head of AI",
    "Change Directors",
    "VP Operations",
    "Head of Innovation",
    "Risk Leads"
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whoweworkwith-label">
              WHO WE WORK WITH
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8" data-testid="text-whoweworkwith-headline">
              Built for Enterprise AI Leaders
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed" data-testid="text-whoweworkwith-intro">
              We work with organizations in Financial Services, Technology, and Consulting.
            </p>
          </div>
          
          <div className="lg:pt-8">
            <p className="text-lg font-semibold mb-8" data-testid="text-whoweworkwith-fit">
              You're a fit if:
            </p>
            <div className="space-y-6">
              {fitCriteria.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 pb-6 border-b border-foreground/10 last:border-0 last:pb-0" 
                  data-testid={`whoweworkwith-criteria-${index}`}
                >
                  <span className="text-sm font-medium text-muted-foreground w-6 flex-shrink-0">0{index + 1}</span>
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-12 border-t border-foreground/10">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whoweworkwith-roles-label">
            TYPICAL ROLES WE WORK WITH
          </p>
          <div className="flex flex-wrap gap-4" data-testid="text-whoweworkwith-roles">
            {roles.map((role, index) => (
              <span 
                key={index}
                className="px-6 py-3 border border-foreground/20 text-sm font-medium"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
