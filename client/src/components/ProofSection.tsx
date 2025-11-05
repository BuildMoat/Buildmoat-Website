import { CheckCircle } from 'lucide-react';

export default function ProofSection() {
  return (
    <section className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Proven Results
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We used this framework to build two thriving communities in Hertfordshire
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold">BroxTown & HertsTown</h3>
            <p className="text-lg text-muted-foreground">
              Built from scratch with no budget and no platform tricks. Just authentic community strategy.
            </p>
            
            <div className="space-y-4 pt-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <p className="text-lg font-semibold">95%+ retention rate</p>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <p className="text-lg font-semibold">Zero customer acquisition cost</p>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <p className="text-lg font-semibold">Members generating business with each other</p>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <p className="text-lg font-semibold">Organic growth through word of mouth</p>
              </div>
            </div>
          </div>

          <div className="bg-muted/50 p-8 md:p-12">
            <blockquote className="space-y-6">
              <p className="text-xl md:text-2xl font-semibold leading-relaxed">
                "If it works locally, it works globally — because it is human, not technology-dependent."
              </p>
              <p className="text-lg text-muted-foreground">
                This framework has been battle-tested in real communities, not theoretical case studies.
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
