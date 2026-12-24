import { BrandLogo } from './BrandLogo';
import { Link } from './Link';
import { COMPANY } from '../data/company';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
] as const;

const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms-and-conditions' },
  { label: 'Support', to: '/support' },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#F7F8FA] border-t border-[#E2E8F0] text-[#0F172A]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-5">
            <Link
              to="/"
              aria-label="MNPixels LLP Home"
              className="inline-block focus-visible:rounded-md"
            >
              <BrandLogo variant="footer" />
            </Link>
            <div className="space-y-2 max-w-[360px]">
              <p className="font-display font-semibold text-[16px] text-[#0F172A]">
                {COMPANY.legalName}
              </p>
              <p className="text-[14px] leading-relaxed text-[#475569]">
                {COMPANY.tagline}
              </p>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-display font-semibold text-[13px] text-[#0F172A]">
              Company
            </h2>
            <ul className="space-y-2.5 text-[14px] text-[#475569]">
              {PRIMARY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-display font-semibold text-[13px] text-[#0F172A]">
              Resources
            </h2>
            <ul className="space-y-2.5 text-[14px] text-[#475569]">
              {LEGAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Company Details */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-display font-semibold text-[13px] text-[#0F172A]">
              Corporate Information
            </h2>
            <dl className="space-y-3 text-[14px] text-[#475569]">
              <div>
                <dt className="text-[12px] text-[#64748B]">Website</dt>
                <dd className="mt-0.5">
                  <a
                    href={COMPANY.domain}
                    className="text-[#0F172A] hover:text-[#1D4ED8] transition-colors"
                  >
                    mnpixels.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#64748B]">Company Email</dt>
                <dd className="mt-0.5">
                  {COMPANY.businessEmail ? (
                    <a
                      href={`mailto:${COMPANY.businessEmail}`}
                      className="text-[#0F172A] hover:text-[#1D4ED8] transition-colors break-all"
                    >
                      {COMPANY.businessEmail}
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="text-[#0F172A] hover:text-[#1D4ED8] transition-colors"
                    >
                      Reach us via Contact Form
                    </Link>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#64748B]">Registered Office</dt>
                <dd className="mt-0.5 leading-relaxed">
                  {COMPANY.registeredOffice || COMPANY.country}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#64748B]">
          <p>Copyright &copy; 2026 {COMPANY.legalName}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-[#0F172A] transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link to="/terms-and-conditions" className="hover:text-[#0F172A] transition-colors">
              Terms and Conditions
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link to="/support" className="hover:text-[#0F172A] transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
