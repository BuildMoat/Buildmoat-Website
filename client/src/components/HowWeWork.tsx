import { Brain, Settings, Users, Shield, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function HowWeWork() {
  const framework = [
    {
      letter: "M",
      title: "Mindset & Anxiety Reduction",
      description: "Reduce fear, build voluntary experimentation",
      icon: Brain,
      result: "3-4x rise in experimentation within 30 days"
    },
    {
      letter: "O",
      title: "Operations & Workflow Integration",
      description: "Embed AI into existing tools and daily work",
      icon: Settings,
      result: "Daily active usage doubles in 45-60 days"
    },
    {
      letter: "A",
      title: "Adoption Habits & Peer-Led Scaling",
      description: "Build habits through champions, not mandates",
      icon: Users,
      result: "Usage climbs from 25% to 60-70% organically"
    },
    {
      letter: "T",
      title: "Transformation & Lasting Moat",
      description: "Turn adoption into a permanent competitive advantage",
      icon: Shield,
      result: "70%+ sustained usage without external support"
    }
  ];

  const trajectory = [
    { phase: "Start", value: 15, label: "Typical starting point" },
    { phase: "30 days", value: 25, label: "Mindset shift" },
    { phase: "60 days", value: 45, label: "Workflow embedded" },
    { phase: "90 days", value: 62, label: "Peer momentum" },
    { phase: "180 days", value: 72, label: "Lasting moat" },
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
              HOW WE WORK
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight" data-testid="text-howwework-headline">
              The MOAT Framework v2.0
            </h2>
          </div>
          <div className="lg:pt-8 space-y-6">
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed" data-testid="text-howwework-intro">
              Our proprietary human infrastructure methodology. Four pillars. Four root causes. One compounding result.
            </p>
            <Link href="/moat-framework" className="inline-flex items-center gap-2 text-sm font-medium group">
              Read the full framework
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {framework.map((item, index) => (
            <div
              key={index}
              className="group p-7 border border-foreground/10 hover-elevate transition-all duration-300 flex flex-col"
              data-testid={`howwework-framework-${index}`}
            >
              <div className="flex items-start justify-between mb-5">
                <span className="text-5xl font-bold text-foreground/8 group-hover:text-foreground/15 transition-colors leading-none">{item.letter}</span>
                <div className="w-10 h-10 bg-foreground/5 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-foreground/60" />
                </div>
              </div>
              <h3 className="text-base font-bold mb-2 leading-snug">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">{item.description}</p>
              <div className="mt-5 pt-5 border-t border-foreground/8">
                <p className="text-xs text-muted-foreground leading-relaxed">{item.result}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-muted/30 p-8 md:p-12">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground">USAGE TRAJECTORY WITH MOAT v2.0</p>
            <span className="text-sm text-muted-foreground">0% - 100%</span>
          </div>
          <div className="space-y-4">
            {trajectory.map((point, index) => (
              <div key={index} className="grid grid-cols-[80px_1fr_48px] items-center gap-4">
                <span className="text-sm font-medium text-muted-foreground">{point.phase}</span>
                <div className="h-7 bg-muted rounded-sm overflow-hidden relative">
                  <div
                    className={`h-full rounded-sm flex items-center justify-end pr-3 ${index === trajectory.length - 1 ? "bg-foreground" : "bg-foreground/50"}`}
                    style={{ width: `${point.value}%` }}
                  >
                    <span className="text-xs font-medium text-background hidden sm:block">{point.label}</span>
                  </div>
                </div>
                <span className="text-sm font-bold text-right">{point.value}%</span>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-foreground/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xl md:text-2xl font-bold" data-testid="text-howwework-result">
              15% to 70%+ daily usage in 90-180 days.
            </p>
            <p className="text-sm text-muted-foreground">Based on MOAT client outcomes, 2024-2026</p>
          </div>
        </div>
      </div>
    </section>
  );
}
