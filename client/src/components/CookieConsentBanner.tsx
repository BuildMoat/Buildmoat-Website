import { useEffect, useState } from "react";
import { Link } from "wouter";
import { disableGA, initGA } from "@/lib/analytics";
import {
  getCookieConsent,
  saveCookieConsent,
  subscribeToCookieSettings,
  type CookieConsentChoice,
} from "@/lib/cookie-consent";

export default function CookieConsentBanner() {
  const [isOpen, setIsOpen] = useState(() => getCookieConsent() === null);

  useEffect(() => {
    if (getCookieConsent() === "accepted") initGA();
    return subscribeToCookieSettings(() => setIsOpen(true));
  }, []);

  const choose = (choice: CookieConsentChoice) => {
    saveCookieConsent(choice);
    setIsOpen(false);
    if (choice === "accepted") {
      initGA();
    } else {
      disableGA();
    }
  };

  if (!isOpen) return null;

  return (
    <section
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-white/15 bg-[#090909] px-5 py-5 text-white shadow-[0_-12px_40px_rgba(0,0,0,0.25)] sm:px-8"
      data-testid="cookie-consent-banner"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-base font-semibold">Your cookie choice</h2>
          <p className="mt-1 text-sm leading-6 text-white/65">
            Essential cookies keep the site working. With your permission,
            analytics cookies help us understand how visitors use the site. You
            can change your choice at any time in Cookie settings.
          </p>
          <Link
            href="/privacy"
            className="mt-2 inline-block text-sm text-[#c4e66c] underline underline-offset-4 hover:text-white"
          >
            Read our Privacy Policy
          </Link>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="min-h-11 border border-white/30 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4e66c]"
            data-testid="button-reject-analytics"
          >
            Reject optional
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="min-h-11 bg-[#c4e66c] px-4 text-sm font-semibold text-[#202622] transition-colors hover:bg-[#d4ef8c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            data-testid="button-accept-analytics"
          >
            Accept analytics
          </button>
        </div>
      </div>
    </section>
  );
}
