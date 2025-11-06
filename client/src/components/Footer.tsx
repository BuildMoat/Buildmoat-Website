import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-foreground/10 py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <p className="text-3xl font-bold mb-4">Build Moat</p>
            <p className="text-xl font-semibold mb-6">
              Build the Moat AI Can't Copy
            </p>
          </div>
          
          <div>
            <p className="text-sm uppercase tracking-widest mb-6 font-medium">Navigation</p>
            <div className="space-y-3">
              <Link href="/about" data-testid="link-footer-about">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">About</p>
              </Link>
              <br />
              <Link href="/services" data-testid="link-footer-services">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">Services</p>
              </Link>
              <br />
              <Link href="/contact" data-testid="link-footer-contact">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">Contact</p>
              </Link>
              <br />
              <Link href="/faq" data-testid="link-footer-faq">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">FAQ</p>
              </Link>
              <br />
              <a href="https://the-moat.beehiiv.com" target="_blank" rel="noopener noreferrer" data-testid="link-footer-newsletter">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">Newsletter</p>
              </a>
            </div>
          </div>
          
          <div>
            <p className="text-sm uppercase tracking-widest mb-6 font-medium">Proof in Action</p>
            <div className="space-y-3">
              <a href="https://broxtown.com" target="_blank" rel="noopener noreferrer" data-testid="link-footer-broxtown">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">BroxTown</p>
              </a>
              <br />
              <a href="https://hertstown.com" target="_blank" rel="noopener noreferrer" data-testid="link-footer-hertstown">
                <p className="cursor-pointer hover-elevate text-muted-foreground hover:text-foreground transition-colors inline-block">HertsTown</p>
              </a>
            </div>
            <div className="mt-6">
              <p className="text-sm uppercase tracking-widest mb-3 font-medium">Contact</p>
              <div className="space-y-2 text-muted-foreground text-sm">
                <p>hello@buildmoat.co.uk</p>
                <p>London, UK</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Build Moat. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Strategic defensibility through community.
          </p>
        </div>
      </div>
    </footer>
  );
}
