import { X, Check, TrendingUp } from "lucide-react";

export default function ProblemSection() {
  const playbook = [
    "Deploy AI tools",
    "Train employees",
    "Set policies",
  ];

  const usageData = [
    { label: "Industry average today", value: 15, note: "Most organisations stall here" },
    { label: "Training-only approach", value: 35, note: "Short spike, then drop-off" },
    { label: "MOAT v2.0 clients (90-180 days)", value: 72, note: "Sustained daily usage", highlight: true },
  ];

  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6" data-testid="text-problem-label">
              THE PROBLEM
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-10" data-testid="text-problem-headline">
              The AI Adoption Gap
            </h2>
            <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8 text-background/90" data-testid="text-problem-intro">
              Most enterprises follow the same playbook:
            </p>

            <div className="space-y-4 mb-10">
              {playbook.map((item, index) => (
                <div key={index} className="flex items-center gap-4" data-testid={`problem-playbook-${index}`}>
                  <div className="w-7 h-7 border border-background/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-background/50" />
                  </div>
                  <span className="text-lg md:text-xl text-background/80">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-xl md:text-2xl font-bold leading-relaxed text-background" data-testid="text-problem-wonder">
              Then wonder why only 15-20% of people use them daily.
            </p>

            <div className="mt-12 pt-10 border-t border-background/15 space-y-4">
              <p className="text-3xl md:text-4xl font-bold leading-tight" data-testid="text-problem-missing">
                The missing piece: human infrastructure.
              </p>
              <p className="text-lg text-background/70" data-testid="text-problem-committees">
                Your organisation has committees for technology and risk.
              </p>
              <p className="text-xl font-bold text-background" data-testid="text-problem-answer">
                Who owns behaviour change at scale?
              </p>
            </div>
          </div>

          <div className="lg:pt-16">
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="w-5 h-5 text-background/50" />
              <p className="text-sm font-medium tracking-[0.2em] text-background/50">DAILY AI USAGE - INDUSTRY BENCHMARKS</p>
            </div>

            <div className="space-y-7">
              {usageData.map((row, index) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className={`text-sm font-medium ${row.highlight ? "text-background" : "text-background/60"}`}>
                      {row.label}
                    </span>
                    <span className={`text-2xl font-bold ${row.highlight ? "text-background" : "text-background/50"}`}>
                      {row.value}%
                    </span>
                  </div>
                  <div className="h-4 bg-background/10 rounded-sm overflow-hidden mb-1">
                    <div
                      className={`h-full rounded-sm transition-all ${row.highlight ? "bg-background" : "bg-background/30"}`}
                      style={{ width: `${row.value}%` }}
                    />
                  </div>
                  <p className="text-xs text-background/40">{row.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 border border-background/15 space-y-3">
              <div className="flex items-center gap-3">
                <X className="w-4 h-4 text-background/40 flex-shrink-0" />
                <span className="text-background/60 text-sm">Technology + Training + Policy = 15% usage</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-background flex-shrink-0" />
                <span className="text-background font-medium text-sm">Technology + Human Infrastructure = 70%+ usage</span>
              </div>
            </div>

            <p className="text-xs text-background/30 mt-4">
              Based on McKinsey, Gartner, and Stanford HAI 2025-2026 benchmarks and MOAT client outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
