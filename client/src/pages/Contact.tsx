import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImage from '@assets/pexels-vlada-karpovich-8367814_1768697629859.jpg';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    honeypot: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.honeypot) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message
        }),
        credentials: "include"
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: "Message sent!",
          description: "Thank you for reaching out. We'll get back to you within 24 hours."
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          honeypot: ""
        });
      } else {
        toast({
          variant: "destructive",
          title: "Failed to send message",
          description: data.error || "Something went wrong. Please try again or email us directly."
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to send message. Please try again or email us at hello@buildmoat.co.uk"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubjectChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      subject: value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-end">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-[0.2em] text-white/60 mb-6">
              GET IN TOUCH
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6" data-testid="text-contact-headline">
              Close Your AI Adoption Gap
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
              Ready to turn 15% daily usage into 75%? Let's diagnose where adoption is breaking down and how to fix it.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Left Column - Info */}
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6">
                LET'S TALK
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
                Start with a conversation
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                Whether you're exploring options or ready to move, we're here to help you understand what's possible.
              </p>

              {/* Contact Info */}
              <div className="space-y-8 pt-8 border-t border-foreground/10">
                <div className="space-y-2">
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground">EMAIL</p>
                  <a 
                    href="mailto:hello@buildmoat.co.uk" 
                    className="text-xl font-medium hover:underline"
                    data-testid="link-email"
                  >
                    hello@buildmoat.co.uk
                  </a>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground">LOCATION</p>
                  <p className="text-xl font-medium">
                    Hertfordshire, UK
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground">PREFER A CALL?</p>
                  <a 
                    href="https://calendly.com/emekaogb/ai-adoption-assessment" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xl font-medium group"
                  >
                    Book a 30-minute assessment
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div>
              <Card className="bg-muted/30">
                <CardContent className="p-8 md:p-10">
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-6">SEND A MESSAGE</p>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium mb-2 block">
                        Name
                      </Label>
                      <Input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-name"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                        Email
                      </Label>
                      <Input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-email"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium mb-2 block">
                        Phone (optional)
                      </Label>
                      <Input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-phone"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="subject" className="text-sm font-medium mb-2 block">
                        I'm interested in...
                      </Label>
                      <Select onValueChange={handleSubjectChange} value={formData.subject}>
                        <SelectTrigger className="bg-background border-border" data-testid="select-subject">
                          <SelectValue placeholder="Select a topic" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="assessment">AI Adoption Assessment</SelectItem>
                          <SelectItem value="workshop">Agent Readiness Workshop</SelectItem>
                          <SelectItem value="pilot">30-Day Behavioral Pilot</SelectItem>
                          <SelectItem value="office">AI Adoption Office Setup</SelectItem>
                          <SelectItem value="transformation">Transformation Program</SelectItem>
                          <SelectItem value="general">General Inquiry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="text-sm font-medium mb-2 block">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your situation..."
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="bg-background border-border resize-none"
                        data-testid="input-message"
                        required
                      />
                    </div>

                    <input
                      type="text"
                      name="honeypot"
                      value={formData.honeypot}
                      onChange={handleChange}
                      style={{ display: 'none' }}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-foreground text-background font-medium py-6 group"
                      data-testid="button-submit-contact"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                      {!isSubmitting && <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
