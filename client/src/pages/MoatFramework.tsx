import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function MoatFramework() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          
          {/* Hero Section */}
          <div className="mb-20">
            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight" data-testid="heading-main">
              The MOAT Framework™
            </h1>
            <p className="text-2xl md:text-3xl font-medium mb-6 opacity-90">
              Building AI-Proof Competitive Advantage Through Community
            </p>
            <p className="text-xl opacity-70 max-w-4xl leading-relaxed">
              AI is accelerating competition. Technology, features and workflows are becoming easier to copy. In many markets, products now look interchangeable.
            </p>
            <p className="text-xl opacity-70 max-w-4xl leading-relaxed mt-4 mb-8">
              What cannot be copied at scale is human belonging, identity and community.
            </p>
            <p className="text-xl font-medium opacity-90 max-w-4xl leading-relaxed">
              The MOAT Framework<sup>™</sup> gives leaders a structured way to build the only competitive advantage AI cannot commoditize.
            </p>
          </div>

          {/* Table of Contents */}
          <Card className="mb-20">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">What You Will Find On This Page</h2>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 mt-1 opacity-70 flex-shrink-0" />
                  <span className="opacity-80">What The MOAT Framework<sup>™</sup> Is</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 mt-1 opacity-70 flex-shrink-0" />
                  <span className="opacity-80">Why It Was Created</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 mt-1 opacity-70 flex-shrink-0" />
                  <span className="opacity-80">The Four Pillars</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 mt-1 opacity-70 flex-shrink-0" />
                  <span className="opacity-80">How It Works In Practice</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 mt-1 opacity-70 flex-shrink-0" />
                  <span className="opacity-80">Traditional Moats vs Community Moats</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 mt-1 opacity-70 flex-shrink-0" />
                  <span className="opacity-80">Who It Is For</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 mt-1 opacity-70 flex-shrink-0" />
                  <span className="opacity-80">Case Studies</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 mt-1 opacity-70 flex-shrink-0" />
                  <span className="opacity-80">How To Apply The MOAT Framework<sup>™</sup></span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What Is Section */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">What Is The MOAT Framework<sup>™</sup> for Product Development?</h2>
            <p className="text-xl opacity-80 mb-6 leading-relaxed">
              The MOAT Framework<sup>™</sup> is a community-led product development framework and practical system for building defensible businesses in the age of AI through community-based competitive advantage.
            </p>
            <p className="text-xl opacity-80 mb-4 leading-relaxed">In an environment where AI commoditization means AI can:</p>
            <ul className="text-xl opacity-80 mb-6 ml-6 space-y-2">
              <li>Copy features instantly</li>
              <li>Automate operations faster</li>
              <li>Erase cost advantages overnight</li>
            </ul>
            <p className="text-xl font-medium opacity-90 mb-8 leading-relaxed">
              community as a moat becomes the only defensible advantage that remains.
            </p>
            <p className="text-xl opacity-80 mb-8 leading-relaxed">The MOAT Framework<sup>™</sup> community moat is built on four strategic pillars.</p>

            {/* Four Pillars Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">M – Mission Alignment</h3>
                  <p className="text-lg opacity-80 leading-relaxed">
                    Attract and retain customers who share your beliefs, not only your needs or feature set.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">O – Organic Leadership</h3>
                  <p className="text-lg opacity-80 leading-relaxed">
                    Activate advocates who recruit, teach and defend your brand without being paid to do so.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">A – Authentic Engagement</h3>
                  <p className="text-lg opacity-80 leading-relaxed">
                    Enable real, peer to peer connection, not forced interaction or superficial "engagement hacks".
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">T – Tribal Identity</h3>
                  <p className="text-lg opacity-80 leading-relaxed">
                    Create a sense of belonging where customers see your product as part of who they are.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Framework Info */}
            <Card className="bg-accent/5">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="font-medium mb-2 opacity-70">Created by:</p>
                    <p className="text-lg mb-4">Emeka Ogbonnaya, Founder of BuildMoat</p>
                    
                    <p className="font-medium mb-2 opacity-70">First published:</p>
                    <p className="text-lg mb-4">2024</p>
                    
                    <p className="font-medium mb-2 opacity-70">Best suited for:</p>
                    <p className="text-lg mb-4">B2B and B2C organisations facing AI-driven commoditisation</p>
                    
                    <p className="font-medium mb-2 opacity-70">Typical implementation window:</p>
                    <p className="text-lg">9 to 12 months</p>
                  </div>
                  <div>
                    <p className="font-medium mb-3 opacity-70">Typical business impact:</p>
                    <ul className="space-y-3 text-lg">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-6 w-6 mt-1 flex-shrink-0" />
                        <span>30 to 50 percent reduction in customer acquisition cost (CAC)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-6 w-6 mt-1 flex-shrink-0" />
                        <span>40 to 60 percent reduction in churn</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-6 w-6 mt-1 flex-shrink-0" />
                        <span>2 to 3 times increase in customer lifetime value (LTV)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Origins Section */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Origins: How to Build a Moat in the AI Era</h2>
            <p className="text-xl opacity-80 mb-6 leading-relaxed">
              For more than three decades, Warren Buffett's economic moat concept helped investors identify companies with durable advantages. But AI commoditization and competitive advantage now require a different approach.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <p className="font-medium mb-2 opacity-70">His focus:</p>
                <p className="text-lg opacity-80">structural advantages such as scale, patents and switching costs</p>
              </div>
              <div>
                <p className="font-medium mb-2 opacity-70">The MOAT Framework<sup>™</sup> focus:</p>
                <p className="text-lg opacity-80">cultural advantages such as community, identity and belonging</p>
              </div>
            </div>
            <p className="text-xl opacity-80 mb-4 leading-relaxed">Both approaches are valuable. Both create long term value.</p>
            <p className="text-xl font-medium opacity-90 mb-8 leading-relaxed">The key difference:</p>
            <ul className="text-xl opacity-80 mb-8 ml-6 space-y-3">
              <li>Buffett's framework is for investors who want to evaluate defensibility</li>
              <li>The MOAT Framework<sup>™</sup> is for builders and operators who need to create defensibility</li>
            </ul>
            <p className="text-xl opacity-80 mb-4 leading-relaxed">In 2024 and 2025, a clear pattern emerged across sectors:</p>
            <ul className="text-xl opacity-80 mb-8 ml-6 space-y-2">
              <li>Companies with strong traditional moats were losing ground to AI-enabled competitors</li>
              <li>Companies with modest structural moats but strong communities were gaining share</li>
            </ul>
            <p className="text-xl font-medium opacity-90 mb-6 leading-relaxed">
              The insight is simple and uncomfortable.
            </p>
            <p className="text-2xl font-bold mb-8 leading-relaxed">
              Technology can be copied. Belonging cannot.
            </p>
            <p className="text-xl opacity-80 leading-relaxed">
              Businesses such as Notion, Linear and Peloton outperformed larger, better-resourced rivals because they built tribes, not only products.
            </p>
            <p className="text-xl opacity-80 mt-6 leading-relaxed">
              The MOAT Framework<sup>™</sup> was created so that leaders can build this type of advantage deliberately, not by accident.
            </p>
          </section>

          {/* Why Traditional Moats Are Failing */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Why Traditional Moats Are Failing</h2>
            <p className="text-xl opacity-80 mb-6 leading-relaxed">
              AI is eroding the classic barriers that used to protect incumbents:
            </p>
            <ul className="text-xl opacity-80 mb-8 ml-6 space-y-3">
              <li>Proprietary technology can be replicated through open source models</li>
              <li>Cost advantages narrow as AI tools improve efficiency for everyone</li>
              <li>Switching costs fall as API-driven ecosystems make migration easier</li>
              <li>Innovation cycles shrink from quarters to days</li>
            </ul>
            <Card className="bg-accent/5">
              <CardContent className="p-8">
                <p className="text-xl font-medium mb-4">
                  If your advantage is a feature, you are working against a countdown clock.
                </p>
                <p className="text-xl opacity-80 leading-relaxed">
                  The only areas AI cannot replace are identity, belief and human connection. These are the foundations of a community moat.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* The Four Pillars Details */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-12">The Four Pillars Of The MOAT Framework<sup>™</sup></h2>
            
            <div className="space-y-12">
              {/* Pillar 1 */}
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-6">1. Mission Alignment</h3>
                  <p className="text-xl mb-6 leading-relaxed">
                    Customers are most loyal when they feel aligned with what you stand for, not just what you sell.
                  </p>
                  <div className="mb-6">
                    <p className="font-medium text-lg mb-3 opacity-70">Why it matters</p>
                    <p className="text-lg opacity-80 leading-relaxed">
                      Shared beliefs are extremely difficult to copy. Features are not.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-lg mb-3 opacity-70">What it looks like in practice</p>
                    <ul className="text-lg opacity-80 space-y-2 ml-6">
                      <li>Customers describe you in mission language, not product specs</li>
                      <li>They remain with you even when competitors offer more functionality</li>
                      <li>They can articulate what they believe that is different from the average customer in your category</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Pillar 2 */}
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-6">2. Organic Leadership</h3>
                  <p className="text-xl mb-6 leading-relaxed">
                    Your most committed customers become visible leaders. They create content, teach others and defend your brand without a contract.
                  </p>
                  <div className="mb-6">
                    <p className="font-medium text-lg mb-3 opacity-70">Why it matters</p>
                    <p className="text-lg opacity-80 leading-relaxed">
                      AI can generate ads and automate campaigns. It cannot generate credible, unpaid advocacy.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-lg mb-3 opacity-70">What it looks like in practice</p>
                    <ul className="text-lg opacity-80 space-y-2 ml-6">
                      <li>A clear group of recognisable advocates who create on your behalf</li>
                      <li>Customers defending you in public comparisons</li>
                      <li>Individuals or firms building their own products, services or careers around your ecosystem</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Pillar 3 */}
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-6">3. Authentic Engagement</h3>
                  <p className="text-xl mb-6 leading-relaxed">
                    Customers connect with each other through your product or platform, not only with your company.
                  </p>
                  <div className="mb-6">
                    <p className="font-medium text-lg mb-3 opacity-70">Why it matters</p>
                    <p className="text-lg opacity-80 leading-relaxed">
                      People rarely leave environments where they feel seen, supported and connected. Identity level retention is far stronger than friction based retention.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-lg mb-3 opacity-70">What it looks like in practice</p>
                    <ul className="text-lg opacity-80 space-y-2 ml-6">
                      <li>Peer to peer support and collaboration</li>
                      <li>Community rituals, in-jokes and traditions that emerge organically</li>
                      <li>Interaction that would continue even if you paused your own broadcasts</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Pillar 4 */}
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-6">4. Tribal Identity</h3>
                  <p className="text-xl mb-6 leading-relaxed">
                    Customers see themselves as a certain type of person because they use your product.
                  </p>
                  <p className="text-xl mb-6 leading-relaxed italic">
                    Not "I use this tool", but "I am this type of user".
                  </p>
                  <div className="mb-6">
                    <p className="font-medium text-lg mb-3 opacity-70">Why it matters</p>
                    <p className="text-lg opacity-80 leading-relaxed">
                      Identity is the highest form of defensibility. To leave the product, a customer would have to leave the tribe.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-lg mb-3 opacity-70">What it looks like in practice</p>
                    <ul className="text-lg opacity-80 space-y-2 ml-6">
                      <li>Customers adopt a shared label for themselves</li>
                      <li>They use identity language such as "I am a ___ person"</li>
                      <li>They display visible signals of membership, online and offline</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-12">How The MOAT Framework<sup>™</sup> Works: Community-Led Growth Framework</h2>
            
            {/* Community Moats Compound */}
            <div className="mb-12">
              <h3 className="text-3xl font-bold mb-6">How to Build a Community Moat Around Your Product</h3>
              <p className="text-xl opacity-80 mb-6 leading-relaxed">
                Community-led moats grow stronger as the community expands. Every additional aligned member increases the value of the whole. This is the essence of community-led retention strategy.
              </p>
              <p className="text-lg opacity-80 mb-4 leading-relaxed">A typical trajectory:</p>
              <ul className="text-lg opacity-80 ml-6 space-y-2">
                <li><strong>Month 3:</strong> Foundations in place, early advocates identified and engaged</li>
                <li><strong>Month 6:</strong> Visible network effects, growing participation and contribution</li>
                <li><strong>Month 12:</strong> Community led growth and referrals become a meaningful acquisition channel</li>
                <li><strong>Month 18:</strong> A position competitors struggle to copy, even with similar products</li>
              </ul>
            </div>

            {/* Identity Outperforms Friction */}
            <div className="mb-12">
              <h3 className="text-3xl font-bold mb-6">Identity Outperforms Friction</h3>
              <p className="text-xl opacity-80 mb-6 leading-relaxed">
                Traditional lock-in relied on obstacles. Data migration was hard. Contracts were restrictive. Integration was painful.
              </p>
              <p className="text-xl opacity-80 mb-6 leading-relaxed">
                Community lock-in relies on identity. People do not easily leave tribes they value.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <p className="font-medium mb-2 opacity-70">Traditional lock-in:</p>
                    <p className="text-lg opacity-80">"It is too painful to switch."</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <p className="font-medium mb-2 opacity-70">Community lock-in:</p>
                    <p className="text-lg opacity-80">"These are my people. Why would I switch?"</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* The Growth Flywheel */}
            <div className="mb-12">
              <h3 className="text-3xl font-bold mb-6">The Community-Led Growth Flywheel</h3>
              <p className="text-xl opacity-80 mb-6 leading-relaxed">The MOAT Framework<sup>™</sup> for product development creates a self reinforcing community-led growth framework:</p>
              <Card>
                <CardContent className="p-8">
                  <ol className="text-lg opacity-80 space-y-3 ml-6">
                    <li>Build around a clear mission and shared beliefs</li>
                    <li>Identify and empower organic leaders</li>
                    <li>Facilitate peer connections and authentic engagement</li>
                    <li>Strengthen tribal identity and belonging</li>
                    <li>Benefit from lower CAC, higher LTV and increasing organic growth</li>
                  </ol>
                </CardContent>
              </Card>
            </div>

            {/* Timing */}
            <div>
              <h3 className="text-3xl font-bold mb-6">Timing And First-Mover Advantage</h3>
              <p className="text-xl opacity-80 mb-6 leading-relaxed">Timing matters.</p>
              <ul className="text-lg opacity-80 ml-6 space-y-2 mb-6">
                <li><strong>Q4 2025:</strong> The window to start building a first-mover community advantage</li>
                <li><strong>Q1 2026:</strong> Early adopters consolidate their tribes</li>
                <li><strong>Q2 2026 and beyond:</strong> Late movers compete against established communities that are very hard to dislodge</li>
              </ul>
              <p className="text-xl opacity-80 leading-relaxed">
                Community moats are compounding assets. The organisation that builds the tribe first sets the culture, the language and the norms. Later entrants are, by definition, "the alternative".
              </p>
            </div>
          </section>

          {/* Measuring Section */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Measuring Community Moat Strength</h2>
            <p className="text-xl opacity-80 mb-8 leading-relaxed">
              Leaders should track a small set of clear metrics each month:
            </p>
            
            <div className="space-y-4 mb-12">
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-2">Advocate identification rate</h4>
                  <p className="text-lg opacity-80">Number of new advocates identified per month.</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-2">Community defense score</h4>
                  <p className="text-lg opacity-80">Proportion of customers who defend you in public or private comparisons.</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-2">Organic referral percentage</h4>
                  <p className="text-lg opacity-80">Share of new business that arrives unprompted via the community.</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-2">Tribal language adoption</h4>
                  <p className="text-lg opacity-80">Percentage of customers using shared identity language.</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-2">LTV difference</h4>
                  <p className="text-lg opacity-80">Lifetime value of customers who are active in the community compared with those who are not.</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-accent/5">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Typical financial pattern after 9 to 12 months</h3>
                <div className="space-y-4 text-lg opacity-80">
                  <p><strong>Transformation investment:</strong> around £180,000</p>
                  <p><strong>Year 1 impact:</strong> £2M+ in CAC savings, retained revenue and organic growth (for £1M to £10M ARR businesses)</p>
                  <p><strong>Payback period:</strong> 2 to 4 months</p>
                  <p><strong>Five year NPV:</strong> £8M to £14M</p>
                </div>
                <p className="text-sm opacity-60 mt-6 italic">
                  Figures are indicative and based on aggregated engagements, not a guarantee. They show the scale of impact when a community moat is built correctly.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Comparison Table */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Traditional Moats vs Community Moats</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-foreground/20">
                    <th className="text-left py-4 px-4 font-bold text-lg">Aspect</th>
                    <th className="text-left py-4 px-4 font-bold text-lg">Traditional Moat</th>
                    <th className="text-left py-4 px-4 font-bold text-lg">Community Moat</th>
                  </tr>
                </thead>
                <tbody className="text-lg opacity-80">
                  <tr className="border-b border-foreground/10">
                    <td className="py-4 px-4 font-medium">Primary defence</td>
                    <td className="py-4 px-4">Structural</td>
                    <td className="py-4 px-4">Cultural</td>
                  </tr>
                  <tr className="border-b border-foreground/10">
                    <td className="py-4 px-4 font-medium">Time to build</td>
                    <td className="py-4 px-4">5 to 10 years</td>
                    <td className="py-4 px-4">9 to 18 months</td>
                  </tr>
                  <tr className="border-b border-foreground/10">
                    <td className="py-4 px-4 font-medium">Resistance to AI</td>
                    <td className="py-4 px-4">Low</td>
                    <td className="py-4 px-4">High</td>
                  </tr>
                  <tr className="border-b border-foreground/10">
                    <td className="py-4 px-4 font-medium">Switching costs</td>
                    <td className="py-4 px-4">Friction based</td>
                    <td className="py-4 px-4">Identity based</td>
                  </tr>
                  <tr className="border-b border-foreground/10">
                    <td className="py-4 px-4 font-medium">Growth engine</td>
                    <td className="py-4 px-4">Paid acquisition</td>
                    <td className="py-4 px-4">Organic advocacy</td>
                  </tr>
                  <tr className="border-b border-foreground/10">
                    <td className="py-4 px-4 font-medium">Copyability</td>
                    <td className="py-4 px-4">High</td>
                    <td className="py-4 px-4">Very low</td>
                  </tr>
                  <tr className="border-b border-foreground/10">
                    <td className="py-4 px-4 font-medium">Adaptability</td>
                    <td className="py-4 px-4">Low</td>
                    <td className="py-4 px-4">High</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Card className="mt-8 bg-accent/5">
              <CardContent className="p-6">
                <p className="text-lg opacity-80 leading-relaxed">
                  <strong>Best practice:</strong> Use both frameworks where you can. Invest in structural advantages where they still matter, and in community where AI cannot follow. If you must choose, prioritise community. Structural moats are eroding. Community moats are compounding.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Who It's For */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Who The MOAT Framework<sup>™</sup> Is For</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">Ideal stakeholders</h3>
                  <ul className="text-lg opacity-80 space-y-2 ml-6">
                    <li>CEOs, founders and boards managing AI-driven disruption</li>
                    <li>Product leaders whose roadmaps are being commoditised</li>
                    <li>Marketing and customer success executives facing rising CAC and falling retention</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">Most effective in</h3>
                  <ul className="text-lg opacity-80 space-y-2 ml-6">
                    <li>SaaS and cloud software</li>
                    <li>Fintech and digital financial services</li>
                    <li>Professional and advisory services</li>
                    <li>Creator and education platforms</li>
                    <li>Consumer products with strong identity potential</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Less relevant for</h3>
                <ul className="text-lg opacity-80 space-y-2 ml-6">
                  <li>Pure commodity markets with no differentiation intent</li>
                  <li>Highly regulated, captive industries with limited customer choice</li>
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* Case Studies */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-12">Case Studies</h2>
            
            <div className="space-y-8">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">Notion</h3>
                  <p className="text-lg opacity-80 mb-4 leading-relaxed">
                    Entered a crowded productivity market against Microsoft, Google and others.
                  </p>
                  <p className="text-lg opacity-80 mb-6 leading-relaxed">
                    Instead of winning on features, it built a global community of "Notion people" who share templates, workflows and content.
                  </p>
                  <div>
                    <p className="font-medium mb-2 opacity-70">Result:</p>
                    <p className="text-lg opacity-80 leading-relaxed">
                      Tens of millions of users, strong retention and a brand with cultural weight beyond its feature set.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">Linear</h3>
                  <p className="text-lg opacity-80 mb-4 leading-relaxed">
                    Challenged Jira in issue tracking and project management.
                  </p>
                  <p className="text-lg opacity-80 mb-6 leading-relaxed">
                    Positioned itself around craft, clarity and speed for high performing product teams.
                  </p>
                  <div>
                    <p className="font-medium mb-2 opacity-70">Result:</p>
                    <p className="text-lg opacity-80 leading-relaxed">
                      A recognisable tribe of "Linear teams" that signal quality and modern practice, despite Jira's scale and ecosystem advantages.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">Auto Insurance Provider</h3>
                  <p className="text-lg opacity-80 mb-4 leading-relaxed">
                    Competed in a highly commoditised category where most customers chose on price.
                  </p>
                  <p className="text-lg opacity-80 mb-6 leading-relaxed">
                    Used the MOAT thinking to build a community around "responsible drivers who plan ahead".
                  </p>
                  <div>
                    <p className="font-medium mb-2 opacity-70">Result:</p>
                    <p className="text-lg opacity-80 leading-relaxed">
                      Churn reduced by more than 60 percent and loss to cheaper competitors fell below 2 percent, as customers began to see themselves as part of a group rather than as isolated policyholders.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* About Creator */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">About The Creator</h2>
            <Card>
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-shrink-0">
                    <img 
                      src="https://media.licdn.com/dms/image/v2/D4E03AQGxOa-8K5XTLQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1700494726123?e=1743033600&v=beta&t=YQ8xQzJqX5kZJqQzJqX5kZJqQzJqX5kZJqQzJqX5kZJqQ"
                      alt="Emeka Ogbonnaya"
                      className="w-48 h-48 rounded-md object-cover"
                      data-testid="img-creator-profile"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                      <h3 className="text-2xl font-bold">Emeka Ogbonnaya</h3>
                      <a 
                        href="https://www.linkedin.com/in/emeka-ogbonnaya/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-lg opacity-80 hover-elevate inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border"
                        data-testid="link-linkedin"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                        Connect on LinkedIn
                      </a>
                    </div>
                    <p className="text-sm text-muted-foreground mb-6">Founder of BuildMoat</p>
                    <div className="space-y-4 text-lg opacity-80 leading-relaxed">
                      <p>
                        Emeka Ogbonnaya has spent more than 15 years in product, payments and strategy roles across institutions such as HSBC, Mastercard, BMO and the Bank of England.
                      </p>
                      <p>Across sectors he saw the same pattern:</p>
                      <ul className="ml-6 space-y-2">
                        <li>AI was eroding traditional competitive advantages</li>
                        <li>Well run companies were still being copied and undercut</li>
                        <li>Organisations with strong, mission-aligned communities were far more resilient</li>
                      </ul>
                      <p>
                        To test these observations, he built his own community-centric media brands{" "}
                        <a 
                          href="https://broxtown.com" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="font-medium hover:opacity-70 underline"
                          data-testid="link-broxtown"
                        >
                          Broxtown
                        </a>{" "}
                        and{" "}
                        <a 
                          href="https://hertstown.com" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="font-medium hover:opacity-70 underline"
                          data-testid="link-hertstown"
                        >
                          Hertstown
                        </a>{" "}
                        and proved that deep local community could outperform bigger, better funded platforms without paid acquisition.
                      </p>
                      <p>
                        The MOAT Framework<sup>™</sup> is the result of codifying these patterns into a method that can be applied by leadership teams globally. Today he works with CEOs and executive teams to design and implement community moats with structure, discipline and authenticity.
                      </p>
                      <p>
                        Subscribe to{" "}
                        <a 
                          href="https://the-moat.beehiiv.com" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="font-medium hover:opacity-70 underline"
                          data-testid="link-newsletter"
                        >
                          The MOAT newsletter
                        </a>{" "}
                        for regular insights on building AI-proof competitive advantages through community.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* How To Apply */}
          <section className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-12">How To Apply The MOAT Framework<sup>™</sup></h2>
            
            <div className="space-y-8">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">1. Assess your position</h3>
                  <p className="text-lg opacity-80 mb-4 leading-relaxed">Begin with a clear view of:</p>
                  <ul className="text-lg opacity-80 ml-6 space-y-2 mb-6">
                    <li>Your AI commoditisation risk</li>
                    <li>Your current and potential community moat strength</li>
                  </ul>
                  <Link href="/assessment">
                    <Button size="lg" className="rounded-full" data-testid="button-take-assessment">
                      Take the MOAT Readiness Assessment
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">2. Get expert guidance</h3>
                  <p className="text-lg opacity-80 mb-4 leading-relaxed">
                    Book a MOAT Audit, a structured deep dive into your customer base, community signals and competitive context.
                  </p>
                  <p className="text-lg opacity-80 mb-4 leading-relaxed">You receive:</p>
                  <ul className="text-lg opacity-80 ml-6 space-y-2 mb-6">
                    <li>Analysis of AI risk and defensibility</li>
                    <li>Identification of hidden advocates</li>
                    <li>A 90 day execution roadmap</li>
                    <li>Clear financial scenarios and expected ROI</li>
                  </ul>
                  <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="rounded-full" data-testid="button-book-audit">
                      Book Your MOAT Audit
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">3. Build your moat</h3>
                  <p className="text-lg opacity-80 mb-4 leading-relaxed">
                    Select the level of support that fits your organisation:
                  </p>
                  <ul className="text-lg opacity-80 ml-6 space-y-2 mb-6">
                    <li>Internal delivery using the roadmap</li>
                    <li>Guided transformation with BuildMoat over 9 to 12 months</li>
                    <li>A hybrid model with quarterly strategic guidance</li>
                  </ul>
                  <Link href="/services">
                    <Button size="lg" variant="outline" className="rounded-full" data-testid="button-explore-services">
                      Explore Transformation Services
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold mb-4">4. Measure and optimise</h3>
                  <p className="text-lg opacity-80 mb-4 leading-relaxed">
                    Track community health and business impact monthly.
                  </p>
                  <p className="text-lg opacity-80 leading-relaxed">
                    Expect to see early leading indicators in 3 to 6 months and a strong defensible position within 9 to 18 months.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Final CTA */}
          <section className="mb-20">
            <Card className="bg-foreground text-background">
              <CardContent className="p-12 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Building Your Community Moat</h2>
                <p className="text-xl mb-6 leading-relaxed max-w-3xl mx-auto">
                  AI is stripping away most traditional competitive advantages. Features, pricing and speed are no longer enough.
                </p>
                <p className="text-2xl font-bold mb-8">
                  Community is the one advantage AI cannot copy.
                </p>
                <p className="text-xl mb-8 leading-relaxed max-w-3xl mx-auto">
                  You have a choice: Compete on features that will be replicated. Or build a community moat that competitors cannot cross.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <Link href="/assessment">
                    <Button size="lg" variant="secondary" className="rounded-full" data-testid="button-cta-assessment">
                      Take the MOAT Assessment
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="rounded-full bg-transparent border-background text-background hover:bg-background/10" data-testid="button-cta-audit">
                      Book Your MOAT Audit
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </a>
                </div>

                <div className="border-t border-background/20 pt-8 mt-8">
                  <p className="text-lg mb-4 opacity-90">Stay updated with community-building insights</p>
                  <a href="https://the-moat.beehiiv.com/subscribe" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="secondary" className="rounded-full" data-testid="button-subscribe-newsletter">
                      Subscribe to The Moat Newsletter
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-8 bg-accent/5">
              <CardContent className="p-8 text-center">
                <p className="text-xl opacity-80 italic leading-relaxed">
                  The organisations that act now will set the culture, language and standards for their category. The rest will compete for space in someone else's community.
                </p>
              </CardContent>
            </Card>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
