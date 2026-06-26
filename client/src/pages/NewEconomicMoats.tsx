import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from '@assets/pexels-pavel-danilyuk-7674852_1768731474746.jpg';
import { useDemoModal } from "@/contexts/DemoModalContext";

export default function NewEconomicMoats() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="The New Economic Moats — AI Strategy for Regulated Firms"
        description="How AI is reshaping competitive advantage in regulated industries. A guide to building durable strategic positions as AI commoditises traditional advantages in financial services."
        canonical="/guides/new-economic-moats"
      />
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-[0.2em] text-white/60 mb-6">
              BUILDMOAT BRIEFING
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-6" data-testid="text-nem-headline">
              The New Economic Moats
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              The old moats are flooding. Here's what replaces them.
            </p>
            <p className="text-sm text-white/50 mt-4">8 min read &middot; Updated April 2026</p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="px-8 md:px-16 lg:px-20 py-6 border-b border-foreground/10">
        <Link href="/resources">
          <span className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Resources
          </span>
        </Link>
      </div>

      {/* Content */}
      <article className="py-16 md:py-24 px-8 md:px-16 lg:px-20">
        <div className="max-w-3xl mx-auto">

          {/* Part 01 */}
          <section className="mb-16 pb-16 border-b border-foreground/10">
            <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground mb-4">PART 01</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The five moats that built the Fortune 500</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Warren Buffett made "economic moat" the default language for competitive advantage: a structural barrier that protects profits and market share over decades, not quarters. For most of the 20th century, five moat types were enough.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {[
                {
                  title: "Network effects",
                  body: "Every new user makes the product more valuable for everyone else. Visa, Windows, and WhatsApp scaled this way."
                },
                {
                  title: "Intangible assets",
                  body: "Brands, patents, regulatory licences. Coca-Cola commands premium pricing on a commodity. Pfizer holds drug exclusivity through patent portfolios."
                },
                {
                  title: "Cost advantages",
                  body: "Lower unit economics through scale, logistics, or proprietary processes. Walmart and Amazon turned supply chain mastery into pricing weapons."
                },
                {
                  title: "Switching costs",
                  body: "Financial, procedural, or psychological friction that locks customers in. Salesforce embeds so deeply in workflows that migration costs years."
                }
              ].map((card) => (
                <div key={card.title} className="bg-muted/30 p-6">
                  <h4 className="font-semibold mb-2">{card.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.body}</p>
                </div>
              ))}
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              The fifth, <strong className="text-foreground">efficient scale</strong>, applies where markets are too small for multiple large players. Utilities and rail networks sit here. Together, these moats powered Procter &amp; Gamble, GE, and IBM through decades of competition.
            </p>
          </section>

          {/* Part 02 */}
          <section className="mb-16 pb-16 border-b border-foreground/10">
            <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground mb-4">PART 02</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why AI is draining the moat</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Foundation models like GPT-4, Claude, and Llama accelerate one thing above all: commoditisation. Coding copilots democratise development. Open-source models via APIs let anyone ship a working product in a weekend. Rapid iteration erodes IP barriers faster than legal teams can file patents.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              The traditional five are weakening in specific, measurable ways.
            </p>

            <ol className="space-y-4 mb-10">
              {[
                { n: 1, text: <><strong className="text-foreground">Technology and IP</strong> erode as open-source LLMs replicate proprietary algorithms within months of release.</> },
                { n: 2, text: <><strong className="text-foreground">Scale advantages</strong> compress when cloud GPUs let a three-person startup train models that previously required a data centre.</> },
                { n: 3, text: <><strong className="text-foreground">Brand loyalty</strong> thins when AI-generated alternatives flood every category, unless the brand carries deep emotional meaning beyond the product.</> },
                { n: 4, text: <><strong className="text-foreground">Switching costs</strong> drop as AI-driven feature parity means the next tool works just as well on day one.</> },
              ].map((item) => (
                <li key={item.n} className="flex gap-4 items-start">
                  <span className="w-8 h-8 bg-muted flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">{item.n}</span>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </li>
              ))}
            </ol>

            <div className="bg-foreground text-background p-8">
              <h3 className="text-xl font-bold mb-3">The key shift</h3>
              <p className="text-background/80 leading-relaxed">
                When any competent team can build a comparable product in weeks, the defensible advantage moves from <em>what you build</em> to <em>what you control around it</em>: the data that feeds it, the distribution that reaches users, the workflow depth that makes removal painful.
              </p>
            </div>
          </section>

          {/* Part 03 */}
          <section className="mb-16 pb-16 border-b border-foreground/10">
            <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground mb-4">PART 03</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Four moats that matter now</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              These are not entirely new concepts. What's new is their position. They've moved from tactical advantages to the primary source of defensibility. Each one exploits something AI cannot easily replicate: access, context, speed, and entrenchment.
            </p>

            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">1. Distribution ownership</h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  Models commoditise. Reaching users does not. The organisations that own the customer pipe - through direct relationships, embedded partnerships, or viral acquisition mechanics - control the one asset that cannot be open-sourced. OpenAI's integration into Microsoft Office. NVIDIA's CUDA lock-in. ServiceNow's workflow dominance. In each case, the moat is not the model. It is the channel.
                </p>
                <p className="text-sm text-muted-foreground italic">
                  Ask yourself: if a competitor cloned your product tomorrow, would your customers still be unreachable to them?
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">2. Proprietary data loops</h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  Static datasets commoditise quickly. What holds value is dynamic, high-dimensional, closed-loop data: behavioural signals, real-time interactions, outcome feedback that continuously improves your model. Tesla accumulates driving data with every mile. Meta's social graph deepens with every interaction. The data is not just an asset. It is a compounding engine.
                </p>
                <p className="text-sm text-muted-foreground italic">
                  The critical distinction: data you <em>collect once</em> is a snapshot. Data that <em>feeds back into your system and makes it measurably better</em> is a moat.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">3. Momentum and iteration speed</h3>
                <p className="text-muted-foreground leading-relaxed">
                  When AI landscapes shift weekly, the organisations that ship first and iterate fastest capture mindshare before competitors finish their planning cycles. This is not "move fast and break things." It is disciplined speed - building in public, launching demonstrations that force the market to react to you rather than the other way around. Perplexity seized search momentum this way. ElevenLabs used hackathons and viral demos to define a category before incumbents could respond.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">4. Workflow depth</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  A standalone AI tool is easy to swap. An AI system embedded into daily operational workflows - touching decisions, approvals, evidence trails, and reporting - becomes load-bearing infrastructure. Removing it means rebuilding processes, not just switching vendors. This is the "system of intelligence" layer: not a feature, but a substrate the organisation runs on.
                </p>
                <div className="bg-foreground text-background p-8">
                  <h4 className="text-lg font-bold mb-3">For regulated industries, this matters double</h4>
                  <p className="text-background/80 leading-relaxed">
                    In financial services, healthcare, and legal, workflow depth intersects with compliance obligations. An AI system woven into your regulatory evidence chain, your accountability mapping, your supervisory submissions, does not get swapped out on a quarterly vendor review. It becomes part of your audit trail. That is a moat most SaaS vendors never reach.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Part 04 */}
          <section className="mb-16 pb-16 border-b border-foreground/10">
            <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground mb-4">PART 04</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The moat transition at a glance</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              The table below maps how each traditional moat is being pressured by AI and what is emerging to replace it.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse" data-testid="table-moat-transition">
                <thead>
                  <tr className="border-b-2 border-foreground">
                    <th className="text-left py-3 px-4 font-semibold text-xs tracking-[0.15em] uppercase text-muted-foreground">Traditional moat</th>
                    <th className="text-left py-3 px-4 font-semibold text-xs tracking-[0.15em] uppercase text-muted-foreground">AI vulnerability</th>
                    <th className="text-left py-3 px-4 font-semibold text-xs tracking-[0.15em] uppercase text-muted-foreground">Emerging replacement</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Patents and IP", "Open-source commoditisation", "Proprietary data loops"],
                    ["Economies of scale", "Cloud access levels the playing field", "Distribution embedding"],
                    ["Brand loyalty", "AI-generated alternatives in every category", "Momentum and community"],
                    ["Switching costs", "Feature parity across tools", "Workflow depth"],
                  ].map(([traditional, vulnerability, replacement]) => (
                    <tr key={traditional} className="border-b border-foreground/10">
                      <td className="py-4 px-4 font-medium">{traditional}</td>
                      <td className="py-4 px-4 text-muted-foreground">{vulnerability}</td>
                      <td className="py-4 px-4 font-medium">{replacement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Part 05 */}
          <section className="mb-16">
            <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground mb-4">PART 05</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What this means for your organisation</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              The winners in the AI era will not be the teams with the best model. They will be the ones who control what feeds the model, who uses it, and how deeply it is embedded in the work that matters.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Three questions worth asking today:
            </p>

            <ol className="space-y-4 mb-10">
              {[
                { n: 1, text: <><strong className="text-foreground">What data do we generate that no competitor can access?</strong> If the answer is "nothing unique," your AI advantage has an expiry date.</> },
                { n: 2, text: <><strong className="text-foreground">How deep is our product in customer workflows?</strong> If it sits on top of processes rather than inside them, it is replaceable.</> },
                { n: 3, text: <><strong className="text-foreground">Do we own the distribution, or rent it?</strong> If your access to customers depends entirely on a platform or channel you do not control, your moat belongs to someone else.</> },
              ].map((item) => (
                <li key={item.n} className="flex gap-4 items-start">
                  <span className="w-8 h-8 bg-muted flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">{item.n}</span>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </li>
              ))}
            </ol>

            <p className="text-lg text-muted-foreground leading-relaxed">
              The hard truth: most organisations are still optimising traditional moats while the ground shifts beneath them. The ones that adapt - by building proprietary loops, embedding into operational workflows, and owning their distribution - will define the next decade. The rest will compete on price.
            </p>
          </section>

        </div>
      </article>

      {/* CTA */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-foreground text-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
            Build the moat that AI can't drain
          </h2>
          <p className="text-xl text-background/80 leading-relaxed mb-12 max-w-2xl mx-auto">
            BuildMoat helps regulated organisations embed AI into their compliance and accountability infrastructure, creating workflow depth that compounds over time.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-background text-foreground font-medium px-8 group" data-testid="button-nem-cta" onClick={openDemoModal}>
              Book a Conversation
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Link href="/resources">
              <Button size="lg" variant="outline" className="border-background/30 text-background font-medium px-8 bg-transparent" data-testid="button-nem-back">
                Back to Resources
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
