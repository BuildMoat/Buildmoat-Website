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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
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
                    
                    <Button 
                      type="submit" 
                      variant="default" 
                      className="w-full rounded-full py-6 text-base font-semibold"
                      data-testid="button-submit-contact"
                    >
                      Submit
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
