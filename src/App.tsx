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
const Unsubscribe = lazy(() => import('./pages/Unsubscribe'));
const AdminApp = lazy(() => import('./admin/AdminApp'));
const pages = () => import('./pages/SectionPages');
const RolesPage = lazy(() => pages().then((m) => ({ default: m.RolesPage })));
const ServicesPage = lazy(() => pages().then((m) => ({ default: m.ServicesPage })));
const WhyPage = lazy(() => pages().then((m) => ({ default: m.WhyPage })));
const CareerPage = lazy(() => pages().then((m) => ({ default: m.CareerPage })));
const BenefitsPage = lazy(() => pages().then((m) => ({ default: m.BenefitsPage })));
const HowToApplyPage = lazy(() => pages().then((m) => ({ default: m.HowToApplyPage })));
const FaqPage = lazy(() => pages().then((m) => ({ default: m.FaqPage })));
const ContactPage = lazy(() => pages().then((m) => ({ default: m.ContactPage })));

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
  const isAdmin = useLocation().pathname.startsWith('/admin');

  useEffect(() => {
    if (reduced || isAdmin) {
      stopSmoothScroll();
      return;
    }
    startSmoothScroll();
    return () => stopSmoothScroll();
  }, [reduced, isAdmin]);

  // The staff dashboard has its own layout, without the website header and footer.
  if (isAdmin)
    return (
      <Suspense fallback={<div className="page-loading" role="status">Loading…</div>}>
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
        </Routes>
      </Suspense>
    );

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
            <Route path="/roles" element={<RolesPage />} />
            <Route path="/roles/:slug" element={<RoleDetail />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/why-join-us" element={<WhyPage />} />
            <Route path="/career-path" element={<CareerPage />} />
            <Route path="/benefits" element={<BenefitsPage />} />
            <Route path="/how-to-apply" element={<HowToApplyPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/apply/:slug" element={<Apply />} />
            <Route path="/unsubscribe" element={<Unsubscribe />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
