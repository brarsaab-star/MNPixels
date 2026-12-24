import { ArrowRight } from 'lucide-react';
import { Link } from '../components/Link';
import { ServiceIllustration } from '../components/ServiceIllustration';
import { DETAILED_SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ServicesPage() {
  useDocumentMeta({
    title: 'Software Development & IT Services | MNPixels LLP',
    description:
      'Explore mobile application development, custom software engineering, web platforms, AI automation, UI/UX design, QA, and IT consulting services at MNPixels LLP.',
    canonicalPath: '/services',
  });

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="max-w-[760px] space-y-5">
            <p className="text-[13px] font-medium text-[#1D4ED8]">Services</p>
            <h1 className="font-display font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,3.8vw,3.15rem)]">
              Software Engineering and Digital Product Services.
            </h1>
            <p className="text-[17px] leading-[1.68] text-[#475569] max-w-[62ch]">
              From mobile applications and custom software to product planning and ongoing
              maintenance, MNPixels LLP delivers practical technology services built
              around real business and user needs.
            </p>
          </div>

          {/* Quick Jump Navigation */}
          <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-wrap gap-x-6 gap-y-2.5 text-[13.5px] text-[#475569]">
            {DETAILED_SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <span className="font-mono text-[11.5px] text-[#94A3B8] mr-1.5 tabular-nums">
                  {service.index}
                </span>
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 divide-y divide-[#E2E8F0]">
          {DETAILED_SERVICES.map((service, idx) => {
            const reverse = idx % 2 === 1;
            const inquiryUrl = `/contact?subject=${encodeURIComponent(
              `Inquiry: ${service.title}`
            )}`;

            return (
              <article
                key={service.id}
                id={service.id}
                className="py-14 sm:py-16 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <ServiceIllustration illustrationKey={service.illustrationKey} />
                </div>

                <div
                  className={`lg:col-span-7 space-y-5 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="font-mono text-[12.5px] font-medium text-[#1D4ED8] tabular-nums">
                    Service {service.index}
                  </p>
                  <h2 className="font-display font-bold text-[24px] sm:text-[28px] leading-[1.2] tracking-[-0.02em] text-[#0F172A]">
                    {service.title}
                  </h2>
                  <p className="text-[16px] leading-[1.7] text-[#475569] max-w-[62ch]">
                    {service.summary}
                  </p>
                  <div className="pt-4 border-t border-[#E2E8F0]/80 space-y-1.5 max-w-[62ch]">
                    <p className="text-[13px] font-semibold text-[#0F172A]">
                      What It Solves
                    </p>
                    <p className="text-[15px] leading-[1.68] text-[#475569]">
                      {service.problemSolved}
                    </p>
                  </div>
                  <div className="pt-2">
                    <Link
                      to={inquiryUrl}
                      className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 bg-[#F7F8FA] border-t border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-[580px]">
            <h2 className="font-display font-bold text-[24px] sm:text-[28px] text-[#0F172A] tracking-[-0.02em]">
              Not sure where to begin?
            </h2>
            <p className="text-[15.5px] text-[#475569]">
              Share a short overview of your idea or operational challenge and our team
              will help you explore practical next steps.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
