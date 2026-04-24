import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';

const serviceLinks = [
  { label: "Compliance Managed Service", href: "/services/ai-compliance-copilot", desc: "Regulatory-ready AI adoption" },
  { label: "All Services", href: "/services", desc: "Overview of everything we do" },
];

export default function Navigation() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMenu = () => setIsMenuOpen(false);

  const handleServicesEnter = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    closeTimeout.current = setTimeout(() => setServicesOpen(false), 120);
  };

  const isServicesActive = location === "/services" || location.startsWith("/services/");

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-md border-b border-foreground/10 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-3 cursor-pointer">
              <img
                src={logoImage}
                alt="The Moat"
                className="h-8 w-auto"
                data-testid="image-logo"
              />
              <span className="text-2xl font-bold tracking-tight">
                BuildMoat
              </span>
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-2 ml-auto mr-4">
            <Link href="/about" data-testid="link-about">
              <span className={`cursor-pointer text-base font-medium hover-elevate px-3 py-2 ${
                location === "/about" ? "opacity-100" : "opacity-70"
              }`}>
                About
              </span>
            </Link>

            <Link href="/platform" data-testid="link-platform">
              <span className={`cursor-pointer text-base font-medium hover-elevate px-3 py-2 ${
                location === "/platform" ? "opacity-100" : "opacity-70"
              }`}>
                Platform
              </span>
            </Link>

            <Link href="/solutions" data-testid="link-solutions">
              <span className={`cursor-pointer text-base font-medium hover-elevate px-3 py-2 ${
                location === "/solutions" ? "opacity-100" : "opacity-70"
              }`}>
                Solutions
              </span>
            </Link>

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <button
                className={`flex items-center gap-1 cursor-pointer text-base font-medium hover-elevate px-3 py-2 ${
                  isServicesActive ? "opacity-100" : "opacity-70"
                }`}
                data-testid="button-services-dropdown"
                onClick={() => setServicesOpen(v => !v)}
              >
                Services
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${servicesOpen ? "rotate-180" : ""}`} />
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-60 bg-background border border-foreground/10 shadow-lg z-50">
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                    >
                      <div className={`px-5 py-4 hover-elevate cursor-pointer border-b border-foreground/5 last:border-0 ${
                        location === item.href ? "bg-muted/50" : ""
                      }`}>
                        <p className="text-sm font-semibold">{item.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/resources" data-testid="link-resources">
              <span className={`cursor-pointer text-base font-medium hover-elevate px-3 py-2 ${
                location === "/resources" ? "opacity-100" : "opacity-70"
              }`}>
                Resources
              </span>
            </Link>
            <Link href="/contact" data-testid="link-contact">
              <span className={`cursor-pointer text-base font-medium hover-elevate px-3 py-2 ${
                location === "/contact" ? "opacity-100" : "opacity-70"
              }`}>
                Contact
              </span>
            </Link>
          </div>

          <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer">
            <Button
              variant="default"
              className="hidden xl:block px-6 py-3 text-sm rounded-full"
              data-testid="button-book-assessment"
            >
              Book Accountability Review
            </Button>
          </a>

          <Link href="/login">
            <Button
              variant="outline"
              className="hidden xl:block px-6 py-3 text-sm rounded-full ml-2"
              data-testid="button-login"
            >
              Login
            </Button>
          </Link>

          <button
            className="xl:hidden text-foreground"
            data-testid="button-mobile-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="xl:hidden border-t border-foreground/10 bg-background/95 backdrop-blur-md" data-testid="mobile-menu">
            <div className="px-6 py-4 space-y-3">
              <Link href="/about" onClick={closeMenu}>
                <div className={`cursor-pointer text-base font-medium py-2 ${
                  location === "/about" ? "opacity-100" : "opacity-70"
                }`} data-testid="link-about-mobile">
                  About
                </div>
              </Link>
              <Link href="/platform" onClick={closeMenu}>
                <div className={`cursor-pointer text-base font-medium py-2 ${
                  location === "/platform" ? "opacity-100" : "opacity-70"
                }`} data-testid="link-platform-mobile">
                  Platform
                </div>
              </Link>
              <Link href="/solutions" onClick={closeMenu}>
                <div className={`cursor-pointer text-base font-medium py-2 ${
                  location === "/solutions" ? "opacity-100" : "opacity-70"
                }`} data-testid="link-solutions-mobile">
                  Solutions
                </div>
              </Link>

              {/* Mobile Services group */}
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-[0.15em] text-muted-foreground pt-1 pb-0.5">SERVICES</p>
                {serviceLinks.map((item) => (
                  <Link key={item.href} href={item.href} onClick={closeMenu}>
                    <div className={`cursor-pointer text-base font-medium py-2 pl-3 border-l border-foreground/10 ${
                      location === item.href ? "opacity-100" : "opacity-70"
                    }`} data-testid={`link-service-mobile-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                      {item.label}
                    </div>
                  </Link>
                ))}
              </div>

              <Link href="/resources" onClick={closeMenu}>
                <div className={`cursor-pointer text-base font-medium py-2 ${
                  location === "/resources" ? "opacity-100" : "opacity-70"
                }`} data-testid="link-resources-mobile">
                  Resources
                </div>
              </Link>
              <Link href="/contact" onClick={closeMenu}>
                <div className={`cursor-pointer text-base font-medium py-2 ${
                  location === "/contact" ? "opacity-100" : "opacity-70"
                }`} data-testid="link-contact-mobile">
                  Contact
                </div>
              </Link>

              <div className="pt-4 border-t border-foreground/10 space-y-3">
                <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                  <Button
                    variant="default"
                    className="w-full px-6 py-3 text-sm"
                    data-testid="button-book-assessment-mobile"
                  >
                    Book Accountability Review
                  </Button>
                </a>
                <Link href="/login" onClick={closeMenu}>
                  <Button
                    variant="outline"
                    className="w-full px-6 py-3 text-sm rounded-full"
                    data-testid="button-login-mobile"
                  >
                    Login
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
