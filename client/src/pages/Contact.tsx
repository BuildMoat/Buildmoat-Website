import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImage from '@assets/pexels-vlada-karpovich-8367814_1768697629859.jpg';
import { scrollToDemo } from "@/lib/scrollToDemo";
import { trackEvent } from "@/lib/analytics";

export default function Contact() {
  const assessmentIntent =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("intent") === "authority-value-assessment";
  const [formData, setFormData] = useState({
    name: "",
    firm: "",
    role: "",
    email: "",
    subject: assessmentIntent ? "authority-value-assessment" : "",
    message: assessmentIntent ? "I would like to discuss the findings from my AI Authority and Value Assessment." : "",
    honeypot: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;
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
        if (assessmentIntent) trackEvent("authority_assessment_followup_submitted", "assessment", "contact_form");
        toast({ title: "Message sent", description: "We will be in touch shortly." });
        setFormData({ name: "", firm: "", role: "", email: "", subject: "", message: "", honeypot: "" });
      } else {
        toast({ variant: "destructive", title: "Failed to send message", description: data.error || "Something went wrong. Please try again or email us directly." });
      }
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Failed to send message. Please email us at hello@buildmoat.co.uk" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="contact-page min-h-screen bg-[#f3f4ef] text-[#202622]">
      <SEO
        title="Start with One Agent Workflow | Contact BuildMoat"
        description="Map agent authority, controls, resilience and evidence across your environment to support accountable oversight."
        canonical="/contact"
      />
      <Navigation />

      <main>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/40" />
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <p className="font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase mb-6">
              Contact
            </p>
            <h1
              id="contact-heading"
              className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-[-.055em] text-white"
              data-testid="text-contact-headline"
            >
              Start with one agent workflow.
            </h1>
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="contact-content py-24 md:py-32 px-8 md:px-16 lg:px-20 bg-[#f3f4ef]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* Left: info */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-8">
                Your Starting Point
              </p>
              <p className="text-lg text-foreground/55 leading-relaxed mb-4">
                See how BuildMoat can map agent authority, controls, resilience and evidence across your existing environment.
              </p>
              <p className="text-lg text-foreground/55 leading-relaxed mb-12">
                Whether you are preparing to deploy an AI agent, reviewing a live workflow or responding to an emerging control concern, BuildMoat helps you identify the authority, technical controls and evidence required for accountable oversight.
              </p>

              <div className="space-y-8 pt-8 border-t border-foreground/10">
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase">Direct Email</p>
                  <a
                    href="mailto:hello@buildmoat.co.uk"
                    className="text-lg font-medium hover:opacity-70 transition-opacity"
                    data-testid="link-email"
                  >
                    hello@buildmoat.co.uk
                  </a>
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase">Headquarters</p>
                  <p className="text-lg font-medium">London, United Kingdom</p>
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase">Next Step</p>
                  <p className="text-base text-foreground/55 leading-relaxed">
                    Tell us what you are working on. We will recommend the most relevant next step.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="contact-form-panel bg-[#e8ebe4] p-8 md:p-10">
              <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/35 uppercase mb-8">
                Tell Us About Your Situation
              </p>
              <form onSubmit={handleSubmit} className="space-y-5">

                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-sm font-medium">Name *</Label>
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

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="firm" className="text-sm font-medium">Firm *</Label>
                    <Input
                      type="text"
                      id="firm"
                      name="firm"
                      placeholder="Your firm"
                      value={formData.firm}
                      onChange={handleChange}
                      className="bg-background border-border"
                      data-testid="input-firm"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="role" className="text-sm font-medium">Role</Label>
                    <Input
                      type="text"
                      id="role"
                      name="role"
                      placeholder="e.g. SMF16, CCO"
                      value={formData.role}
                      onChange={handleChange}
                      className="bg-background border-border"
                      data-testid="input-role"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-medium">Work email *</Label>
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

                <div className="space-y-1.5">
                  <Label htmlFor="contact-subject" className="text-sm font-medium">I'm interested in…</Label>
                  <Select onValueChange={(v) => setFormData(prev => ({ ...prev, subject: v }))} value={formData.subject}>
                    <SelectTrigger id="contact-subject" className="bg-background border-border" data-testid="select-subject">
                      <SelectValue placeholder="Select a topic" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="demo">Request a demo</SelectItem>
                      <SelectItem value="authority-value-assessment">AI Authority and Value Assessment</SelectItem>
                      <SelectItem value="managed-service">BuildMoat managed service</SelectItem>
                      <SelectItem value="investor-partnership">Investor or partnership enquiry</SelectItem>
                      <SelectItem value="other">Something else</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-sm font-medium">
                    What agent workflow are you working on?
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="e.g. Preparing to deploy an agent, reviewing a live workflow, or responding to a control concern."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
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
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="pt-1">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-foreground text-background font-medium group"
                    data-testid="button-submit-contact"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending…" : "Send message"}
                    {!isSubmitting && <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />}
                  </Button>
                </div>

              </form>
            </div>

          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
