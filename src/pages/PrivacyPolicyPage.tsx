import { Link } from '../components/Link';
import { COMPANY, POLICY_LAST_UPDATED } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const SECTIONS = [
  { id: 'information-we-collect', label: '1. Information We Collect' },
  { id: 'how-we-use', label: '2. How We Use Information' },
  { id: 'legal-basis', label: '3. Legal Basis for Processing' },
  { id: 'cookies', label: '4. Cookies and Similar Technologies' },
  { id: 'third-party', label: '5. Analytics and Third-Party Services' },
  { id: 'sharing', label: '6. Sharing of Information' },
  { id: 'security', label: '7. Data Security' },
  { id: 'retention', label: '8. Data Retention' },
  { id: 'international', label: '9. International Data Transfers' },
  { id: 'children', label: "10. Children's Privacy" },
  { id: 'rights', label: '11. Privacy Rights' },
  { id: 'grievances', label: '12. Privacy Requests and Grievances' },
  { id: 'applicable-laws', label: '13. Applicable Privacy Laws' },
  { id: 'changes', label: '14. Changes to This Policy' },
  { id: 'contact', label: '15. Contact Us' },
] as const;

export function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy | MNPixels LLP',
    description:
      'Read the official Privacy Policy of MNPixels LLP explaining how personal information is collected, used, protected, and handled on mnpixels.com.',
    canonicalPath: '/privacy-policy',
  });

  const privacyEmail = COMPANY.privacyEmail || COMPANY.businessEmail;

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="max-w-[760px] space-y-4">
            <p className="text-[13px] font-medium text-[#1D4ED8]">Legal</p>
            <h1 className="font-display font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,3.6vw,3rem)]">
              Privacy Policy
            </h1>
            <p className="text-[14.5px] text-[#64748B]">
              Last Updated: {POLICY_LAST_UPDATED} &middot; Effective for{' '}
              <a href={COMPANY.domain} className="text-[#1D4ED8] hover:underline">
                https://mnpixels.com
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Anchor Navigation */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24">
            <details className="lg:hidden rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-4 mb-2">
              <summary className="font-display font-semibold text-[14px] text-[#0F172A] cursor-pointer">
                Jump to a section
              </summary>
              <nav aria-label="Privacy policy sections" className="mt-3 flex flex-col gap-2">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="text-[13.5px] text-[#475569] hover:text-[#1D4ED8]"
                  >
                    {s.label}
                  </a>
                ))}
              </nav>
            </details>

            <nav
              aria-label="Privacy policy table of contents"
              className="hidden lg:block space-y-2.5 border-r border-[#E2E8F0] pr-6"
            >
              <p className="font-display font-semibold text-[13px] text-[#0F172A] pb-1">
                Contents
              </p>
              <ul className="space-y-2 text-[13px] leading-snug text-[#475569]">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="hover:text-[#1D4ED8] transition-colors block"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Policy Prose */}
          <article className="lg:col-span-9 max-w-[74ch] space-y-10 text-[15.5px] leading-[1.75] text-[#334155]">
            <div className="space-y-4">
              <p>
                MNPixels LLP (&ldquo;MNPixels&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;,
                or &ldquo;us&rdquo;) is an India-based technology and software development
                company engaged in mobile application development, software engineering,
                web applications, digital products, and IT services.
              </p>
              <p>
                This Privacy Policy explains how we collect, use, disclose, store, and
                protect personal information when you visit our website at{' '}
                <a href={COMPANY.domain} className="text-[#1D4ED8] hover:underline">
                  https://mnpixels.com
                </a>
                , contact us, use our services, or interact with our digital products.
              </p>
              <p>
                We are committed to handling personal information responsibly and
                transparently in accordance with applicable privacy and data protection
                laws.
              </p>
            </div>

            <section id="information-we-collect" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                1. Information We Collect
              </h2>
              <p>
                Depending on how you interact with our website and services, we may
                collect the following categories of information:
              </p>
              <h3 className="font-display font-semibold text-[16.5px] text-[#0F172A]">
                Information You Provide
              </h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Name</li>
                <li>Email address</li>
                <li>Telephone number, if provided</li>
                <li>Company or organization name, if provided</li>
                <li>Product name, platform, and issue category on support submissions</li>
                <li>Project requirements, business inquiries, and messages submitted through our forms</li>
                <li>Information provided when communicating directly with our team</li>
              </ul>
              <h3 className="font-display font-semibold text-[16.5px] text-[#0F172A]">
                Technical and Operational Information
              </h3>
              <p>
                When you access this website, standard web server and hosting operations
                may process limited technical metadata such as IP address (used for
                security and rate limiting on form endpoints), browser type, request
                timestamps, and requested page paths.
              </p>
              <h3 className="font-display font-semibold text-[16.5px] text-[#0F172A]">
                Application Information
              </h3>
              <p>
                Individual mobile applications and software products developed by MNPixels
                LLP may handle additional information depending on their specific features,
                functionality, and integrations. The information collected by each product
                will be described in its applicable privacy disclosures published alongside
                that product.
              </p>
              <p>
                We aim to collect only information reasonably necessary for the relevant
                purpose.
              </p>
            </section>

            <section id="how-we-use" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                2. How We Use Information
              </h2>
              <p>We may use personal information to:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Respond to business and customer inquiries</li>
                <li>Provide software development and IT services</li>
                <li>Discuss and manage projects</li>
                <li>Provide customer and technical support</li>
                <li>Develop, operate, and maintain digital products</li>
                <li>Maintain website reliability and usability</li>
                <li>Monitor and troubleshoot technical issues</li>
                <li>Maintain security and prevent automated spam or misuse</li>
                <li>Communicate relevant service or support updates</li>
                <li>Comply with applicable legal obligations</li>
              </ul>
              <p>
                We will not use personal information for purposes incompatible with the
                purpose for which it was collected without an appropriate legal basis or
                consent where required.
              </p>
            </section>

            <section id="legal-basis" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                3. Legal Basis for Processing
              </h2>
              <p>
                Where required by applicable law, we process personal information based on
                an appropriate legal basis, which may include:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Consent (such as submitting a contact or support form)</li>
                <li>Performance of a contract or steps requested before entering into a contract</li>
                <li>Compliance with applicable legal obligations</li>
                <li>Legitimate interests, where recognized by applicable law and subject to required safeguards</li>
              </ul>
              <p>
                Where processing relies on consent, individuals may withdraw consent in
                accordance with applicable law.
              </p>
            </section>

            <section id="cookies" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                4. Cookies and Similar Technologies
              </h2>
              <p>
                This corporate website does not deploy advertising cookies, cross-site
                tracking pixels, or third-party behavioral marketing tools.
              </p>
              <p>
                Where essential technical mechanisms are required by hosting infrastructure
                to maintain security, availability, or performance, they are limited to
                strictly necessary operation. If non-essential cookies or analytics tools
                are introduced in the future, this policy will be updated and appropriate
                consent or preference controls will be implemented where required by
                applicable law.
              </p>
              <p>Users may also manage cookies through their browser settings.</p>
            </section>

            <section id="third-party" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                5. Analytics and Third-Party Services
              </h2>
              <p>
                To operate this website reliably, we rely on the following categories of
                infrastructure and service providers:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-[#0F172A]">Hosting &amp; Cloud Infrastructure:</strong>{' '}
                  Serves the website securely over HTTPS and processes standard network
                  requests.
                </li>
                <li>
                  <strong className="text-[#0F172A]">Web Typography:</strong>{' '}
                  Google Fonts is loaded to render website typography; standard browser
                  requests for font stylesheets may transmit technical metadata such as IP
                  address and user-agent string to Google&apos;s servers.
                </li>
                <li>
                  <strong className="text-[#0F172A]">Form &amp; Email Delivery:</strong>{' '}
                  Contact and support form submissions may be relayed to MNPixels LLP via
                  FormSubmit (formsubmit.co), or via our configured SMTP or Resend email
                  delivery provider, solely to deliver your message to our team.
                </li>
              </ul>
              <p>
                These providers process information only as necessary to provide their
                respective technical services and under their applicable terms and privacy
                policies.
              </p>
            </section>

            <section id="sharing" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                6. Sharing of Information
              </h2>
              <p>MNPixels LLP does not sell personal information to third parties.</p>
              <p>We may disclose information:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>To authorized service providers supporting our operations</li>
                <li>To technical partners where necessary to provide requested services</li>
                <li>To professional advisers where appropriate</li>
                <li>To law enforcement or regulatory authorities when legally required</li>
                <li>In connection with a business transaction, subject to applicable privacy safeguards</li>
              </ul>
              <p>
                We take reasonable steps to ensure that information shared with service
                providers is appropriately protected.
              </p>
            </section>

            <section id="security" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                7. Data Security
              </h2>
              <p>
                We implement reasonable technical and organizational measures designed to
                protect personal information against unauthorized access, loss, misuse,
                alteration, or disclosure.
              </p>
              <p>
                On this website, these measures include server-side input validation,
                HTML escaping of outbound form messages, rate limiting on form endpoints,
                anti-spam checks, and standard HTTP security headers. However, no method
                of transmission or storage over the internet can be guaranteed to be
                completely secure.
              </p>
            </section>

            <section id="retention" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                8. Data Retention
              </h2>
              <p>
                We retain personal information only for as long as reasonably necessary for
                the purposes for which it was collected, including customer communication,
                service delivery, business operations, dispute resolution, and legal
                compliance.
              </p>
              <p>
                When information is no longer required, we will take reasonable steps to
                delete it, anonymize it, or otherwise handle it in accordance with
                applicable law.
              </p>
            </section>

            <section id="international" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                9. International Data Transfers
              </h2>
              <p>
                Our website, applications, or service providers may use infrastructure
                located in different countries. Where personal information is transferred or
                processed internationally, we will take steps required by applicable law
                to ensure appropriate protection and safeguards.
              </p>
            </section>

            <section id="children" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                10. Children&apos;s Privacy
              </h2>
              <p>
                Our general corporate website is not specifically designed to collect
                personal information from children. We do not knowingly collect
                children&apos;s personal information through this website without an
                appropriate legal basis and required authorization.
              </p>
              <p>
                Applications designed for children or families may have additional privacy
                protections, age-appropriate disclosures, and parental consent mechanisms
                where required.
              </p>
            </section>

            <section id="rights" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                11. Privacy Rights
              </h2>
              <p>Depending on applicable law, individuals may have rights to:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Request access to their personal information</li>
                <li>Request correction or updating of inaccurate information</li>
                <li>Request deletion of personal information</li>
                <li>Withdraw consent where processing is based on consent</li>
                <li>Request information about the processing of their personal data</li>
                <li>Exercise other rights available under applicable privacy legislation</li>
              </ul>
              <p>
                Requests will be reviewed and handled in accordance with applicable law.
              </p>
            </section>

            <section id="grievances" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                12. Privacy Requests and Grievances
              </h2>
              <p>For privacy-related questions, requests, or complaints, contact:</p>
              <div className="rounded-xl bg-[#F7F8FA] border border-[#E2E8F0] p-6 space-y-1.5 text-[14.5px]">
                <p className="font-display font-semibold text-[#0F172A]">
                  {COMPANY.legalName}
                </p>
                {privacyEmail ? (
                  <p>
                    Email:{' '}
                    <a
                      href={`mailto:${privacyEmail}`}
                      className="text-[#1D4ED8] hover:underline"
                    >
                      {privacyEmail}
                    </a>
                  </p>
                ) : (
                  <p>
                    Online:{' '}
                    <Link to="/support" className="text-[#1D4ED8] hover:underline">
                      Submit a Privacy-Related Inquiry via our Support Form
                    </Link>
                  </p>
                )}
                <p>
                  Registered Office: {COMPANY.registeredOffice || COMPANY.country}
                </p>
              </div>
              <p>
                Please include sufficient information for us to understand and respond to
                your request. We will handle privacy requests within the timeframes
                required by applicable law.
              </p>
            </section>

            <section id="applicable-laws" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                13. Applicable Privacy Laws
              </h2>
              <p>
                We aim to handle personal information in accordance with applicable Indian
                privacy and data protection laws, including the Digital Personal Data
                Protection Act, 2023 and applicable rules, to the extent they apply and
                are in force.
              </p>
              <p>
                Where relevant, additional privacy laws may apply to individuals or
                services in other jurisdictions.
              </p>
            </section>

            <section id="changes" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                14. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy periodically to reflect changes in our
                website, services, technologies, or legal requirements. The updated policy
                will be published on this page with a revised effective date.
              </p>
            </section>

            <section id="contact" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                15. Contact Us
              </h2>
              <p>
                For questions about this Privacy Policy or our privacy practices, contact:
              </p>
              <div className="rounded-xl bg-[#F7F8FA] border border-[#E2E8F0] p-6 space-y-1.5 text-[14.5px]">
                <p className="font-display font-semibold text-[#0F172A]">
                  {COMPANY.legalName}
                </p>
                <p>
                  Website:{' '}
                  <a href={COMPANY.domain} className="text-[#1D4ED8] hover:underline">
                    https://mnpixels.com
                  </a>
                </p>
                {privacyEmail ? (
                  <p>
                    Email:{' '}
                    <a
                      href={`mailto:${privacyEmail}`}
                      className="text-[#1D4ED8] hover:underline"
                    >
                      {privacyEmail}
                    </a>
                  </p>
                ) : (
                  <p>
                    Contact Form:{' '}
                    <Link to="/contact" className="text-[#1D4ED8] hover:underline">
                      https://mnpixels.com/contact
                    </Link>
                  </p>
                )}
                <p>
                  Registered Office: {COMPANY.registeredOffice || COMPANY.country}
                </p>
              </div>
            </section>
          </article>
        </div>
      </section>
    </div>
  );
}
