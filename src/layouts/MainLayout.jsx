import { lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/layout/Header/Header';
import Footer from '../components/layout/Footer/Footer';
import ScrollToTop from '../components/layout/ScrollToTop/ScrollToTop';
import BackToTop from '../components/layout/BackToTop/BackToTop';
import SEO from '../components/common/SEO/SEO';

const ChatWidget = lazy(() => import('../components/features/ChatWidget/ChatWidget'));


function MainLayout({ children }) {
  const { pathname } = useLocation();
  const canonicalUrl = `https://aangangroup.in${pathname === '/' ? '/' : pathname}`;

  return (
    <>
      <SEO url={canonicalUrl} />
      <ScrollToTop />
      {/* Particles Removed */}
      <div className="app">
        <Header />
        <main className="app-content">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      </div>
    </>
  );
}

export default MainLayout;
