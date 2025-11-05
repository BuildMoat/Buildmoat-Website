import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-foreground py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="text-xl font-semibold mb-2">Build Moat</p>
            <p className="text-muted-foreground">Strategic defensibility through community.</p>
          </div>
          
          <div className="flex gap-12">
            <Link href="/about" data-testid="link-footer-about">
              <span className="cursor-pointer hover-elevate px-2 py-1">About</span>
            </Link>
            <Link href="/services" data-testid="link-footer-services">
              <span className="cursor-pointer hover-elevate px-2 py-1">Services</span>
            </Link>
            <Link href="/contact" data-testid="link-footer-contact">
              <span className="cursor-pointer hover-elevate px-2 py-1">Contact</span>
            </Link>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-foreground/10">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Build Moat. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
