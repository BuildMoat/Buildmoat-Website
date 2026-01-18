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
    <section className="py-20 px-6 lg:px-12 bg-background">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground mb-4" data-testid="text-whoweworkwith-label">
          WHO WE WORK WITH
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-whoweworkwith-headline">
          Built for Enterprise AI Leaders
        </h2>
        <p className="text-xl md:text-2xl mb-12" data-testid="text-whoweworkwith-intro">
          We work with organizations in Financial Services, Technology, and Consulting.
        </p>
        
        <div className="mb-12">
          <p className="text-xl font-semibold mb-6" data-testid="text-whoweworkwith-fit">
            You're a fit if:
          </p>
          <div className="space-y-4">
            {fitCriteria.map((item, index) => (
              <div key={index} className="flex items-start gap-3" data-testid={`whoweworkwith-criteria-${index}`}>
                <div className="w-2 h-2 bg-foreground rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-lg md:text-xl">{item}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="pt-8 border-t border-foreground/10">
          <p className="text-lg font-semibold mb-4" data-testid="text-whoweworkwith-roles-label">
            Typical roles we work with:
          </p>
          <p className="text-lg md:text-xl text-muted-foreground" data-testid="text-whoweworkwith-roles">
            {roles.join(" • ")}
          </p>
        </div>
      </div>
    </section>
  );
}
