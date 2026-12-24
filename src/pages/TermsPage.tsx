import { Link } from '../components/Link';
import { COMPANY, POLICY_LAST_UPDATED } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const SECTIONS = [
  { id: 'acceptance', label: '1. Acceptance of Terms' },
  { id: 'website-usage', label: '2. Website Usage' },
  { id: 'intellectual-property', label: '3. Intellectual Property' },
  { id: 'branding-ownership', label: '4. Logo, Branding & Content Ownership' },
  { id: 'user-responsibilities', label: '5. User Responsibilities' },
  { id: 'accuracy-availability', label: '6. Accuracy & Availability' },
  { id: 'third-party-links', label: '7. Third-Party Websites & Services' },
  { id: 'business-inquiries', label: '8. Business Inquiries & Communications' },
  { id: 'service-descriptions', label: '9. Service Descriptions' },
  { id: 'disclaimer', label: '10. Disclaimer of Warranties' },
  { id: 'limitation-liability', label: '11. Limitation of Liability' },
  { id: 'governing-law', label: '12. Governing Law & Jurisdiction' },
  { id: 'changes', label: '13. Changes to Terms' },
  { id: 'contact', label: '14. Contact Information' },
] as const;

export function TermsPage() {
  useDocumentMeta({
    title: 'Terms and Conditions | MNPixels LLP',
    description:
      'Review the Terms and Conditions governing use of the MNPixels LLP corporate website at mnpixels.com.',
    canonicalPath: '/terms-and-conditions',
  });

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="max-w-[760px] space-y-4">
            <p className="text-[13px] font-medium text-[#1D4ED8]">Legal</p>
            <h1 className="font-display font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,3.6vw,3rem)]">
              Terms and Conditions
            </h1>
            <p className="text-[14.5px] text-[#64748B]">
              Last Updated: {POLICY_LAST_UPDATED} &middot; {COMPANY.legalName} ({COMPANY.country})
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Anchor Nav */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24">
            <details className="lg:hidden rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-4 mb-2">
              <summary className="font-display font-semibold text-[14px] text-[#0F172A] cursor-pointer">
                Jump to a section
              </summary>
              <nav aria-label="Terms sections" className="mt-3 flex flex-col gap-2">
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
              aria-label="Terms table of contents"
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

          {/* Prose */}
          <article className="lg:col-span-9 max-w-[74ch] space-y-10 text-[15.5px] leading-[1.75] text-[#334155]">
            <section id="acceptance" className="scroll-mt-24 space-y-3">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                1. Acceptance of Terms
              </h2>
              <p>
                These Terms and Conditions govern your access to and use of the website
                operated by {COMPANY.legalName} at{' '}
                <a href={COMPANY.domain} className="text-[#1D4ED8] hover:underline">
                  https://mnpixels.com
                </a>
                . By accessing or using this website, you agree to comply with these Terms
                and Conditions. If you do not agree with any part of these terms, please
                discontinue use of the website.
              </p>
            </section>

            <section id="website-usage" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                2. Website Usage
              </h2>
              <p>
                You may browse this website and use its contact and support forms solely
                for lawful informational, business inquiry, and product support purposes.
                You may not use the website in any manner that interferes with its normal
                operation, attempts unauthorized access to server infrastructure, or
                introduces harmful, unlawful, or automated abusive traffic.
              </p>
            </section>

            <section id="intellectual-property" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                3. Intellectual Property
              </h2>
              <p>
                All original content published on this website—including text, layouts,
                interface designs, graphics, illustrations, software code, and structural
                elements—is owned by or licensed to {COMPANY.legalName} and is protected
                under applicable intellectual property laws in India and internationally.
              </p>
            </section>

            <section id="branding-ownership" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                4. Company Logo, Branding, and Content Ownership
              </h2>
              <p>
                The name &ldquo;{COMPANY.legalName}&rdquo;, the MNPixels logo, wordmarks,
                and associated visual identity elements are proprietary to{' '}
                {COMPANY.legalName}. Nothing on this website grants any license or right
                to reproduce, alter, redistribute, or use any logo, trademark, or website
                content without prior written permission from {COMPANY.legalName}, except
                as permitted by applicable law.
              </p>
            </section>

            <section id="user-responsibilities" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                5. User Responsibilities
              </h2>
              <p>When submitting information through this website, you agree that you will:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Provide accurate, truthful, and non-misleading contact details</li>
                <li>Not impersonate any individual, company, or organization</li>
                <li>Not submit unlawful, defamatory, malicious, or infringing material</li>
                <li>Not attempt to bypass rate limits, spam controls, or security protections</li>
              </ul>
            </section>

            <section id="accuracy-availability" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                6. Accuracy and Availability of Website Content
              </h2>
              <p>
                We strive to ensure that information presented on this website is accurate
                and current. However, website content may be updated, revised, or removed
                at any time without prior notice. We do not guarantee uninterrupted,
                error-free, or continuous availability of the website at all times.
              </p>
            </section>

            <section id="third-party-links" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                7. Third-Party Websites and Services
              </h2>
              <p>
                This website may reference or link to third-party platforms, such as
                application stores or external documentation. {COMPANY.legalName} does not
                control and is not responsible for the content, availability, terms, or
                privacy practices of third-party websites or services. Your use of any
                third-party service is governed by that provider&apos;s own terms.
              </p>
            </section>

            <section id="business-inquiries" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                8. Business Inquiries and Project Communications
              </h2>
              <p>
                Submitting a project inquiry or message through this website does not
                create a binding contract, partnership, agency relationship, or service
                obligation between you and {COMPANY.legalName}. Any formal software
                development engagement or IT service delivery is governed exclusively by a
                separate written agreement executed by authorized representatives of both
                parties.
              </p>
            </section>

            <section id="service-descriptions" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                9. Service Descriptions
              </h2>
              <p>
                Descriptions of services, capabilities, and development approaches on this
                website are provided for general informational purposes only. Actual
                scope, specifications, technical architecture, deliverables, and pricing
                are determined individually for each engagement under a mutually agreed
                statement of work or contract.
              </p>
            </section>

            <section id="disclaimer" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                10. Disclaimer of Warranties
              </h2>
              <p>
                To the extent permitted by applicable law, this website and its content
                are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
                basis without warranties of any kind, whether express or implied,
                including implied warranties of merchantability, fitness for a particular
                purpose, or non-infringement.
              </p>
            </section>

            <section id="limitation-liability" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                11. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by applicable law, {COMPANY.legalName}{' '}
                shall not be liable for any indirect, incidental, consequential, special,
                or punitive damages arising out of or relating to your use of, or
                inability to use, this website or reliance on informational content
                displayed here. Nothing in these terms excludes liability that cannot be
                excluded under applicable law.
              </p>
            </section>

            <section id="governing-law" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                12. Governing Law and Jurisdiction
              </h2>
              <p>
                These Terms and Conditions are governed by and construed in accordance
                with the applicable laws of India. Subject to applicable law, any disputes
                arising in connection with this website shall fall under the jurisdiction
                of the competent courts in India.
              </p>
            </section>

            <section id="changes" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                13. Changes to Terms
              </h2>
              <p>
                {COMPANY.legalName} may revise these Terms and Conditions from time to
                time. Revised terms will be posted on this page with an updated effective
                date. Continued use of the website after changes are published constitutes
                acceptance of the updated terms.
              </p>
            </section>

            <section id="contact" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#E2E8F0]">
              <h2 className="font-display font-bold text-[21px] text-[#0F172A]">
                14. Contact Information
              </h2>
              <p>
                If you have questions regarding these Terms and Conditions, please contact:
              </p>
              <div className="rounded-xl bg-[#F7F8FA] border border-[#E2E8F0] p-6 space-y-1.5 text-[14.5px]">
                <p className="font-display font-semibold text-[#0F172A]">
                  {COMPANY.legalName}
                </p>
                <p>Country: {COMPANY.country}</p>
                <p>
                  Website:{' '}
                  <a href={COMPANY.domain} className="text-[#1D4ED8] hover:underline">
                    https://mnpixels.com
                  </a>
                </p>
                {COMPANY.businessEmail ? (
                  <p>
                    Email:{' '}
                    <a
                      href={`mailto:${COMPANY.businessEmail}`}
                      className="text-[#1D4ED8] hover:underline"
                    >
                      {COMPANY.businessEmail}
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
                {COMPANY.registeredOffice && (
                  <p>Registered Office: {COMPANY.registeredOffice}</p>
                )}
              </div>
            </section>
          </article>
        </div>
      </section>
    </div>
  );
}
