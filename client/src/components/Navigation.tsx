import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';
import { scrollToDemo } from "@/lib/scrollToDemo";

type NavigationProps = {
  opaqueAtTop?: boolean;
  darkSurface?: boolean;
  ctaLabel?: string;
  onCtaClick?: () => void;
};

export default function Navigation({
  opaqueAtTop = false,
  darkSurface = false,
  ctaLabel = "Request a Demo",
  onCtaClick = scrollToDemo,
}: NavigationProps) {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Platform", href: "/platform", testId: "link-platform" },
    { label: "Solutions", href: "/solutions", testId: "link-solutions" },
    { label: "About", href: "/about", testId: "link-about" },
    { label: "Contact", href: "/contact", testId: "link-contact" },
  ];

  const transparent = !opaqueAtTop && !scrolled && !isMenuOpen;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        transparent
          ? "bg-transparent border-b border-transparent"
          : darkSurface
            ? "bg-[#090909]/95 backdrop-blur-md border-b border-white/10"
            : "bg-background/95 backdrop-blur-md border-b border-foreground/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-3 cursor-pointer">
              <img
                src={logoImage}
                alt=""
                aria-hidden="true"
                className={`h-8 w-auto transition-all duration-300 ${transparent || darkSurface ? "invert" : ""}`}
                data-testid="image-logo"
              />
              <span className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${transparent || darkSurface ? "text-white" : "text-foreground"}`}>
                BuildMoat
              </span>
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-2 ml-auto mr-4">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} data-testid={item.testId}>
                <span className={`cursor-pointer text-base font-medium hover-elevate px-3 py-2 transition-colors duration-300 ${
                  transparent || darkSurface
                    ? location === item.href ? "text-white opacity-100" : "text-white/70"
                    : location === item.href ? "opacity-100" : "opacity-70"
                }`}>
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          <Button
            variant={transparent || darkSurface ? "outline" : "default"}
            className={`hidden xl:block px-6 py-3 text-sm font-bold rounded-full shadow-md transition-all duration-300 ${
              transparent || darkSurface
                ? "border-white bg-white text-black hover:border-white hover:bg-white/90 hover:text-black"
                : "border-black bg-black text-white hover:border-black hover:bg-black/90 hover:text-white"
            }`}
            onClick={onCtaClick}
            data-testid="button-book-assessment"
          >
            {ctaLabel}
          </Button>

          <button
            className={`xl:hidden transition-colors duration-300 ${transparent || darkSurface ? "text-white" : "text-foreground"}`}
            data-testid="button-mobile-menu"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>

        <div
          id="mobile-navigation-menu"
          className={`xl:hidden border-t backdrop-blur-md ${darkSurface ? "border-white/10 bg-[#090909]/95 text-white" : "border-foreground/10 bg-background/95"}`}
          data-testid="mobile-menu"
          hidden={!isMenuOpen}
        >
            <div className="px-6 py-4 space-y-3">
              {navLinks.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMenu}>
                  <div className={`cursor-pointer text-base font-medium py-2 ${
                    location === item.href ? "opacity-100" : "opacity-70"
                  }`} data-testid={`${item.testId}-mobile`}>
                    {item.label}
                  </div>
                </Link>
              ))}
              <div className="pt-4 border-t border-foreground/10">
                <Button
                  variant="default"
                  className="w-full px-6 py-3 text-sm font-bold bg-black text-white hover:bg-black/90 hover:text-white"
                  onClick={() => { closeMenu(); onCtaClick(); }}
                  data-testid="button-book-assessment-mobile"
                >
                  {ctaLabel}
                </Button>
              </div>
            </div>
        </div>
      </div>
    </nav>
  );
}
