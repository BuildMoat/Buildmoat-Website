import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Privacy Policy | Evidencing AI Accountability"
        description="BuildMoat's Privacy Policy — how we collect, use, and protect your personal data in compliance with UK GDPR and data protection law. Effective June 2026."
        canonical="/privacy"
      />
      <Navigation />
      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-32">
        <h1 className="text-4xl md:text-5xl font-bold mb-3" data-testid="heading-privacy-policy">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-2">Effective date: June 2026</p>
        <p className="text-sm text-muted-foreground mb-12">BuildMoat Ltd · hello@buildmoat.co.uk · buildmoat.co.uk</p>

        <div className="space-y-10 text-muted-foreground">

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-introduction">1. Introduction</h2>
            <p className="mb-4">
              BuildMoat Ltd is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and safeguard your personal information when you visit our website, complete our AI Authority &amp; Value Assessment, or engage with our services.
            </p>
            <p>
              We take our data protection obligations seriously. As a company that builds accountability infrastructure for regulated financial services firms, we hold ourselves to the same standard of documented, evidenceable governance that we ask of our clients.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-data-controller">2. Data Controller</h2>
            <p className="mb-4">The data controller responsible for your personal information is:</p>
            <address className="not-italic space-y-1">
              <p>BuildMoat Ltd</p>
              <p>London, United Kingdom</p>
              <p>
                Email:{" "}
                <a href="mailto:hello@buildmoat.co.uk" className="text-foreground hover:underline">
                  hello@buildmoat.co.uk
                </a>
              </p>
              <p>
                Website:{" "}
                <a href="https://buildmoat.co.uk" className="text-foreground hover:underline" target="_blank" rel="noopener noreferrer">
                  buildmoat.co.uk
                </a>
              </p>
            </address>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-information-collected">3. Information We Collect</h2>
            <p className="mb-4">We collect information you provide directly to us, including:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong className="text-foreground">Contact information:</strong> name, work email address, organisation, job title, country, and any optional telephone number or website address you provide.</li>
              <li><strong className="text-foreground">Assessment responses:</strong> organisation and regulatory context, the agent workflow and proposed action, participant-reported commercial estimates, and responses about accountability, delegated authority, controls, customer protection, evidence and readiness. We do not ask for customer names or confidential case data.</li>
              <li><strong className="text-foreground">Assessment findings:</strong> indicative findings across seven dimensions and an internal commercial follow-up classification. Internal qualification scores are not shown in your report and are not regulatory or compliance scores.</li>
              <li><strong className="text-foreground">Enquiry information:</strong> the content of messages submitted via our contact form, including your description of your firm's current situation.</li>
              <li><strong className="text-foreground">Communication preferences:</strong> whether you have opted in to receive updates from BuildMoat.</li>
            </ul>
            <p className="mb-4">
              We also collect technical information automatically when you visit our website, including IP address, browser type, device information, pages visited, and time spent on pages. This information is used for website performance analysis only.
            </p>
            <p>
              For clients engaged under a Master Services Agreement, we collect additional information necessary to deliver the service. This is governed by a separate Data Processing Agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-legal-basis">4. Legal Basis for Processing</h2>
            <p className="mb-4">Under UK GDPR, we process your personal data on the following legal bases:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-foreground">Your request:</strong> to provide the assessment results and respond to enquiries you submit.</li>
              <li><strong className="text-foreground">Consent:</strong> for optional marketing updates, when you actively select the separate marketing opt-in. You can withdraw this consent at any time.</li>
              <li><strong className="text-foreground">Contract:</strong> to deliver services you have requested, including the AI Accountability Mapping Review and managed service engagements.</li>
              <li><strong className="text-foreground">Legitimate interests:</strong> to respond to enquiries, improve our services, and conduct business development activities where these do not override your rights.</li>
              <li><strong className="text-foreground">Legal obligation:</strong> to comply with applicable laws and regulations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-how-we-use">5. How We Use Your Information</h2>
            <p className="mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Generate and deliver your AI Authority &amp; Value Assessment findings and report by email.</li>
              <li>Respond to enquiries submitted via our contact form.</li>
              <li>Review assessment responses to determine an appropriate commercial follow-up. This classification does not make decisions about your legal rights or access to services.</li>
              <li>Deliver BuildMoat managed services under an executed Master Services Agreement.</li>
              <li>Send service-related communications including onboarding materials, weekly digests, and quarterly governance packs where you are an active client.</li>
              <li>Send updates about BuildMoat services and regulatory developments where you have given consent.</li>
              <li>Analyse and improve the performance of our assessment tool and website.</li>
            </ul>
            <p>
              Assessment findings are generated using fixed, versioned rules from the answers you provide, not a generative AI model. They are indicative, do not constitute compliance advice or deployment approval, and do not produce legal or similarly significant effects.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-assessment-data">6. Assessment Data</h2>
            <p className="mb-4">
              When you complete the AI Authority &amp; Value Assessment, your contact details and questionnaire responses are stored so we can calculate your findings, send your report, and respond to your request. Responses include the workflow and proposed action, commercial context, and information about institutional accountability, delegated authority, controls, customer protection, evidence and readiness. Do not include customer-identifying or confidential case information in free-text fields.
            </p>
            <p className="mb-4">
              We do not sell assessment data. Email delivery providers process the information needed to send your report. An internal commercial classification may help us prioritise follow-up, but it is not included in your report and is not an overall compliance score.
            </p>
            <p>
              You may request deletion of your assessment data at any time by contacting{" "}
              <a href="mailto:hello@buildmoat.co.uk" className="text-foreground hover:underline">hello@buildmoat.co.uk</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-data-retention">7. Data Retention</h2>
            <p className="mb-4">We retain your personal information for as long as necessary for the purposes for which it was collected.</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-foreground">Website enquiry and assessment data:</strong> retained for 24 months from the date of submission unless you become a client or request earlier deletion.</li>
              <li><strong className="text-foreground">Client data under a Master Services Agreement:</strong> retained for the duration of the engagement plus seven years to comply with legal and regulatory obligations.</li>
              <li><strong className="text-foreground">Marketing and communications data:</strong> retained until you withdraw consent.</li>
              <li><strong className="text-foreground">Financial records:</strong> retained for seven years in accordance with HMRC requirements.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-data-sharing">8. Data Sharing</h2>
            <p className="mb-4">We do not sell, trade, or rent your personal information to third parties.</p>
            <p className="mb-4">
              We share your information only with the following categories of service providers, all of whom are contractually required to maintain appropriate security measures and are prohibited from using your data for their own purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong className="text-foreground">Email delivery:</strong> SendGrid, used to send assessment reports and service communications.</li>
              <li><strong className="text-foreground">CRM and pipeline tracking:</strong> Google Sheets and associated Google Workspace tools, used to manage our prospect and client pipeline.</li>
              <li><strong className="text-foreground">Workflow automation:</strong> n8n, used to route assessment submissions and trigger email delivery.</li>
              <li><strong className="text-foreground">Website hosting:</strong> Railway and associated infrastructure, used to host the BuildMoat website and assessment tool.</li>
              <li><strong className="text-foreground">Database:</strong> Neon, used to store information submitted through the BuildMoat website and assessment tool.</li>
            </ul>
            <p className="mb-4">
              We may also disclose your information where required by law, by court order, or to protect the legal rights of BuildMoat Ltd.
            </p>
            <p>
              In the event of a merger, acquisition, or sale of BuildMoat Ltd, your data may be transferred to the acquiring entity. We will notify you of any such transfer and your rights in relation to it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-international-transfers">9. International Data Transfers</h2>
            <p className="mb-4">
              Some of our service providers operate infrastructure outside the UK. Where we transfer personal data internationally, we ensure appropriate safeguards are in place in accordance with UK GDPR requirements, including Standard Contractual Clauses where applicable.
            </p>
            <p>
              All client compliance data processed under a Master Services Agreement is stored on UK-resident infrastructure. This is a contractual commitment to all BuildMoat clients.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-data-security">10. Data Security</h2>
            <p className="mb-4">
              We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction.
            </p>
            <p className="mb-4">These measures include:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Encrypted data transmission via HTTPS</li>
              <li>Access controls limiting data access to authorised BuildMoat personnel</li>
              <li>Regular review of our security practices</li>
              <li>Contractual security obligations imposed on all third-party service providers</li>
            </ul>
            <p>
              If we become aware of a personal data breach that is likely to result in a risk to your rights and freedoms, we will notify the ICO within 72 hours and will notify affected individuals without undue delay where required.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-your-rights">11. Your Rights Under UK GDPR</h2>
            <p className="mb-4">You have the following rights regarding your personal data:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong className="text-foreground">Right of access:</strong> request a copy of the personal information we hold about you.</li>
              <li><strong className="text-foreground">Right to rectification:</strong> request correction of inaccurate or incomplete information.</li>
              <li><strong className="text-foreground">Right to erasure:</strong> request deletion of your personal data, subject to legal obligations.</li>
              <li><strong className="text-foreground">Right to restrict processing:</strong> request that we limit how we use your data.</li>
              <li><strong className="text-foreground">Right to data portability:</strong> receive your data in a structured, commonly used, machine-readable format.</li>
              <li><strong className="text-foreground">Right to object:</strong> object to processing based on legitimate interests or for direct marketing purposes.</li>
              <li><strong className="text-foreground">Rights related to automated decision-making:</strong> we do not carry out automated decision-making that produces legal or similarly significant effects.</li>
            </ul>
            <p>
              To exercise any of these rights, contact us at{" "}
              <a href="mailto:hello@buildmoat.co.uk" className="text-foreground hover:underline">hello@buildmoat.co.uk</a>. We will respond within one calendar month of receiving your request. We will not charge a fee for reasonable requests.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-complaints">12. Right to Lodge a Complaint</h2>
            <p className="mb-4">
              If you believe we have not handled your personal data in accordance with UK GDPR, you have the right to lodge a complaint with the Information Commissioner's Office.
            </p>
            <address className="not-italic space-y-1 mb-4">
              <p className="font-medium text-foreground">Information Commissioner's Office</p>
              <p>Wycliffe House, Water Lane</p>
              <p>Wilmslow, Cheshire, SK9 5AF</p>
              <p>
                Website:{" "}
                <a href="https://ico.org.uk" className="text-foreground hover:underline" target="_blank" rel="noopener noreferrer">
                  ico.org.uk
                </a>
              </p>
              <p>Helpline: 0303 123 1113</p>
            </address>
            <p>
              We would ask that you contact us first at{" "}
              <a href="mailto:hello@buildmoat.co.uk" className="text-foreground hover:underline">hello@buildmoat.co.uk</a>{" "}
              so we have the opportunity to address your concern directly before you escalate to the ICO.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-cookies">13. Cookies</h2>
            <p className="mb-4">
              We use essential cookies necessary for the website to function, including session management and security. We use Google Analytics cookies only if you accept analytics cookies through our cookie banner.
            </p>
            <p className="mb-4">
              You can reject analytics cookies or change your choice at any time using Cookie settings in the footer. We do not use advertising cookies.
            </p>
            <p>We store your cookie choice in a first-party cookie for up to 12 months.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-policy-changes">14. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our services, legal requirements, or data handling practices. We will post the updated policy on this page with a revised effective date. For material changes, we will notify active clients by email.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3" data-testid="heading-contact">15. Contact</h2>
            <p className="mb-3">For any questions about this Privacy Policy or how BuildMoat Ltd handles your personal information:</p>
            <p>
              <a href="mailto:hello@buildmoat.co.uk" className="text-foreground hover:underline">
                hello@buildmoat.co.uk
              </a>
            </p>
            <p>
              <a href="https://buildmoat.co.uk" className="text-foreground hover:underline" target="_blank" rel="noopener noreferrer">
                buildmoat.co.uk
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
