import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle, ArrowRight, Download, Mail, PackageCheck } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface ProtectedDownload {
  slug: string;
  filename: string;
  label: string;
  url: string;
}

interface PurchaseAccess {
  resource: { id: string; title: string };
  files: ProtectedDownload[];
  bundleUrl: string;
}

export default function PurchaseSuccess() {
  const [purchase, setPurchase] = useState<PurchaseAccess | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const sessionId = new URLSearchParams(window.location.search).get("session_id");
  const token = new URLSearchParams(window.location.search).get("token");

  useEffect(() => {
    if (!sessionId && !token) return;
    setIsLoading(true);
    const accessQuery = token
      ? `token=${encodeURIComponent(token)}`
      : `session_id=${encodeURIComponent(sessionId || "")}`;
    fetch(`/api/stripe/purchase-access?${accessQuery}`)
      .then(async (response) => response.ok ? response.json() : null)
      .then((data) => {
        if (data?.resource?.id === "ai-accountability-starter-kit") {
          setPurchase(data);
          trackEvent("starter_kit_checkout_completed", "paid-resource", "ai-accountability-starter-kit", 495);
        }
      })
      .catch(() => undefined)
      .finally(() => setIsLoading(false));
  }, [sessionId, token]);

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

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">{purchase ? "Your AI Accountability Starter Kit is ready" : "Payment confirmed"}</h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-4">
            {purchase
              ? "Your download bundle contains the editable templates, workshop materials, worked example and implementation guide."
              : "Thank you for your purchase. Check your email inbox for your download."}
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-8">
            <Mail className="w-4 h-4" />
            <span>Your protected access link has also been sent to the email you provided at checkout.</span>
          </div>

          {isLoading && <p className="text-sm text-muted-foreground mb-8">Verifying your protected download access…</p>}

          {purchase && (
            <div className="text-left border border-border bg-muted/30 p-6 md:p-8 mb-12">
              <div className="flex items-center gap-3 mb-4">
                <PackageCheck className="w-5 h-5" />
                <h2 className="font-bold text-xl">Download your implementation bundle</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">Start with the Implementation Guide, then choose one priority workflow and complete the AI Use-Case Accountability Record with the relevant business, Technology, Risk and Compliance stakeholders.</p>
              <a
                href={purchase.bundleUrl}
                onClick={() => trackEvent("starter_kit_download_all", "paid-resource", "ai-accountability-starter-kit")}
                className="inline-flex items-center gap-2 bg-foreground text-background font-semibold px-5 py-3 mb-6 hover-elevate"
                data-testid="button-starter-kit-download-all"
              >
                <Download className="w-4 h-4" /> Download the complete ZIP bundle
              </a>
              <div className="divide-y divide-border border-t border-border">
                {purchase.files.map((file) => (
                  <a
                    key={file.slug}
                    href={file.url}
                    onClick={() => trackEvent("starter_kit_download_individual", "paid-resource", file.filename)}
                    className="flex items-center justify-between gap-4 py-3 text-sm hover:text-muted-foreground"
                    data-testid={`link-starter-kit-download-${file.slug}`}
                  >
                    <span>{file.label}</span><Download className="w-4 h-4 flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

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
