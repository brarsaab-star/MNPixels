import { ArrowRight } from 'lucide-react';
import { Link } from '../components/Link';
import { BrandLogo } from '../components/BrandLogo';
import { COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const VALUES = [
  {
    index: '01',
    title: 'Innovation',
    description:
      'We apply modern engineering thinking and evolving technologies to build practical solutions for real problems.',
  },
  {
    index: '02',
    title: 'Quality',
    description:
      'We prioritize clean architecture, careful testing, and dependable software behavior across every release.',
  },
  {
    index: '03',
    title: 'Integrity',
    description:
      'We communicate clearly, represent our capabilities honestly, and respect the trust placed in us by users and partners.',
  },
  {
    index: '04',
    title: 'Usability',
    description:
      'We design software around how people actually interact with it—favoring clarity, accessibility, and simplicity.',
  },
  {
    index: '05',
    title: 'Reliability',
    description:
      'We build digital products and software systems structured for steady operation and straightforward maintenance.',
  },
  {
    index: '06',
    title: 'Continuous Improvement',
    description:
      'We view software as an evolving craft, refining products and processes over time as user needs change.',
  },
] as const;

export function AboutPage() {
  useDocumentMeta({
    title: 'About MNPixels LLP | Software and Mobile Application Development',
    description:
      'Learn about MNPixels LLP, an India-based technology and software development company focused on mobile apps, custom software, and digital products.',
    canonicalPath: '/about',
  });

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-[13px] font-medium text-[#1D4ED8]">About Us</p>
              <h1 className="font-display font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,3.8vw,3.15rem)]">
                A Technology Company Focused on Building Useful Digital Solutions.
              </h1>
              <p className="text-[17px] leading-[1.68] text-[#475569] max-w-[62ch]">
                MNPixels LLP is an India-based technology and software development company
                engaged in mobile application development, custom software engineering,
                web applications, digital product development, and IT services.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-8 flex flex-col items-center text-center space-y-4 w-full max-w-[300px]">
                <BrandLogo variant="showcase" />
                <div className="pt-4 border-t border-[#E2E8F0] w-full space-y-1">
                  <p className="font-display font-semibold text-[15px] text-[#0F172A]">
                    {COMPANY.legalName}
                  </p>
                  <p className="text-[13px] text-[#64748B]">
                    Information Technology &middot; {COMPANY.country}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="font-display font-bold text-[26px] sm:text-[30px] tracking-[-0.02em] text-[#0F172A]">
                Who We Are
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-[16.5px] leading-[1.72] text-[#475569] max-w-[65ch]">
              <p>
                We believe that good technology starts with understanding real-world
                problems.
              </p>
              <p>
                Our approach combines product thinking, thoughtful design, modern
                development practices, and a focus on usability and reliability.
              </p>
              <p>
                We develop our own digital products and also work on software solutions
                designed to meet the requirements of businesses, organizations, and
                individual clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 sm:py-24 bg-[#F7F8FA] border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 sm:p-10 space-y-4">
              <p className="text-[13px] font-medium text-[#1D4ED8]">Our Vision</p>
              <h2 className="font-display font-bold text-[24px] sm:text-[26px] leading-[1.25] text-[#0F172A]">
                Accessible, Useful, and Impactful Technology
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#475569]">
                To build innovative digital products and software solutions that make
                technology more accessible, useful, and impactful.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 sm:p-10 space-y-4">
              <p className="text-[13px] font-medium text-[#1D4ED8]">Our Mission</p>
              <h2 className="font-display font-bold text-[24px] sm:text-[26px] leading-[1.25] text-[#0F172A]">
                Dependable Engineering &amp; Thoughtful Design
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#475569]">
                To transform ideas into dependable digital experiences through quality
                software engineering, continuous innovation, and user-focused development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="space-y-3 max-w-[600px] mb-14">
            <p className="text-[13px] font-medium text-[#64748B]">Our Principles</p>
            <h2 className="font-display font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)]">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="pt-6 border-t border-[#E2E8F0] space-y-2.5"
              >
                <p className="font-mono text-[12px] text-[#1D4ED8] tabular-nums">
                  {value.index}
                </p>
                <h3 className="font-display font-semibold text-[19px] text-[#0F172A]">
                  {value.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#475569]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-[580px]">
            <h2 className="font-display font-bold text-[24px] sm:text-[28px] text-[#0F172A] tracking-[-0.02em]">
              Interested in working with MNPixels LLP?
            </h2>
            <p className="text-[15.5px] text-[#475569]">
              Explore our full engineering capabilities or reach out to discuss your
              software requirements.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/services"
              className="inline-flex items-center px-5 py-2.5 text-[14px] font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] rounded-lg whitespace-nowrap transition-colors"
            >
              View Services
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg whitespace-nowrap transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
