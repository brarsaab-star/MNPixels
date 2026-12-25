import { useState, useEffect, useRef } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Globe, Building2, AlertCircle } from 'lucide-react';
import { Link } from '../components/Link';
import { COMPANY } from '../data/company';
import { useRouter } from '../hooks/useRouter';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { submitFormInquiry } from '../lib/submitInquiry';
import type { DeliveredVia } from '../lib/submitInquiry';

interface ContactErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
  consent?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactPage() {
  const { route } = useRouter();
  useDocumentMeta({
    title: 'Contact Us | MNPixels LLP',
    description:
      'Contact MNPixels LLP to discuss mobile application development, custom software engineering, digital product ideas, or IT services.',
    canonicalPath: '/contact',
  });

  const formStartedAtRef = useRef<number>(Date.now());
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot

  const [errors, setErrors] = useState<ContactErrors>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    deliveredVia: DeliveredVia;
    mailtoHref: string;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(route.search);
    const presetSubject = params.get('subject');
    if (presetSubject) {
      setSubject(presetSubject.slice(0, 140));
    }
  }, [route.search]);

  function clearFieldError(field: keyof ContactErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function validate(): ContactErrors {
    const next: ContactErrors = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (subject.trim().length < 3) next.subject = 'Please enter a subject.';
    if (message.trim().length < 15) {
      next.message = 'Please provide at least 15 characters describing your inquiry.';
    }
    if (!consent) next.consent = 'Please confirm you have read our Privacy Policy.';
    return next;
  }

  function focusFirstInvalid(validationErrors: ContactErrors) {
    const fieldIdMap: Record<keyof ContactErrors, string> = {
      fullName: 'contact-name',
      email: 'contact-email',
      subject: 'contact-subject',
      message: 'contact-message',
      consent: 'contact-consent',
    };
    const firstKey = (['fullName', 'email', 'subject', 'message', 'consent'] as const).find(
      (k) => Boolean(validationErrors[k])
    );
    if (firstKey) {
      document.getElementById(fieldIdMap[firstKey])?.focus();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError('');
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      focusFirstInvalid(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const trimmedName = fullName.trim();
      const trimmedEmail = email.trim();
      const trimmedCompany = company.trim();
      const trimmedSubject = subject.trim();
      const trimmedMessage = message.trim();

      const result = await submitFormInquiry({
        apiEndpoint: '/api/contact',
        prefix: 'INQ',
        recipientEmail: COMPANY.businessEmail,
        apiPayload: {
          fullName: trimmedName,
          email: trimmedEmail,
          company: trimmedCompany,
          subject: trimmedSubject,
          message: trimmedMessage,
          consent,
          website,
          formStartedAt: formStartedAtRef.current,
        },
        fallbackSubject: trimmedSubject,
        fallbackReplyTo: trimmedEmail,
        fallbackFields: {
          Submitted: new Date().toISOString(),
          'Full Name': trimmedName,
          Email: trimmedEmail,
          ...(trimmedCompany ? { Company: trimmedCompany } : {}),
          Subject: trimmedSubject,
          Message: trimmedMessage,
        },
      });

      if (!result.ok) {
        if (result.fieldErrors) setErrors(result.fieldErrors as ContactErrors);
        setServerError(result.error);
        return;
      }

      const submittedBody = [
        `Reference: ${result.referenceId}`,
        `Name: ${trimmedName}`,
        `Email: ${trimmedEmail}`,
        trimmedCompany ? `Company: ${trimmedCompany}` : null,
        '',
        trimmedMessage,
      ]
        .filter((line): line is string => line !== null)
        .join('\n');

      const mailtoHref = `mailto:${COMPANY.businessEmail}?subject=${encodeURIComponent(
        `[${result.referenceId}] ${trimmedSubject}`
      )}&body=${encodeURIComponent(submittedBody)}`;

      setConfirmation({
        referenceId: result.referenceId,
        deliveredVia: result.deliveredVia,
        mailtoHref,
      });
      setFullName('');
      setEmail('');
      setCompany('');
      setSubject('');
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
            <p className="text-[13px] font-medium text-[#1D4ED8]">Contact</p>
            <h1 className="font-display font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,3.8vw,3.15rem)]">
              Let&apos;s Talk About Your Next Digital Project.
            </h1>
            <p className="text-[17px] leading-[1.68] text-[#475569] max-w-[62ch]">
              Have a software idea, a business challenge, or a digital product you want to
              develop? Contact MNPixels LLP to discuss your requirements and explore how
              technology can help.
            </p>
          </div>
        </div>
      </section>

      {/* Content Split */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Company Details */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display font-bold text-[22px] text-[#0F172A]">
                Company Details
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-[#475569]">
                For business inquiries, software engineering engagements, or general
                corporate communications.
              </p>
            </div>

            <dl className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0] text-[14.5px]">
              <div className="py-4 flex items-start gap-3.5">
                <Building2 className="w-4.5 h-4.5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[12px] text-[#64748B]">Legal Company Name</dt>
                  <dd className="font-medium text-[#0F172A] mt-0.5">
                    {COMPANY.legalName}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Globe className="w-4.5 h-4.5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[12px] text-[#64748B]">Official Website</dt>
                  <dd className="mt-0.5">
                    <a
                      href={COMPANY.domain}
                      className="font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors"
                    >
                      https://mnpixels.com
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <MapPin className="w-4.5 h-4.5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[12px] text-[#64748B]">Registered Office</dt>
                  <dd className="text-[#0F172A] mt-0.5 leading-relaxed">
                    {COMPANY.registeredOffice || `${COMPANY.country} (Submitted inquiries are routed directly to MNPixels LLP.)`}
                  </dd>
                </div>
              </div>

              {COMPANY.businessEmail && (
                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="w-4.5 h-4.5 text-[#1D4ED8] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-[12px] text-[#64748B]">Business Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${COMPANY.businessEmail}`}
                        className="font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors break-all"
                      >
                        {COMPANY.businessEmail}
                      </a>
                    </dd>
                  </div>
                </div>
              )}

              {COMPANY.phone && (
                <div className="py-4 flex items-start gap-3.5">
                  <Phone className="w-4.5 h-4.5 text-[#1D4ED8] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-[12px] text-[#64748B]">Phone</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${COMPANY.phone.replace(/[^\d+]/g, '')}`}
                        className="font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors tabular-nums"
                      >
                        {COMPANY.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              )}
            </dl>

            <div className="rounded-xl bg-[#F7F8FA] border border-[#E2E8F0] p-5 space-y-2">
              <p className="font-display font-semibold text-[14.5px] text-[#0F172A]">
                Need product or technical support?
              </p>
              <p className="text-[13.5px] leading-relaxed text-[#475569]">
                For existing mobile application questions, bug reports, or privacy
                requests, please use our dedicated{' '}
                <Link to="/support" className="text-[#1D4ED8] font-medium hover:underline">
                  Software Support
                </Link>{' '}
                page.
              </p>
            </div>
          </aside>

          {/* Working Contact Form */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 sm:p-10">
              {confirmation ? (
                <div className="py-8 space-y-5 text-center max-w-[500px] mx-auto">
                  <span className="w-12 h-12 rounded-full bg-[#EFF6FF] text-[#1D4ED8] inline-flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </span>
                  <div className="space-y-2">
                    <h2 className="font-display font-bold text-[24px] text-[#0F172A]">
                      Inquiry Received
                    </h2>
                    <p className="text-[15px] leading-relaxed text-[#475569]">
                      Thank you for contacting MNPixels LLP. Your message has been
                      validated and logged with reference{' '}
                      <span className="font-mono font-medium text-[#0F172A]">
                        {confirmation.referenceId}
                      </span>
                      .
                    </p>
                    <p className="text-[14px] text-[#64748B]">
                      {confirmation.deliveredVia === 'email'
                        ? `Your message has been sent to ${COMPANY.businessEmail}.`
                        : confirmation.deliveredVia === 'pending_activation'
                          ? `Your inquiry is queued for delivery to ${COMPANY.businessEmail}. A one-time confirmation link has been sent to that inbox to activate automatic forwarding.`
                          : `Your inquiry has been saved safely. You can also send a direct copy from your email app to ${COMPANY.businessEmail} below.`}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {confirmation.deliveredVia === 'recorded' && (
                      <a
                        href={confirmation.mailtoHref}
                        className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
                      >
                        Email {COMPANY.businessEmail}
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
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="font-display font-bold text-[22px] text-[#0F172A]">
                      Send a Message
                    </h2>
                    <p className="text-[14px] text-[#64748B]">
                      Fields marked with an asterisk (*) are required.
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
                          href={`mailto:${COMPANY.businessEmail}`}
                          className="inline-block font-semibold underline hover:text-[#7F1D1D]"
                        >
                          Open email to {COMPANY.businessEmail}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Honeypot field hidden from human visitors */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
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
                        htmlFor="contact-name"
                        className="block text-[13.5px] font-medium text-[#0F172A]"
                      >
                        Full Name <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="fullName"
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          clearFieldError('fullName');
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                          errors.fullName
                            ? 'border-[#DC2626]'
                            : 'border-[#CBD5E1] focus:border-[#1D4ED8]'
                        }`}
                        placeholder="Your full name"
                      />
                      {errors.fullName && (
                        <p className="text-[12.5px] text-[#B91C1C]">{errors.fullName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-[13.5px] font-medium text-[#0F172A]"
                      >
                        Email Address <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={160}
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearFieldError('email');
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                          errors.email
                            ? 'border-[#DC2626]'
                            : 'border-[#CBD5E1] focus:border-[#1D4ED8]'
                        }`}
                        placeholder="you@company.com"
                      />
                      {errors.email && (
                        <p className="text-[12.5px] text-[#B91C1C]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-company"
                        className="block text-[13.5px] font-medium text-[#0F172A]"
                      >
                        Company Name <span className="text-[#64748B] font-normal">(Optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        maxLength={140}
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[15px] rounded-lg border border-[#CBD5E1] focus:border-[#1D4ED8] bg-white text-[#0F172A] placeholder:text-[#94A3B8] transition-colors"
                        placeholder="Organization name"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="block text-[13.5px] font-medium text-[#0F172A]"
                      >
                        Subject <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        maxLength={160}
                        value={subject}
                        onChange={(e) => {
                          setSubject(e.target.value);
                          clearFieldError('subject');
                        }}
                        aria-invalid={Boolean(errors.subject)}
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                          errors.subject
                            ? 'border-[#DC2626]'
                            : 'border-[#CBD5E1] focus:border-[#1D4ED8]'
                        }`}
                        placeholder="Mobile app, custom software, or inquiry"
                      />
                      {errors.subject && (
                        <p className="text-[12.5px] text-[#B91C1C]">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-[13.5px] font-medium text-[#0F172A]"
                    >
                      Project Details or Message <span className="text-[#DC2626]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      maxLength={4000}
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        clearFieldError('message');
                      }}
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-3.5 py-2.5 text-[15px] rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] transition-colors resize-y ${
                        errors.message
                          ? 'border-[#DC2626]'
                          : 'border-[#CBD5E1] focus:border-[#1D4ED8]'
                      }`}
                      placeholder="Share a brief overview of your goals, platform needs, or questions."
                    />
                    {errors.message && (
                      <p className="text-[12.5px] text-[#B91C1C]">{errors.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="contact-consent"
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          clearFieldError('consent');
                        }}
                        className="mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8] focus:ring-[#1D4ED8]"
                      />
                      <span className="text-[13.5px] leading-relaxed text-[#475569]">
                        I agree that MNPixels LLP may process the information submitted
                        above to review and respond to my inquiry, in accordance with the{' '}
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
                      {submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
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
