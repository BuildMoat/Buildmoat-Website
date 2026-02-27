import { Building2, Cpu, BarChart3, CheckCircle2 } from "lucide-react";

export default function WhoWeWorkWith() {
  const fitCriteria = [
    "You've invested in AI but see low adoption",
    "You're piloting agents without clear governance",
    "Frontline teams are resistant or using shadow AI",
    "You need human infrastructure, not just more tools"
  ];

  const roles = [
    { title: "Head of AI", desc: "Needs adoption to match investment" },
    { title: "Change Director", desc: "Managing organisation-wide shifts" },
    { title: "VP Operations", desc: "Embedding AI into daily workflow" },
    { title: "Head of Innovation", desc: "Scaling pilots beyond early adopters" },
    { title: "Risk Lead", desc: "Governing AI without blocking adoption" },
  ];

  const sectors = [
    { icon: Building2, label: "Financial Services" },
    { icon: Cpu, label: "Technology" },
    { icon: BarChart3, label: "Professional Services" },
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whoweworkwith-label">
              WHO WE WORK WITH
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8" data-testid="text-whoweworkwith-headline">
              Built for Enterprise and Scaling SMBs
            </h2>

            <div className="flex flex-wrap gap-4 mb-8">
              {sectors.map((sector, index) => (
                <div key={index} className="flex items-center gap-2 px-4 py-2.5 border border-foreground/10 bg-background">
                  <sector.icon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{sector.label}</span>
                </div>
              ))}
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-whoweworkwith-intro">
              We partner with enterprise teams and scaling SMBs who have the mandate and urgency to move beyond 15% AI adoption.
            </p>
          </div>

          <div className="lg:pt-8">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6" data-testid="text-whoweworkwith-fit">
              YOU ARE A FIT IF:
            </p>
            <div className="space-y-5">
              {fitCriteria.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 pb-5 border-b border-foreground/8 last:border-0 last:pb-0"
                  data-testid={`whoweworkwith-criteria-${index}`}
                >
                  <CheckCircle2 className="w-5 h-5 text-foreground mt-0.5 flex-shrink-0" />
                  <p className="text-lg leading-snug">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-foreground/10 pt-14">
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-8" data-testid="text-whoweworkwith-roles-label">
            TYPICAL ROLES WE WORK WITH
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4" data-testid="text-whoweworkwith-roles">
            {roles.map((role, index) => (
              <div key={index} className="bg-background p-5 space-y-1.5">
                <p className="font-bold text-sm">{role.title}</p>
                <p className="text-xs text-muted-foreground leading-snug">{role.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
