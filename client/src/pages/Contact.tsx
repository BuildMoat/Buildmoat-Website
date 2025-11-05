import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-40 pb-32 px-6 lg:px-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-8" data-testid="text-contact-headline">
            Book a Moat Fit Call
          </h1>
          <p className="text-xl leading-relaxed mb-16">
            Let's discuss whether community can become your competitive moat.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label htmlFor="name" className="block text-lg font-medium mb-3">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-6 py-4 border border-foreground bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-foreground"
                data-testid="input-name"
                required
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-lg font-medium mb-3">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-6 py-4 border border-foreground bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-foreground"
                data-testid="input-email"
                required
              />
            </div>
            
            <div>
              <label htmlFor="company" className="block text-lg font-medium mb-3">
                Company
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-6 py-4 border border-foreground bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-foreground"
                data-testid="input-company"
                required
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-lg font-medium mb-3">
                Tell us about your business
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className="w-full px-6 py-4 border border-foreground bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-foreground resize-none"
                data-testid="input-message"
                required
              />
            </div>
            
            <Button 
              type="submit" 
              variant="default" 
              className="text-lg px-10 py-7"
              data-testid="button-submit-contact"
            >
              Submit
            </Button>
          </form>
          
          <div className="mt-20 pt-16 border-t border-foreground/20">
            <p className="text-lg text-muted-foreground">
              Or email us directly at{" "}
              <a 
                href="mailto:hello@buildmoat.co.uk" 
                className="text-foreground font-medium hover-elevate px-1"
                data-testid="link-email"
              >
                hello@buildmoat.co.uk
              </a>
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
