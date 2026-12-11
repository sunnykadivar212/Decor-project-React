import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Lenis from 'lenis';
import MainLayout from './layouts/MainLayout';
import AppRoutes from './routes/AppRoutes';
import './App.css';

const CustomCursor = lazy(() => import('./components/layout/CustomCursor/CustomCursor'));
const isPointerFine = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    window.lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.lenis = null;
      lenis.destroy();
    };
  }, []);

  return (
    <HelmetProvider>
      <Router>
        <MainLayout>
          <AppRoutes />
        </MainLayout>
        {isPointerFine && (
          <Suspense fallback={null}>
            <CustomCursor />
          </Suspense>
        )}
      </Router>
    </HelmetProvider>
  );
}

export default App;
