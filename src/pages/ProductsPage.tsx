import { useState } from 'react';
import { ArrowRight, ExternalLink, Layers, ShieldCheck, Smartphone } from 'lucide-react';
import { Link } from '../components/Link';
import { PRODUCTS } from '../data/products';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

type PlatformFilter = 'All' | 'iOS' | 'Android' | 'Web';

export function ProductsPage() {
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('All');

  useDocumentMeta({
    title: 'Digital Products & Mobile Applications | MNPixels LLP',
    description:
      'Discover digital products and mobile applications developed and maintained by MNPixels LLP for everyday utility, usability, and reliability.',
    canonicalPath: '/products',
  });

  const filteredProducts =
    platformFilter === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.platforms.includes(platformFilter));

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="max-w-[760px] space-y-5">
            <p className="text-[13px] font-medium text-[#1D4ED8]">Products</p>
            <h1 className="font-display font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,3.8vw,3.15rem)]">
              Digital Products Designed for Everyday Life.
            </h1>
            <p className="text-[17px] leading-[1.68] text-[#475569] max-w-[62ch]">
              MNPixels LLP develops its own software products and mobile applications with
              a focus on practical utility, usability, and modern technology.
            </p>
          </div>
        </div>
      </section>

      {/* Expandable Product Catalog */}
      <section className="py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          {PRODUCTS.length > 0 ? (
            <div className="space-y-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
                <p className="text-[14px] text-[#475569]">
                  Showing <span className="font-semibold text-[#0F172A] tabular-nums">{filteredProducts.length}</span>{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'}
                </p>
                <div
                  role="tablist"
                  aria-label="Filter products by platform"
                  className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg"
                >
                  {(['All', 'iOS', 'Android', 'Web'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={platformFilter === tab}
                      onClick={() => setPlatformFilter(tab)}
                      className={`px-3.5 py-1.5 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap ${
                        platformFilter === tab
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-8 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-5">
                      <div className="flex items-start gap-4">
                        <img
                          src={product.iconUrl}
                          alt={`${product.name} application icon`}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-2xl object-cover border border-[#E2E8F0] shrink-0"
                        />
                        <div className="space-y-1">
                          <p className="text-[12.5px] text-[#64748B]">
                            {product.category} &middot; {product.platforms.join(', ')}
                          </p>
                          <h2 className="font-display font-bold text-[22px] text-[#0F172A]">
                            {product.name}
                          </h2>
                        </div>
                      </div>

                      <p className="text-[15.5px] leading-[1.68] text-[#475569]">
                        {product.description}
                      </p>

                      {product.keyFeatures.length > 0 && (
                        <div className="space-y-2.5 pt-2">
                          <h3 className="font-display font-semibold text-[13.5px] text-[#0F172A]">
                            Key Features
                          </h3>
                          <ul className="space-y-1.5 text-[14.5px] text-[#475569] list-disc pl-5">
                            {product.keyFeatures.map((feature) => (
                              <li key={feature}>{feature}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px] font-medium">
                      {product.appStoreUrl && (
                        <a
                          href={product.appStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-[#1E40AF]"
                        >
                          <span>Apple App Store</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {product.googlePlayUrl && (
                        <a
                          href={product.googlePlayUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-[#1E40AF]"
                        >
                          <span>Google Play</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {product.websiteUrl && (
                        <a
                          href={product.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#0F172A] hover:text-[#1D4ED8]"
                        >
                          <span>Product Website</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {product.privacyPolicyUrl && (
                        <a
                          href={product.privacyPolicyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#475569] hover:text-[#0F172A]"
                        >
                          Privacy Policy
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-16">
              {/* Authentic Product Development Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <h2 className="font-display font-bold text-[26px] sm:text-[30px] leading-[1.2] tracking-[-0.02em] text-[#0F172A]">
                    Verified Releases Published Here
                  </h2>
                  <p className="text-[16px] leading-[1.7] text-[#475569]">
                    We publish only officially released software products and verified
                    application store links. As MNPixels LLP launches new mobile
                    applications and digital platforms, each listing appears here with
                    complete product documentation.
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    {
                      icon: Smartphone,
                      title: 'Platform Availability',
                      text: 'Each release specifies supported platforms across iOS, Android, and the web along with official distribution links.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'Product Privacy Policy',
                      text: 'Every published application links directly to its corresponding privacy disclosures and data-handling notice.',
                    },
                    {
                      icon: Layers,
                      title: 'Clear Feature Overview',
                      text: 'Product pages document practical features, intended everyday utility, and direct support resources.',
                    },
                    {
                      icon: ExternalLink,
                      title: 'Official Store Links',
                      text: 'Direct links to verified Apple App Store and Google Play listings are added strictly upon public availability.',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-6 space-y-3"
                      >
                        <Icon className="w-5 h-5 text-[#1D4ED8]" />
                        <h3 className="font-display font-semibold text-[16px] text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="text-[14px] leading-[1.65] text-[#475569]">
                          {item.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Support & Collaboration Row */}
              <div className="pt-12 border-t border-[#E2E8F0] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-1.5 max-w-[560px]">
                  <h2 className="font-display font-semibold text-[21px] text-[#0F172A]">
                    Looking for support or building a product together?
                  </h2>
                  <p className="text-[15px] text-[#475569]">
                    Reach our product support desk for application inquiries, or contact
                    our team to discuss custom product development.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    to="/support"
                    className="inline-flex items-center px-5 py-2.5 text-[14px] font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] rounded-lg whitespace-nowrap transition-colors"
                  >
                    Visit Support
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg whitespace-nowrap transition-colors"
                  >
                    <span>Contact Our Team</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
