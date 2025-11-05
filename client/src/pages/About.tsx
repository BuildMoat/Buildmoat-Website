import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-40 pb-32 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-8" data-testid="text-about-headline">
            Community Built Without Budget.
          </h1>
          <h2 className="text-4xl md:text-5xl font-semibold leading-tight mb-20">
            Strategy Born From Reality.
          </h2>
          
          <div className="space-y-16 text-xl leading-relaxed">
            <section>
              <h3 className="text-3xl font-semibold mb-8" data-testid="text-about-section-story">The Story</h3>
              <div className="space-y-6">
                <p>I didn't come from the community industry. I didn't study engagement frameworks or attend conferences on member retention.</p>
                <p>I learned about community the hard way: by building them from nothing.</p>
              </div>
            </section>

            <section>
              <h3 className="text-3xl font-semibold mb-8">The Beginning: WhatsApp Groups and Local Networks</h3>
              <div className="space-y-6">
                <p>It started with WhatsApp groups—local business networks, alumni associations, town committees. No platforms. No budgets. No "community managers."</p>
                <p>Just people with a shared experience or common objective.</p>
                
                <div className="pl-6 border-l-2 border-foreground mt-8 space-y-4">
                  <p>What I noticed:</p>
                  <ul className="space-y-3">
                    <li>Members showed up instantly when anyone needed help</li>
                    <li>Loyalty was absolute, even with no financial obligation</li>
                    <li>Trust was so strong people would literally do whatever was asked</li>
                    <li>Engagement happened organically, without gamification or manipulation</li>
                  </ul>
                </div>
                
                <p className="pt-6">These groups had something most corporate communities lacked: <span className="font-medium">authentic shared identity.</span></p>
              </div>
            </section>

            <section>
              <h3 className="text-3xl font-semibold mb-8">The Revelation</h3>
              <div className="space-y-6">
                <p>As I studied this phenomenon, I noticed it everywhere—from the local level to the global scale.</p>
                <p>Apple customers camping outside stores. MAGA supporters buying merchandise that sells out instantly with zero marketing spend. WhatsApp groups with 100% response rates.</p>
                <p className="font-medium">The pattern was clear: Community built on shared belief and identity creates loyalty that marketing cannot buy.</p>
              </div>
            </section>

            <section>
              <h3 className="text-3xl font-semibold mb-8">The Problem: Businesses Get It Wrong</h3>
              <div className="space-y-6">
                <p>Most businesses approach community backwards. They think:</p>
                
                <div className="pl-6 space-y-4">
                  <p>"We need a platform" <span className="text-muted-foreground">(Wrong. You need a purpose.)</span></p>
                  <p>"We need engagement tactics" <span className="text-muted-foreground">(Wrong. You need shared identity.)</span></p>
                  <p>"We need community managers" <span className="text-muted-foreground">(Wrong. You need consensus leadership.)</span></p>
                </div>
                
                <p className="pt-6">They build communities around their product, when they should build products that serve a community's shared belief.</p>
              </div>
            </section>

            <section>
              <h3 className="text-3xl font-semibold mb-8">Building BroxTown and HertsTown</h3>
              <div className="space-y-6">
                <p>I put these insights to work building two hyperlocal communities from scratch: BroxTown.com and HertsTown.com.</p>
                <p>Starting from zero. No sophisticated platforms initially. No massive budgets.</p>
                <p>Just deep understanding of what makes communities work: shared local identity and genuine value exchange.</p>
                
                <div className="pt-8 pl-6 border-l-2 border-foreground space-y-3">
                  <p className="font-medium">Results:</p>
                  <p>→ 95%+ retention rate</p>
                  <p>→ Zero customer acquisition cost</p>
                  <p>→ Members generating business with each other</p>
                  <p>→ Organic growth through word of mouth</p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-3xl font-semibold mb-8">Now: Applying This to Your Business</h3>
              <div className="space-y-6">
                <p>What worked locally works globally—because it's based on human psychology, not platform tricks.</p>
                <p>The MOAT Framework distills everything I learned into a repeatable strategic system.</p>
                <p className="font-medium">This is not theory. This is battle-tested strategy.</p>
              </div>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
