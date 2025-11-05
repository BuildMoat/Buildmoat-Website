import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Resources() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-resources-headline">
            Resources
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground" data-testid="text-resources-status">
            Coming Soon
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
