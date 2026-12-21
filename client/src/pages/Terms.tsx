import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Terms and Conditions | Evidencing AI Accountability"
        description="BuildMoat's Terms and Conditions governing use of our website and services. Effective June 2026."
        canonical="/terms"
      />
      <Navigation />
      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-32">
        <h1 className="text-4xl md:text-5xl font-bold mb-3" data-testid="heading-terms">Terms and Conditions</h1>
        <p className="text-sm text-muted-foreground mb-2">Effective date: June 2026</p>
        <p className="text-sm text-muted-foreground mb-12">BuildMoat Ltd · hello@buildmoat.co.uk · buildmoat.co.uk</p>

        <div className="space-y-10 text-muted-foreground">

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-agreement">1. Agreement to Terms</h2>
            <p>
              By accessing and using the BuildMoat website and services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-about">2. About BuildMoat</h2>
            <p className="mb-4">
              BuildMoat Ltd provides accountability infrastructure for AI in regulated financial services. Our services include the AI Accountability Mapping Review, the BuildMoat managed service platform, and associated workflow infrastructure, analytical tools, and governance documentation support.
            </p>
            <p>
              BuildMoat is not a regulated firm under the Financial Services and Markets Act 2000. We do not provide legal advice, regulatory advice, compliance advice, or any form of regulated activity as defined by the FCA. All regulatory interpretation, compliance decision-making, and accountability under SM&CR and applicable regulatory frameworks remain solely with the client organisation and its authorised personnel.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-services">3. Services</h2>
            <p className="mb-4">
              BuildMoat services are delivered under separate Master Services Agreements and Data Processing Agreements executed between BuildMoat Ltd and the client organisation. These agreements govern the specific scope, fees, timelines, data handling obligations, and performance standards applicable to each engagement.
            </p>
            <p>
              These Terms and Conditions apply to use of the BuildMoat website and to any pre-contractual engagement including assessment completions, contact form submissions, and mapping review sessions. They do not replace or supersede the terms of any executed Master Services Agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-mapping-review">4. AI Accountability Mapping Review</h2>
            <p className="mb-4">
              The AI Accountability Mapping Review is a fixed-fee analytical engagement. It produces a structured gap report mapping the client's AI workflows to their existing SM&CR frameworks. The output is informational and supportive in nature. It does not constitute compliance advice, legal advice, or a regulatory opinion.
            </p>
            <p>
              The client's compliance team or external advisers remain responsible for reviewing all findings, determining applicability to their specific circumstances, and making all compliance decisions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-assessment-tools">5. Website and Assessment Tools</h2>
            <p className="mb-4">
              BuildMoat operates a free AI Authority &amp; Value Assessment on its website. Its indicative findings are based on participant-reported information and are provided for informational purposes only. They are not compliance advice, legal advice, independent assurance, deployment approval, or a professional opinion on the organisation's regulatory position.
            </p>
            <p>
              Results are generated using deterministic rules applied to self-reported inputs. Commercial estimates are not independently verified. Organisations remain responsible for validating findings against their actual controls, policies and operating environment.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-use-of-services">6. Use of Services</h2>
            <p className="mb-4">You agree to use BuildMoat services only for lawful purposes. You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on BuildMoat's intellectual property rights</li>
              <li>Transmit malicious code or harmful materials</li>
              <li>Misrepresent your identity, firm, or regulatory status when engaging with BuildMoat</li>
              <li>Attempt to gain unauthorised access to BuildMoat systems or client data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-intellectual-property">7. Intellectual Property</h2>
            <p className="mb-4">
              All content on this website, including text, graphics, design, software, and documentation, is the property of BuildMoat Ltd or its licensors and is protected by applicable intellectual property laws.
            </p>
            <p className="mb-4">
              The AI Activity Register methodology, the BuildMoat accountability infrastructure framework, and associated governance documentation templates are proprietary to BuildMoat Ltd.
            </p>
            <p>
              Ownership of client-specific work product, including completed AI Activity Registers, gap reports, and evidence packs, will be specified in the relevant Master Services Agreement. Where not specified, work product produced specifically for a client is owned by that client upon full payment of applicable fees.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-data-confidentiality">8. Data and Confidentiality</h2>
            <p className="mb-4">
              BuildMoat handles client data in accordance with the Data Processing Agreement executed at the commencement of each engagement. All client data, including obligation registers, AI workflow records, and compliance documentation, is stored on UK-resident infrastructure.
            </p>
            <p className="mb-4">BuildMoat commits to:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Maintaining strict confidentiality of all client information</li>
              <li>Not disclosing client information to third parties without written consent</li>
              <li>Using client information solely for the purpose of providing agreed services</li>
            </ul>
            <p>
              Where BuildMoat processes personal data on behalf of a client, it does so as a data processor under UK GDPR. The client remains the data controller.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-fees-payment">9. Fees and Payment</h2>
            <p className="mb-4">
              For the AI Accountability Mapping Review and other fixed-fee engagements, fees are agreed in writing before commencement. Payment terms are net 14 days from invoice date unless otherwise agreed in writing.
            </p>
            <p className="mb-4">
              For ongoing managed service engagements, fees, payment schedules, and renewal terms are governed by the relevant Master Services Agreement.
            </p>
            <p>
              Late payments may incur interest at the statutory rate as permitted by the Late Payment of Commercial Debts (Interest) Act 1998.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-limitation-liability">10. Limitation of Liability</h2>
            <p className="mb-4">
              BuildMoat's services are provided as workflow infrastructure and analytical support. They are not a substitute for professional compliance, legal, or regulatory advice.
            </p>
            <p className="mb-4">
              To the fullest extent permitted by law, BuildMoat shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from use of our services, reliance on our outputs without independent professional verification, or any regulatory finding, enforcement action, or compliance failure at the client organisation.
            </p>
            <p className="mb-4">
              Our total liability for any claims related to our services shall not exceed the total fees paid by the client in the 12 months preceding the claim.
            </p>
            <p>
              Nothing in these terms limits BuildMoat's liability for death or personal injury caused by negligence, fraud or fraudulent misrepresentation, or any other liability that cannot be excluded by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-warranties">11. Disclaimer of Warranties</h2>
            <p className="mb-4">
              BuildMoat services are provided on an as-is basis. We do not warrant that our services will be uninterrupted, error-free, or that outputs will be accurate, complete, or current in all circumstances.
            </p>
            <p>
              Regulatory requirements change continuously. BuildMoat makes reasonable efforts to reflect current FCA, PRA, and applicable regulatory requirements in its services but does not guarantee that outputs reflect the most current regulatory position at all times. Clients are responsible for independent verification of all regulatory matters.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-client-responsibilities">12. Client Responsibilities</h2>
            <p className="mb-4">Clients agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide timely access to necessary information, personnel, and resources required for BuildMoat to deliver services</li>
              <li>Respond promptly to requests for review and approval</li>
              <li>Apply independent professional judgment to all BuildMoat outputs before acting on them</li>
              <li>Make payment according to agreed terms</li>
              <li>Comply with all applicable laws and regulations in their use of BuildMoat services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-termination">13. Termination</h2>
            <p className="mb-4">
              For website use and pre-contractual engagements, either party may cease engagement at any time.
            </p>
            <p>
              For managed service and advisory engagements, termination terms are governed by the relevant Master Services Agreement, which includes provisions for termination by agreement, termination for convenience with notice, and termination for material breach.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-indemnification">14. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless BuildMoat Ltd from any claims, damages, losses, or expenses including reasonable legal fees arising from your misuse of our services, your violation of these terms, or your violation of any rights of a third party.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-dispute-resolution">15. Dispute Resolution</h2>
            <p className="mb-4">
              In the event of any dispute arising from these terms or our services, parties agree to first attempt resolution through good faith negotiation. If negotiation fails within 30 days, parties may pursue mediation before litigation.
            </p>
            <p>
              Any legal proceedings shall be governed by the laws of England and Wales. Parties consent to the exclusive jurisdiction of the courts of England and Wales.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-modifications">16. Modifications</h2>
            <p>
              BuildMoat reserves the right to modify these Terms and Conditions at any time. Material changes will be communicated by email to registered clients where possible. Continued use of our services after changes constitutes acceptance of the modified terms. The current effective date is displayed at the top of this document.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-severability">17. Severability</h2>
            <p>
              If any provision of these terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that these terms otherwise remain in full force and effect.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-governing-law">18. Governing Law</h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-contact">19. Contact</h2>
            <p>
              For questions about these Terms and Conditions:{" "}
              <a
                href="mailto:hello@buildmoat.co.uk"
                className="text-foreground hover:underline"
                data-testid="link-contact-terms-email"
              >
                hello@buildmoat.co.uk
              </a>
            </p>
          </section>

          <p className="text-sm pt-8 border-t border-foreground/10" data-testid="text-effective-date">
            <strong>Effective Date:</strong> June 2026
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
