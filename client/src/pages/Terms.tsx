import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Terms and Conditions"
        description="BuildMoat's Terms and Conditions governing use of our website and services."
        canonical="/terms"
      />
      <Navigation />
      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-32">
        <h1 className="text-4xl md:text-5xl font-bold mb-8" data-testid="heading-terms">Terms and Conditions</h1>
        
        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-agreement">Agreement to Terms</h2>
            <p>
              By accessing and using the BuildMoat website and services, you agree to be bound 
              by these Terms and Conditions. If you do not agree with any part of these terms, 
              you may not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-services-description">Services Description</h2>
            <p>
              BuildMoat provides strategic consultancy services focused on helping founder-led 
              businesses build defensible competitive advantages through community design. Our 
              services include The MOAT Framework<sup>™</sup> methodology, assessments, and consulting.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-use-of-services">Use of Services</h2>
            <p className="mb-4">You agree to use our services only for lawful purposes. You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Transmit malicious code or harmful materials</li>
              <li>Interfere with the proper functioning of our services</li>
              <li>Attempt to gain unauthorized access to our systems</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-consulting-engagements">Consulting Services and Engagements</h2>
            <p className="mb-4">
              For consulting engagements, specific terms will be outlined in separate service 
              agreements. These agreements will typically cover:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Scope of Work:</strong> Detailed description of deliverables and timelines</li>
              <li><strong>Fees and Payment:</strong> Professional fees, payment schedules, and accepted payment methods</li>
              <li><strong>Expenses:</strong> Reimbursable expenses and approval processes</li>
              <li><strong>Changes to Scope:</strong> Process for handling scope changes and additional work</li>
              <li><strong>Project Timeline:</strong> Start date, milestones, and completion expectations</li>
            </ul>
            <p className="mt-4">
              All consulting engagements are subject to availability and mutual agreement on terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-fees-payment">Fees and Payment Terms</h2>
            <p className="mb-4">For consulting services:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fees will be agreed upon in writing before commencement of work</li>
              <li>Payment terms are typically net 14 days from invoice date unless otherwise agreed</li>
              <li>Late payments may incur interest charges as permitted by law</li>
              <li>Refund policies, if applicable, will be specified in individual service agreements</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-confidentiality">Confidentiality and Non-Disclosure</h2>
            <p className="mb-4">
              BuildMoat recognizes that consulting engagements may involve sharing confidential 
              business information. We commit to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Maintaining strict confidentiality of all client information</li>
              <li>Not disclosing client information to third parties without written consent</li>
              <li>Using client information solely for the purpose of providing agreed services</li>
              <li>Implementing appropriate security measures to protect confidential data</li>
            </ul>
            <p className="mt-4">
              Separate non-disclosure agreements may be executed for specific engagements requiring 
              additional confidentiality protections.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-client-responsibilities">Client Responsibilities</h2>
            <p className="mb-4">To ensure successful consulting engagements, clients agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide timely access to necessary information, personnel, and resources</li>
              <li>Respond promptly to requests for feedback and approvals</li>
              <li>Communicate any concerns or issues in a timely manner</li>
              <li>Make payment according to agreed terms</li>
              <li>Comply with all applicable laws and regulations in their use of our services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-intellectual-property">Intellectual Property</h2>
            <p className="mb-4">
              All content on this website, including text, graphics, logos, and software, is the 
              property of BuildMoat or its content suppliers and is protected by intellectual 
              property laws.
            </p>
            <p className="mb-4">
              The MOAT Framework<sup>™</sup> and related methodologies are proprietary to BuildMoat. 
              Client deliverables and ownership of work product will be specified in individual 
              service agreements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-assessment">Assessment Results</h2>
            <p>
              The MOAT Assessment and its results are provided for informational purposes only. 
              While we strive for accuracy, the assessment does not constitute professional advice 
              and should not be relied upon as the sole basis for business decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-termination">Termination</h2>
            <p className="mb-4">
              Either party may terminate a consulting engagement under the following conditions:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>By Agreement:</strong> Mutual written agreement to terminate</li>
              <li><strong>For Convenience:</strong> Either party may terminate with 14 days written notice</li>
              <li><strong>For Cause:</strong> Immediate termination for material breach of agreement</li>
            </ul>
            <p className="mt-4">
              Upon termination, client remains responsible for payment of all work completed up to 
              the termination date plus any reimbursable expenses incurred.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-indemnification">Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless BuildMoat from any claims, damages, losses, 
              or expenses (including reasonable legal fees) arising from your use of our services, 
              your violation of these terms, or your violation of any rights of another party.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-limitation-liability">Limitation of Liability</h2>
            <p className="mb-4">
              To the fullest extent permitted by law, BuildMoat shall not be liable for any 
              indirect, incidental, special, consequential, or punitive damages arising from 
              your use of our services or inability to use our services.
            </p>
            <p>
              Our total liability for any claims related to our services shall not exceed the 
              amount paid by you for the specific services giving rise to the claim in the 
              12 months preceding the claim.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-warranties">Disclaimer of Warranties</h2>
            <p>
              Our services are provided "as is" without warranties of any kind, either express 
              or implied. We do not guarantee that our services will be uninterrupted, secure, 
              or error-free. We make no warranties regarding the accuracy, completeness, or 
              timeliness of information provided.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-dispute-resolution">Dispute Resolution</h2>
            <p className="mb-4">
              In the event of any dispute arising from these Terms or our services:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Parties agree to first attempt resolution through good faith negotiation</li>
              <li>If negotiation fails, parties may pursue mediation before litigation</li>
              <li>Any legal proceedings shall be governed by the laws of England and Wales</li>
              <li>Parties consent to the exclusive jurisdiction of the courts of England and Wales</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-third-party">Third-Party Links and Services</h2>
            <p>
              Our website may contain links to third-party websites or integrate third-party 
              services. We are not responsible for the content, privacy policies, or practices 
              of third-party websites or services. Your use of third-party services is at your 
              own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-modifications">Modifications to Terms</h2>
            <p>
              We reserve the right to modify these Terms and Conditions at any time. Changes 
              will be effective immediately upon posting to our website. Material changes will 
              be communicated via email where possible. Your continued use of our services after 
              changes constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-severability">Severability</h2>
            <p>
              If any provision of these Terms is found to be unenforceable or invalid, that 
              provision will be limited or eliminated to the minimum extent necessary so that 
              these Terms otherwise remain in full force and effect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-governing-law">Governing Law</h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with the 
              laws of England and Wales. Any disputes shall be subject to the exclusive 
              jurisdiction of the courts of England and Wales.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="heading-contact">Contact Information</h2>
            <p>
              For questions about these Terms and Conditions, please contact us at:{" "}
              <a 
                href="mailto:hello@buildmoat.co.uk" 
                className="text-foreground hover:underline"
                data-testid="link-contact-terms-email"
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
