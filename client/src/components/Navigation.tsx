import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import logoImage from '@assets/The-Moat-logo_1762421522052.png';

export default function Navigation() {
  const [location] = useLocation();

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
                Build Moat
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2 ml-auto mr-4">
            <Link href="/about" data-testid="link-about">
              <span className={`cursor-pointer text-base font-medium hover-elevate px-3 py-2 ${
                location === "/about" ? "opacity-100" : "opacity-70"
              }`}>
                About
              </span>
            </Link>
            <Link href="/moat-framework" data-testid="link-framework">
              <span className={`cursor-pointer text-base font-medium hover-elevate px-3 py-2 ${
                location === "/moat-framework" ? "opacity-100" : "opacity-70"
              }`}>
                Framework
              </span>
            </Link>
            <Link href="/services" data-testid="link-services">
              <span className={`cursor-pointer text-base font-medium hover-elevate px-3 py-2 ${
                location === "/services" ? "opacity-100" : "opacity-70"
              }`}>
                Services
              </span>
            </Link>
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

          <a href="https://calendly.com/emekaogb/moat-audit-session" target="_blank" rel="noopener noreferrer">
            <Button 
              variant="default" 
              className="hidden md:block px-6 py-3 text-sm rounded-full"
              data-testid="button-book-assessment"
            >
              Book Audit Session
            </Button>
          </a>

          <Link href="/login">
            <Button 
              variant="outline" 
              className="hidden md:block px-6 py-3 text-sm rounded-full ml-2"
              data-testid="button-login"
            >
              Login
            </Button>
          </Link>

          <button
            className="md:hidden text-foreground"
            data-testid="button-mobile-menu"
            onClick={() => console.log('Mobile menu toggle')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
