import { ArrowLeft } from 'lucide-react';
import { Link } from '../components/Link';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | MNPixels LLP',
    description: 'The requested page could not be found on MNPixels LLP.',
    canonicalPath: '/404',
  });

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="max-w-[600px] mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="font-mono text-[13px] font-medium text-[#1D4ED8]">404</p>
        <h1 className="font-display font-bold text-[32px] sm:text-[38px] tracking-[-0.03em] text-[#0F172A]">
          Page Not Found
        </h1>
        <p className="text-[16px] leading-relaxed text-[#475569]">
          The page you are looking for may have been moved or does not exist. Return to
          our homepage or explore our services below.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center px-5 py-2.5 text-[14px] font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] rounded-lg transition-colors"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
