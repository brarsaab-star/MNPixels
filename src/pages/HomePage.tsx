import { ArrowRight, Layers, ShieldCheck, Smartphone, Code2, Globe, Sparkles, Compass } from 'lucide-react';
import { Link } from '../components/Link';
import { HeroComposition } from '../components/HeroComposition';
import { HOME_SERVICES, DEVELOPMENT_STEPS } from '../data/services';
import { PRODUCTS } from '../data/products';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const SERVICE_ICONS: Record<string, typeof Smartphone> = {
  mobile: Smartphone,
  'custom-software': Code2,
  web: Globe,
  ai: Sparkles,
  product: Layers,
  consulting: Compass,
};

export function HomePage() {
  useDocumentMeta({
    title: 'MNPixels LLP | Mobile Apps, Software Engineering & IT Services',
    description:
      'MNPixels LLP is an India-based technology and software development company building mobile applications, custom software, digital products, and IT services.',
    canonicalPath: '/',
  });

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <p className="text-[13px] font-medium text-[#1D4ED8] tracking-[0.01em]">
                MNPixels LLP &middot; Software &amp; Digital Products &middot; India
              </p>

              <h1 className="font-display font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.08] text-[clamp(2.25rem,4vw,3.5rem)] max-w-[15ch]">
                We Build Digital Products That Move Ideas Forward.
              </h1>

              <div className="space-y-3 text-[16px] leading-[1.68] text-[#475569] max-w-[540px]">
                <p>
                  MNPixels LLP is a technology and software development company creating
                  innovative mobile applications, custom software, and digital solutions
                  that help businesses and individuals solve real-world challenges.
                </p>
                <p>
                  We turn ideas into practical, scalable, and user-friendly technology.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 text-[15px] font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] hover:bg-[#F7F8FA] rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 animate-fade-up-delay">
              <HeroComposition />
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[13px] font-medium text-[#64748B]">About MNPixels LLP</p>
              <h2 className="font-display font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)]">
                Technology Built Around Real-World Needs.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-[16px] leading-[1.7] text-[#475569] max-w-[65ch]">
              <p>
                MNPixels LLP is an India-based technology company specializing in mobile
                application development, software engineering, and IT services.
              </p>
              <p>
                We develop digital products and software solutions designed to improve
                everyday experiences, simplify business processes, and create new
                opportunities through technology.
              </p>
              <p>
                Our work combines thoughtful product design, modern development
                practices, and a commitment to delivering reliable and useful digital
                solutions.
              </p>
              <p>
                We focus on building technology that is practical, scalable, and easy to
                use.
              </p>
              <div className="pt-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
                >
                  <span>Learn More About MNPixels</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-20 sm:py-24 bg-[#F7F8FA] border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-[600px]">
              <p className="text-[13px] font-medium text-[#64748B]">Our Services</p>
              <h2 className="font-display font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)]">
                What We Do
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#475569]">
                From product ideas to production-ready software, we provide technology
                services that help turn concepts into meaningful digital experiences.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] rounded-lg whitespace-nowrap shrink-0 transition-colors self-start md:self-auto"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOME_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Code2;
              return (
                <Link
                  key={service.id}
                  to={service.href}
                  className="group bg-white rounded-xl border border-[#E2E8F0] hover:border-[#CBD5E1] p-7 flex flex-col justify-between transition-colors duration-200"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-[12px] text-[#64748B] tabular-nums">
                        {service.index}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      <h3 className="font-display font-semibold text-[18px] leading-[1.3] text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.65] text-[#475569]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="pt-6 mt-auto flex items-center gap-1.5 text-[13.5px] font-medium text-[#1D4ED8]">
                    <span>Explore capability</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[13px] font-medium text-[#64748B]">Our Products</p>
              <h2 className="font-display font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)]">
                Creating Our Own Digital Experiences.
              </h2>
              <p className="text-[16px] leading-[1.68] text-[#475569]">
                Alongside our software development services, MNPixels LLP develops and
                maintains its own digital products and mobile applications.
              </p>
              <p className="text-[16px] leading-[1.68] text-[#475569]">
                Our products focus on practical solutions, accessible technology, and
                useful digital experiences for everyday users.
              </p>
              <div className="pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              {PRODUCTS.length === 0 ? (
                <div className="rounded-2xl bg-[#F7F8FA] border border-[#E2E8F0] p-8 sm:p-10 space-y-8">
                  <div className="space-y-2.5">
                    <h3 className="font-display font-semibold text-[20px] text-[#0F172A]">
                      In-House Product Development
                    </h3>
                    <p className="text-[15px] leading-[1.68] text-[#475569]">
                      Our product catalog is designed to publish verified software
                      releases, platform availability, official store links, and
                      individual privacy disclosures as each product becomes publicly
                      available.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E2E8F0]">
                    <div className="space-y-1.5">
                      <Smartphone className="w-5 h-5 text-[#1D4ED8]" />
                      <p className="font-display font-semibold text-[14.5px] text-[#0F172A]">
                        Mobile Platforms
                      </p>
                      <p className="text-[13.5px] leading-relaxed text-[#475569]">
                        Applications crafted for everyday use on iOS and Android devices.
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <ShieldCheck className="w-5 h-5 text-[#1D4ED8]" />
                      <p className="font-display font-semibold text-[14.5px] text-[#0F172A]">
                        Privacy by Design
                      </p>
                      <p className="text-[13.5px] leading-relaxed text-[#475569]">
                        Clear privacy documentation accompanying every published product.
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <Layers className="w-5 h-5 text-[#1D4ED8]" />
                      <p className="font-display font-semibold text-[14.5px] text-[#0F172A]">
                        Ongoing Support
                      </p>
                      <p className="text-[13.5px] leading-relaxed text-[#475569]">
                        Dedicated product maintenance and user support channels.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {PRODUCTS.map((product) => (
                    <div
                      key={product.id}
                      className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={product.iconUrl}
                          alt={`${product.name} icon`}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-xl object-cover border border-[#E2E8F0]"
                        />
                        <div>
                          <h3 className="font-display font-semibold text-[17px] text-[#0F172A]">
                            {product.name}
                          </h3>
                          <p className="text-[13px] text-[#64748B]">
                            {product.platforms.join(' · ')}
                          </p>
                        </div>
                      </div>
                      <p className="text-[14.5px] leading-relaxed text-[#475569]">
                        {product.description}
                      </p>
                      <Link
                        to="/products"
                        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1D4ED8]"
                      >
                        <span>View details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Our Development Approach */}
      <section className="py-20 sm:py-24 bg-[#F7F8FA] border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="space-y-3 max-w-[600px] mb-14">
            <p className="text-[13px] font-medium text-[#64748B]">
              Our Development Approach
            </p>
            <h2 className="font-display font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)]">
              From Idea to Digital Reality.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {DEVELOPMENT_STEPS.map((step) => (
              <div
                key={step.number}
                className="pt-6 border-t border-[#CBD5E1] space-y-3"
              >
                <p className="font-mono text-[13px] font-medium text-[#1D4ED8] tabular-nums">
                  {step.number}
                </p>
                <h3 className="font-display font-semibold text-[19px] text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#475569]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-[780px] space-y-5">
            <p className="text-[13px] font-medium text-[#64748B]">Our Mission</p>
            <h2 className="font-display font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)]">
              Building Technology That Makes a Difference.
            </h2>
            <p className="text-[17px] leading-[1.7] text-[#475569]">
              Our mission is to develop innovative, dependable, and user-friendly digital
              solutions that simplify everyday tasks, improve business processes, and
              create meaningful value for users.
            </p>
            <p className="text-[17px] leading-[1.7] text-[#475569]">
              We believe technology should solve real problems, empower people, and make
              digital experiences better.
            </p>
          </div>
        </div>
      </section>

      {/* Final Homepage CTA */}
      <section className="py-20 sm:py-24 bg-[#0F172A] text-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-display font-bold tracking-[-0.025em] leading-[1.14] text-[clamp(1.85rem,3.2vw,2.75rem)] text-white">
                Have an Idea Worth Building?
              </h2>
              <p className="text-[16.5px] leading-[1.65] text-[#CBD5E1] max-w-[600px]">
                Let&apos;s turn your vision into a practical digital solution. Whether you
                are planning a mobile application, custom software, or a new digital
                product, MNPixels LLP is ready to explore the possibilities with you.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold text-[#0F172A] bg-white hover:bg-[#F1F5F9] rounded-lg whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Contact MNPixels</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
