export default function HowItWorks() {
  return (
    <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium tracking-[0.2em] text-background/50 mb-6">
          WHY UK FINANCIAL SERVICES
        </p>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              SM&CR is the clearest expression of where global regulation is heading.
            </h2>
          </div>
          <div className="lg:pt-4 space-y-6 text-lg text-background/75 leading-relaxed">
            <p>We started with UK financial services because SM&CR is the clearest expression of where global regulation is heading.</p>
            <div className="space-y-3 pl-4 border-l border-background/20">
              <p className="text-background font-medium">Named accountability.</p>
              <p className="text-background font-medium">Documented oversight.</p>
              <p className="text-background font-medium">Personal liability.</p>
            </div>
            <p>If accountability infrastructure works under FCA scrutiny, it works anywhere regulators expect human responsibility for automated systems.</p>
            <p className="text-background font-semibold">BuildMoat is built for firms that already understand what is coming.</p>
            <p>The firms that know AI governance is no longer a future policy issue. It is an operational accountability issue now.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
