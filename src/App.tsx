import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useMotion } from './motion';
import { scrollToId, scrollToTop, startSmoothScroll, stopSmoothScroll, ScrollTrigger } from './scroll';
import Home from './pages/Home';

const RoleDetail = lazy(() => import('./pages/RoleDetail'));
const Apply = lazy(() => import('./pages/Apply'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Wait a frame so the new route has rendered.
    const id = hash.replace('#', '');
    const t = window.setTimeout(() => {
      if (id && scrollToId(id, true)) return;
      scrollToTop();
    }, 30);
    const r = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(r);
    };
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { reduced } = useMotion();

  useEffect(() => {
    if (reduced) {
      stopSmoothScroll();
      return;
    }
    startSmoothScroll();
    return () => stopSmoothScroll();
  }, [reduced]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <ScrollManager />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" role="status">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roles/:slug" element={<RoleDetail />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/apply/:slug" element={<Apply />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
