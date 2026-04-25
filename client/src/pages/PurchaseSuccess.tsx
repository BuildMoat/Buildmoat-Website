import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle, ArrowRight, Mail } from "lucide-react";

export default function PurchaseSuccess() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 py-24 text-center">
        <div className="max-w-lg">
          <div className="flex justify-center mb-8">
            <div className="bg-foreground p-5 rounded-full">
              <CheckCircle className="w-10 h-10 text-background" />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Payment confirmed
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-4">
            Thank you for your purchase. Check your email inbox for your download.
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-12">
            <Mail className="w-4 h-4" />
            <span>Your download has been sent to the email you provided at checkout.</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/resources">
              <Button variant="outline" size="lg" data-testid="button-back-to-resources">
                Back to Resources
              </Button>
            </Link>
            <a href="https://buildmoat.beehiiv.com" target="_blank" rel="noopener noreferrer">
              <Button size="lg" data-testid="button-join-newsletter">
                Join the Newsletter
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
