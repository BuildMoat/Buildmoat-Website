import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Privacy Policy"
        description="BuildMoat's Privacy Policy — how we collect, use, and protect your personal data in compliance with UK GDPR and data protection law."
        canonical="/privacy"
      />
      <Navigation />
      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-32">
        <h1 className="text-4xl md:text-5xl font-bold mb-8" data-testid="heading-privacy-policy">Privacy Policy</h1>
        
        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-introduction">Introduction</h2>
            <p>
              BuildMoat ("we," "our," or "us") is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, and safeguard your information 
              when you visit our website and use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-data-controller">Data Controller</h2>
            <p className="mb-4">The data controller responsible for your personal information is:</p>
            <div className="pl-6 space-y-1">
              <p><strong>BuildMoat</strong></p>
              <p>Hertfordshire, United Kingdom</p>
              <p>
                Email: <a 
                  href="mailto:hello@buildmoat.co.uk" 
                  className="text-foreground hover:underline"
                  data-testid="link-contact-email"
                >
                  hello@buildmoat.co.uk
                </a>
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-information-collected">Information We Collect</h2>
            <p className="mb-4">We collect information that you provide directly to us, including:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Contact information (name, email address, company name)</li>
              <li>Professional information (job title, company size, industry)</li>
              <li>Assessment responses and business information</li>
              <li>Communication preferences</li>
              <li>Technical information (IP address, browser type, device information)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-legal-basis">Legal Basis for Processing</h2>
            <p className="mb-4">Under UK GDPR, we process your personal data on the following legal bases:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Consent:</strong> When you opt-in to receive newsletters or marketing communications</li>
              <li><strong>Contract:</strong> To provide consulting services you've requested</li>
              <li><strong>Legitimate Interests:</strong> To improve our services, respond to inquiries, and conduct business analytics</li>
              <li><strong>Legal Obligation:</strong> To comply with applicable laws and regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-how-we-use">How We Use Your Information</h2>
            <p className="mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide and improve our services</li>
              <li>Send you assessment results and recommendations</li>
              <li>Communicate with you about our services</li>
              <li>Send newsletters and marketing communications (with your consent)</li>
              <li>Respond to your inquiries and requests</li>
              <li>Analyze and improve website performance</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-data-retention">Data Retention</h2>
            <p className="mb-4">We retain your personal information for as long as necessary to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide ongoing services to you</li>
              <li>Comply with legal obligations (typically 6-7 years for business records)</li>
              <li>Resolve disputes and enforce our agreements</li>
            </ul>
            <p className="mt-4">
              Marketing data is retained until you withdraw consent. Assessment data is retained 
              for 3 years unless you request earlier deletion.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-data-sharing">Data Sharing and Disclosure</h2>
            <p className="mb-4">
              We do not sell, trade, or rent your personal information to third parties. 
              We may share your information with:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Service Providers:</strong> Email delivery (SendGrid), newsletter platform (Beehiiv), and hosting services</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our legal rights</li>
              <li><strong>Business Transfers:</strong> In connection with any merger, sale, or acquisition of our business</li>
            </ul>
            <p className="mt-4">
              All third-party service providers are required to maintain appropriate security measures 
              and are prohibited from using your data for their own purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-international-transfers">International Data Transfers</h2>
            <p>
              Some of our service providers are located outside the UK/EEA. When we transfer your 
              data internationally, we ensure appropriate safeguards are in place, such as Standard 
              Contractual Clauses or reliance on adequacy decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-data-security">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your 
              personal information against unauthorized access, alteration, disclosure, or destruction. 
              These include encryption, secure servers, access controls, and regular security assessments.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-your-rights">Your Rights Under UK GDPR</h2>
            <p className="mb-4">You have the following rights regarding your personal data:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Right of Access:</strong> Request a copy of the personal information we hold about you</li>
              <li><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete information</li>
              <li><strong>Right to Erasure:</strong> Request deletion of your personal data (subject to legal obligations)</li>
              <li><strong>Right to Restrict Processing:</strong> Request that we limit how we use your data</li>
              <li><strong>Right to Data Portability:</strong> Receive your data in a structured, commonly used format</li>
              <li><strong>Right to Object:</strong> Object to processing based on legitimate interests or for direct marketing</li>
              <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time where processing is based on consent</li>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, please contact us at{" "}
              <a 
                href="mailto:hello@buildmoat.co.uk" 
                className="text-foreground hover:underline"
                data-testid="link-rights-email"
              >
                hello@buildmoat.co.uk
              </a>. 
              We will respond within one month of receiving your request.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-complaints">Right to Lodge a Complaint</h2>
            <p>
              If you believe we have not handled your personal data in accordance with UK GDPR, 
              you have the right to lodge a complaint with the Information Commissioner's Office (ICO):
            </p>
            <div className="pl-6 mt-4 space-y-1">
              <p><strong>Information Commissioner's Office</strong></p>
              <p>Wycliffe House, Water Lane</p>
              <p>Wilmslow, Cheshire, SK9 5AF</p>
              <p>
                Website:{" "}
                <a 
                  href="https://ico.org.uk" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-foreground hover:underline"
                  data-testid="link-ico-website"
                >
                  ico.org.uk
                </a>
              </p>
              <p>Helpline: 0303 123 1113</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-cookies">Cookies</h2>
            <p>
              We use cookies and similar tracking technologies to improve your browsing experience, 
              maintain sessions, and analyze website traffic. Essential cookies are necessary for 
              the website to function. You can control non-essential cookie settings through your 
              browser preferences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-changes">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any 
              material changes by posting the new policy on this page with an updated effective date. 
              For significant changes, we may also notify you via email.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-contact">Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or how we handle your information, 
              please contact us at:{" "}
              <a 
                href="mailto:hello@buildmoat.co.uk" 
                className="text-foreground hover:underline"
                data-testid="link-contact-privacy-email"
              >
                hello@buildmoat.co.uk
              </a>
            </p>
          </section>

          <p className="text-sm pt-8" data-testid="text-effective-date">
            <strong>Effective Date:</strong> November 2025
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
