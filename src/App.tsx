import { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useMotion } from './motion';
import { holdScroll, releaseScroll, scrollToId, scrollToTop, startSmoothScroll, stopSmoothScroll, ScrollTrigger } from './scroll';
import Home from './pages/Home';

const RoleDetail = lazy(() => import('./pages/RoleDetail'));
const Apply = lazy(() => import('./pages/Apply'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * Every new page opens at the top (or at its #section when the link has one).
 * Smooth scrolling is held briefly so momentum from the previous page is ignored.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    const id = hash.replace('#', '');
    const place = () => {
      if (id && scrollToId(id, true)) return;
      scrollToTop();
    };
    holdScroll();
    place();
    const raf = requestAnimationFrame(place);
    const settle = window.setTimeout(place, 150);
    const release = window.setTimeout(() => {
      place();
      releaseScroll();
      ScrollTrigger.refresh();
      if (id) scrollToId(id, true);
    }, 450);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.clearTimeout(release);
      releaseScroll();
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
