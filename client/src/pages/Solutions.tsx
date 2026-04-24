import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Solutions() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="flex items-center justify-center min-h-[80vh] px-6">
        <div className="text-center max-w-lg">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-4">Coming Soon</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Solutions</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            This page is being built. Check back soon.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
