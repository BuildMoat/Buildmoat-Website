const steps = [
  "Named owner",
  "Approved boundaries",
  "AI decision or action",
  "Human oversight",
  "Intervention or approval",
  "Evidence",
];

export default function AccountabilityChain() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-12">
          From Accountability to Evidence
        </p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight mb-8">
              Don't just name someone responsible. Prove they acted.
            </h2>
            <p className="text-foreground/55 text-lg leading-relaxed mb-6">
              Naming an accountable person is only the beginning. BuildMoat
              creates evidence that connects accountability to action.
            </p>
          </div>

          <div>
            {/* Vertical chain */}
            <div className="space-y-0 mb-10">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className="flex items-start gap-5 border-b border-foreground/[0.08] py-5 last:border-0"
                >
                  <div className="flex flex-col items-center flex-shrink-0 pt-[5px]">
                    <div
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                        i === steps.length - 1
                          ? "bg-foreground"
                          : "bg-foreground/35"
                      }`}
                    />
                    {i < steps.length - 1 && (
                      <div className="w-px bg-foreground/12 mt-2" style={{ height: "calc(100% + 1.25rem)" }} />
                    )}
                  </div>
                  <p
                    className={`text-base leading-snug ${
                      i === steps.length - 1
                        ? "font-semibold text-foreground"
                        : "text-foreground/65"
                    }`}
                  >
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-foreground/55 text-base leading-relaxed">
              So when regulators, auditors, risk committees or senior management
              ask what happened, your answer isn't assembled after the event.{" "}
              <span className="text-foreground font-medium">It's already there.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
