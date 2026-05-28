import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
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
    firm: "",
    role: "",
    email: "",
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: `Firm: ${formData.firm}\nRole: ${formData.role}\n\n${formData.message}`
        }),
        credentials: "include"
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: "Message sent",
          description: "We will be in touch shortly."
        });
        setFormData({ name: "", firm: "", role: "", email: "", subject: "", message: "", honeypot: "" });
      } else {
        toast({
          variant: "destructive",
          title: "Failed to send message",
          description: data.error || "Something went wrong. Please try again or email us directly."
        });
      }
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to send message. Please email us at hello@buildmoat.co.uk"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubjectChange = (value: string) => {
    setFormData(prev => ({ ...prev, subject: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Contact BuildMoat — Book an AI Accountability Mapping Review"
        description="We work with a small number of mid-tier UK financial services firms at a time. If your name is on a Statement of Responsibilities and your AI activity is not documented against it, start here."
        canonical="/contact"
      />
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-white" data-testid="text-contact-headline">
              You already know the problem.<br />Let's talk about closing it.
            </h1>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* Left Column - Info */}
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground mb-6 uppercase">
                Let's talk
              </p>
              <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                We work with a small number of mid-tier UK financial services firms at a time. If your name is on a Statement of Responsibilities and your AI activity is not documented against it, this is the right conversation to start.
              </p>

              <div className="space-y-8 pt-8 border-t border-foreground/10">
                <div className="space-y-2">
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground uppercase">Email</p>
                  <a
                    href="mailto:hello@buildmoat.co.uk"
                    className="text-xl font-medium hover:underline"
                    data-testid="link-email"
                  >
                    hello@buildmoat.co.uk
                  </a>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground uppercase">Location</p>
                  <p className="text-xl font-medium">London, UK</p>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground uppercase">Prefer a call?</p>
                  <a
                    href="https://calendly.com/emekaogb/ai-compliance-co-pilot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xl font-medium group"
                    data-testid="link-book-call"
                  >
                    Book a mapping review
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div>
              <Card className="bg-muted/30">
                <CardContent className="p-8 md:p-10">
                  <p className="text-sm font-medium tracking-[0.15em] text-muted-foreground mb-8 uppercase">
                    Tell us about your situation
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                      <Label htmlFor="name" className="text-sm font-medium mb-2 block">Name</Label>
                      <Input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-name"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="firm" className="text-sm font-medium mb-2 block">Firm</Label>
                      <Input
                        type="text"
                        id="firm"
                        name="firm"
                        placeholder="Your firm name"
                        value={formData.firm}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-firm"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="role" className="text-sm font-medium mb-2 block">Your role</Label>
                      <Input
                        type="text"
                        id="role"
                        name="role"
                        placeholder="e.g. SMF16, Head of Compliance, Chief Risk Officer"
                        value={formData.role}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-role"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-sm font-medium mb-2 block">Email</Label>
                      <Input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your@firm.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-email"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject" className="text-sm font-medium mb-2 block">I'm interested in...</Label>
                      <Select onValueChange={handleSubjectChange} value={formData.subject}>
                        <SelectTrigger className="bg-background border-border" data-testid="select-subject">
                          <SelectValue placeholder="Select a topic" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mapping-review">AI Accountability Mapping Review (fixed fee, entry point)</SelectItem>
                          <SelectItem value="managed-service">BuildMoat managed service</SelectItem>
                          <SelectItem value="investor-partnership">Investor or partnership enquiry</SelectItem>
                          <SelectItem value="other">Something else</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-sm font-medium mb-2 block">
                        How would you describe your current situation?
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="e.g. We have AI running but no accountability documentation. We have a regulatory review coming. We are preparing for FCA scrutiny."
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
                      {isSubmitting ? "Sending..." : "Send message"}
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
