import { useState } from 'react';
import { Quote } from 'lucide-react';
import teamImage1 from '@assets/stock_images/professional_team_po_3bd078a8.jpg';

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Working with Build Moat was a game changer for our business launch. They didn't just design a strategy, they built an ecosystem that feels effortless and authentic. Our community retention rate is now 95%+, and our members are generating business with each other. The team truly gets what modern businesses need!",
      author: "Sarah Mitchell",
      role: "Founder of BroxTown",
      image: teamImage1,
    },
    {
      quote: "Build Moat went above and beyond to design a community framework that felt both strategically powerful and emotionally true to our mission. They understood the audience, the market dynamics, and the defensive position right away. The final result turned our customer base into advocates that competitors cannot replicate.",
      author: "David Chen",
      role: "CEO of HertsTown",
      image: teamImage1,
    },
  ];

  const [current, setCurrent] = useState(0);

  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-widest mb-4 font-medium text-muted-foreground">
            testimonials
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Trusted by the most<br />innovative teams
          </h2>
        </div>

        <div className="grid md:grid-cols-1 gap-12">
          <div className="relative">
            <Quote className="w-12 h-12 mb-8 text-muted-foreground" />
            
            <p className="text-xl md:text-2xl leading-relaxed mb-12">
              {testimonials[current].quote}
            </p>
            
            <div className="flex items-center gap-4">
              <img 
                src={testimonials[current].image} 
                alt={testimonials[current].author}
                className="w-16 h-16 object-cover grayscale"
              />
              <div>
                <p className="font-semibold text-lg">{testimonials[current].author}</p>
                <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              <button 
                onClick={() => setCurrent(0)}
                className={`px-6 py-3 ${current === 0 ? 'bg-foreground text-background' : 'bg-muted'}`}
                data-testid="testimonial-nav-1"
              >
                1
              </button>
              <button 
                onClick={() => setCurrent(1)}
                className={`px-6 py-3 ${current === 1 ? 'bg-foreground text-background' : 'bg-muted'}`}
                data-testid="testimonial-nav-2"
              >
                2
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
