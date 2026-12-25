import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Mail, AlertCircle, LifeBuoy, Bug, MessageSquare, ShieldCheck, Smartphone } from 'lucide-react';
import { Link } from '../components/Link';
import { COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { submitFormInquiry } from '../lib/submitInquiry';
import type { DeliveredVia } from '../lib/submitInquiry';

const SUPPORT_TOPICS = [
  {
    icon: LifeBuoy,
    title: 'General Support Inquiries',
    description: 'Questions about using MNPixels LLP software products or web services.',
  },
  {
    icon: Smartphone,
    title: 'Application-Related Issues',
    description: 'Assistance with installation, account access, or device compatibility.',
  },
  {
    icon: Bug,
    title: 'Bug Reports',
    description: 'Report unexpected behavior, crashes, or display issues you encounter.',
  },
  {
    icon: MessageSquare,
    title: 'Feedback and Feature Requests',
    description: 'Suggestions for improvements or new capabilities across our products.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy-Related Inquiries',
    description: 'Requests regarding personal information, consent, or data disclosures.',
  },
] as const;

const PLATFORMS = [
  'iOS (iPhone / iPad)',
  'Android',
  'Web Application',
  'Cross-Platform / Multiple',
  'Other',
] as const;

const CATEGORIES = [
  'General Support Inquiry',
  'Application-Related Issue',
  'Bug Report',
  'Feedback and Feature Request',
  'Privacy-Related Inquiry',
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface SupportErrors {
  productName?: string;
  platform?: string;
  email?: string;
  category?: string;
  message?: string;
  consent?: string;
}

export function SupportPage() {
  useDocumentMeta({
    title: 'Software Support | MNPixels LLP',
    description:
      'Get product support, report bugs, submit feedback, or send privacy inquiries for MNPixels LLP mobile applications and software products.',
    canonicalPath: '/support',
  });

  const formStartedAtRef = useRef<number>(Date.now());
  const [productName, setProductName] = useState('');
  const [platform, setPlatform] = useState<string>(PLATFORMS[0]);
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');

  const [errors, setErrors] = useState<SupportErrors>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    deliveredVia: DeliveredVia;
    mailtoHref: string;
  } | null>(null);

  function validate(): SupportErrors {
    const next: SupportErrors = {};
    if (productName.trim().length < 2) {
      next.productName = 'Please enter the product or application name.';
    }
    if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (message.trim().length < 15) {
      next.message = 'Please describe your issue or request (at least 15 characters).';
    }
    if (!consent) next.consent = 'Please confirm you have read our Privacy Policy.';
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError('');
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const supportRecipient = COMPANY.supportEmail || COMPANY.businessEmail;
      const trimmedProduct = productName.trim();
      const trimmedEmail = email.trim();
      const trimmedMessage = message.trim();

      const result = await submitFormInquiry({
        apiEndpoint: '/api/support',
        prefix: 'SUP',
        recipientEmail: supportRecipient,
        apiPayload: {
          productName: trimmedProduct,
          platform,
          email: trimmedEmail,
          category,
          message: trimmedMessage,
          consent,
          website,
          formStartedAt: formStartedAtRef.current,
        },
        fallbackSubject: `${category} — ${trimmedProduct}`,
        fallbackReplyTo: trimmedEmail,
        fallbackFields: {
          Submitted: new Date().toISOString(),
          Product: trimmedProduct,
          Platform: platform,
          Category: category,
          Email: trimmedEmail,
          Message: trimmedMessage,
        },
      });

      if (!result.ok) {
        if (result.fieldErrors) setErrors(result.fieldErrors as SupportErrors);
        setServerError(result.error);
        return;
      }

      const submittedBody = [
        `Reference: ${result.referenceId}`,
        `Product: ${trimmedProduct}`,
        `Platform: ${platform}`,
        `Category: ${category}`,
        `Email: ${trimmedEmail}`,
        '',
        trimmedMessage,
      ].join('\n');

      const mailtoHref = `mailto:${supportRecipient}?subject=${encodeURIComponent(
        `[${result.referenceId}] ${category} — ${trimmedProduct}`
      )}&body=${encodeURIComponent(submittedBody)}`;

      setConfirmation({
        referenceId: result.referenceId,
        deliveredVia: result.deliveredVia,
        mailtoHref,
      });
      setProductName('');
      setEmail('');
      setMessage('');
      setConsent(false);
      setWebsite('');
      setErrors({});
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="max-w-[760px] space-y-5">
            <p className="text-[13px] font-medium text-[#1D4ED8]">Software Support</p>
            <h1 className="font-display font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,3.8vw,3.15rem)]">
              We&apos;re Here to Help.
            </h1>
            <p className="text-[17px] leading-[1.68] text-[#475569] max-w-[62ch]">
              MNPixels LLP develops and maintains mobile applications, software products,
              and digital services. For application-related questions, technical issues,
              feedback, or product support, users can contact our support team.
            </p>
            {COMPANY.supportEmail && (
              <p className="inline-flex items-center gap-2 text-[15px] text-[#0F172A] pt-1">
                <Mail className="w-4 h-4 text-[#1D4ED8]" />
                <span>Support Email:</span>
                <a
                  href={`mailto:${COMPANY.supportEmail}`}
                  className="font-semibold text-[#1D4ED8] hover:underline"
                >
                  {COMPANY.supportEmail}
                </a>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Categories List */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display font-bold text-[22px] text-[#0F172A]">
                How We Can Assist
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-[#475569]">
                Choose the category that best matches your inquiry in the support form so
                our team can review it accurately.
              </p>
            </div>

            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {SUPPORT_TOPICS.map((topic) => {
                const Icon = topic.icon;
                return (
                  <div key={topic.title} className="py-4 flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <div className="space-y-0.5">
                      <h3 className="font-display font-semibold text-[15px] text-[#0F172A]">
                        {topic.title}
                      </h3>
                      <p className="text-[13.5px] leading-relaxed text-[#475569]">
                        {topic.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#64748B]">
              For details on how we handle support submissions and personal information,
              please review our{' '}
              <Link to="/privacy-policy" className="text-[#1D4ED8] hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </aside>

          {/* Support Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 sm:p-10">
              {confirmation ? (
                <div className="py-8 space-y-5 text-center max-w-[480px] mx-auto">
                  <span className="w-12 h-12 rounded-full bg-[#EFF6FF] text-[#1D4ED8] inline-flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </span>
                  <div className="space-y-2">
                    <h2 className="font-display font-bold text-[24px] text-[#0F172A]">
                      Support Request Submitted
                    </h2>
                    <p className="text-[15px] leading-relaxed text-[#475569]">
                      Your support request has been logged with reference{' '}
                      <span className="font-mono font-medium text-[#0F172A]">
                        {confirmation.referenceId}
                      </span>
                      . Please keep this reference for future follow-up.
                    </p>
                    <p className="text-[13.5px] text-[#64748B]">
                      {confirmation.deliveredVia === 'email'
                        ? `Your request has been sent to ${COMPANY.supportEmail || COMPANY.businessEmail}.`
                        : confirmation.deliveredVia === 'pending_activation'
                          ? `Your request is queued for delivery to ${COMPANY.supportEmail || COMPANY.businessEmail}. A one-time confirmation link has been sent to that inbox to activate automatic forwarding.`
                          : `Your request has been saved safely. You can also send a direct copy from your email app to ${COMPANY.supportEmail || COMPANY.businessEmail} below.`}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {confirmation.deliveredVia === 'recorded' && (
                      <a
                        href={confirmation.mailtoHref}
                        className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
                      >
                        Email {COMPANY.supportEmail || COMPANY.businessEmail}
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        formStartedAtRef.current = Date.now();
                        setConfirmation(null);
                      }}
                      className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] rounded-lg transition-colors"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="font-display font-bold text-[22px] text-[#0F172A]">
                      Submit a Support Request
                    </h2>
                    <p className="text-[14px] text-[#64748B]">
                      Provide as much relevant detail as possible to help us reproduce or
                      understand your request.
                    </p>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-[14px] text-[#991B1B]"
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <div className="space-y-1">
                        <p>{serverError}</p>
                        <a
                          href={`mailto:${COMPANY.supportEmail || COMPANY.businessEmail}`}
                          className="inline-block font-semibold underline hover:text-[#7F1D1D]"
                        >
                          Open email to {COMPANY.supportEmail || COMPANY.businessEmail}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="support-website">Website</label>
                    <input
                      id="support-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="support-product"
                        className="block text-[13.5px] font-medium text-[#0F172A]"
                      >
                        Product Name <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="support-product"
                        name="productName"
                        type="text"
                        required
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        aria-invalid={Boolean(errors.productName)}
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                          errors.productName
                            ? 'border-[#DC2626]'
                            : 'border-[#CBD5E1] focus:border-[#1D4ED8]'
                        }`}
                        placeholder="Application or website name"
                      />
                      {errors.productName && (
                        <p className="text-[12.5px] text-[#B91C1C]">{errors.productName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="support-platform"
                        className="block text-[13.5px] font-medium text-[#0F172A]"
                      >
                        Platform <span className="text-[#DC2626]">*</span>
                      </label>
                      <select
                        id="support-platform"
                        name="platform"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[15px] rounded-lg border border-[#CBD5E1] focus:border-[#1D4ED8] bg-white text-[#0F172A] transition-colors"
                      >
                        {PLATFORMS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="support-email"
                        className="block text-[13.5px] font-medium text-[#0F172A]"
                      >
                        Email Address <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="support-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                          errors.email
                            ? 'border-[#DC2626]'
                            : 'border-[#CBD5E1] focus:border-[#1D4ED8]'
                        }`}
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="text-[12.5px] text-[#B91C1C]">{errors.email}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="support-category"
                        className="block text-[13.5px] font-medium text-[#0F172A]"
                      >
                        Issue Category <span className="text-[#DC2626]">*</span>
                      </label>
                      <select
                        id="support-category"
                        name="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[15px] rounded-lg border border-[#CBD5E1] focus:border-[#1D4ED8] bg-white text-[#0F172A] transition-colors"
                      >
                        {CATEGORIES.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="support-message"
                      className="block text-[13.5px] font-medium text-[#0F172A]"
                    >
                      Message <span className="text-[#DC2626]">*</span>
                    </label>
                    <textarea
                      id="support-message"
                      name="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-3.5 py-2.5 text-[15px] rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] transition-colors resize-y ${
                        errors.message
                          ? 'border-[#DC2626]'
                          : 'border-[#CBD5E1] focus:border-[#1D4ED8]'
                      }`}
                      placeholder="Describe the issue, steps to reproduce, device version, or your feedback."
                    />
                    {errors.message && (
                      <p className="text-[12.5px] text-[#B91C1C]">{errors.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8] focus:ring-[#1D4ED8]"
                      />
                      <span className="text-[13.5px] leading-relaxed text-[#475569]">
                        I agree that MNPixels LLP may use the details above to review and
                        respond to this support request under its{' '}
                        <Link
                          to="/privacy-policy"
                          className="text-[#1D4ED8] font-medium hover:underline"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="text-[12.5px] text-[#B91C1C] pl-7">{errors.consent}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center px-7 py-3 text-[15px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
                    >
                      {submitting ? 'Submitting Request...' : 'Submit Support Request'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
