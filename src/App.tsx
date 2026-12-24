import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { RouterContext, useRouterProvider } from './hooks/useRouter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProductsPage } from './pages/ProductsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { SupportPage } from './pages/SupportPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ActivePage({ pathname }: { pathname: string }) {
  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/services':
      return <ServicesPage />;
    case '/products':
      return <ProductsPage />;
    case '/contact':
      return <ContactPage />;
    case '/privacy-policy':
      return <PrivacyPolicyPage />;
    case '/terms-and-conditions':
      return <TermsPage />;
    case '/support':
      return <SupportPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  const router = useRouterProvider();

  return (
    <RouterContext.Provider value={router}>
      <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#1D4ED8] focus:text-white focus:text-[14px] focus:font-semibold"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <ActivePage pathname={router.route.pathname} />
        </main>
        <Footer />
      </div>
    </RouterContext.Provider>
  );
}
