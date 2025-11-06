import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
      
      <main className="pt-32 pb-20 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Info */}
            <div className="lg:pt-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-contact-headline">
                Let's Build Your Competitive Moat Together
              </h1>
              <p className="text-lg text-muted-foreground mb-12 max-w-md">
                Ready to turn your customers into a community that competitors cannot replicate? Let's discuss whether community can become your defensible advantage.
              </p>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Email</h3>
                  <a 
                    href="mailto:hello@buildmoat.co.uk" 
                    className="text-base hover-elevate inline-block px-2 py-1"
                    data-testid="link-email"
                  >
                    hello@buildmoat.co.uk
                  </a>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Location</h3>
                  <p className="text-base text-muted-foreground">
                    London, United Kingdom
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div>
              <Card className="bg-muted/30">
                <CardContent className="p-8 md:p-10">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-sm font-semibold mb-2 block">
                        Name
                      </Label>
                      <Input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter your name..."
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-name"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-sm font-semibold mb-2 block">
                        Email Address
                      </Label>
                      <Input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your e-mail..."
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-email"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone" className="text-sm font-semibold mb-2 block">
                        Phone Number
                      </Label>
                      <Input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Enter your phone number..."
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-background border-border"
                        data-testid="input-phone"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="subject" className="text-sm font-semibold mb-2 block">
                        Subject
                      </Label>
                      <Select onValueChange={handleSubjectChange} value={formData.subject}>
                        <SelectTrigger className="bg-background border-border" data-testid="select-subject">
                          <SelectValue placeholder="Select your subject..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="blueprint">MOAT Blueprint Session</SelectItem>
                          <SelectItem value="foundation">MOAT Foundation Build</SelectItem>
                          <SelectItem value="advisory">MOAT Strategic Advisory</SelectItem>
                          <SelectItem value="general">General Inquiry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="text-sm font-semibold mb-2 block">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Enter your message..."
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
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
                      variant="default" 
                      className="w-full rounded-full py-6 text-base font-semibold"
                      data-testid="button-submit-contact"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Submit"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
