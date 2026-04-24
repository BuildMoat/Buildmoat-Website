import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import threatImage from '@assets/stock_images/business_strategy,_d_00b0add3.jpg';
import frameworkImage from '@assets/stock_images/framework_planning,__f7a7a00c.jpg';

export default function WorksSection() {
  const works = [
    {
      title: "The Strategic Threat",
      category: "Analysis",
      description: "Understanding how AI is collapsing differentiation across industries",
      image: threatImage,
    },
    {
      title: "The MOAT Framework™",
      category: "Strategy",
      description: "A systematic approach to building defensible community moats",
      image: frameworkImage,
    },
  ];

  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <p className="text-sm uppercase tracking-widest mb-4 font-medium text-muted-foreground">
              works
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Projects that speak<br />louder than words.
            </h2>
          </div>
          <Link href="/solutions">
            <button className="hidden md:flex items-center gap-2 text-base font-medium hover-elevate px-4 py-2" data-testid="link-view-works">
              <span>view all works</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </Link>
        </div>

        <p className="text-lg leading-relaxed mb-16 text-muted-foreground max-w-2xl">
          We turn bold ideas into designs and experiences that connect and leave a lasting impact.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {works.map((work, index) => (
            <Link key={index} href="/solutions">
              <div className="group cursor-pointer" data-testid={`work-card-${index}`}>
                <div className="relative overflow-hidden mb-6 aspect-[4/3]">
                  <img 
                    src={work.image} 
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300"></div>
                </div>
                <p className="text-sm uppercase tracking-widest mb-2 text-muted-foreground">
                  {work.category}
                </p>
                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  {work.title}
                </h3>
                <p className="text-base text-muted-foreground mb-4">
                  {work.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium group-hover:translate-x-2 transition-transform">
                  <span>View project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
