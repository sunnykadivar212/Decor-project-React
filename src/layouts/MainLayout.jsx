import { lazy, Suspense } from 'react';
import Header from '../components/layout/Header/Header';
import Footer from '../components/layout/Footer/Footer';
import ScrollToTop from '../components/layout/ScrollToTop/ScrollToTop';
import BackToTop from '../components/layout/BackToTop/BackToTop';

const ChatWidget = lazy(() => import('../components/features/ChatWidget/ChatWidget'));


function MainLayout({ children }) {
  return (
    <>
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
