import { lazy, Suspense, useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import Home from './pages/Home';

const ProfessionalDevelopment = lazy(() => import('./pages/ProfessionalDevelopment'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const HowToApply = lazy(() => import('./pages/HowToApply'));
const Jobs = lazy(() => import('./pages/Jobs'));
const JobDetail = lazy(() => import('./pages/JobDetail'));
const CleaningServices = lazy(() => import('./pages/CleaningServices'));
const OurClients = lazy(() => import('./pages/OurClients'));
const SignIn = lazy(() => import('./pages/Account').then((m) => ({ default: m.SignIn })));
const CreateAccount = lazy(() => import('./pages/Account').then((m) => ({ default: m.CreateAccount })));
const PrivacyPolicy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy })));
const ModernSlavery = lazy(() => import('./pages/Legal').then((m) => ({ default: m.ModernSlavery })));
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })));
const Unsubscribe = lazy(() => import('./pages/Unsubscribe'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AdminApp = lazy(() => import('./admin/AdminApp'));

/** Old addresses (the GoDaddy site and the previous version of this site) that still get visitors. */
const REDIRECTS: [string, string][] = [
  ['/home-1', '/'],
  ['/contact-us-3', '/contact-us'],
  ['/contact', '/contact-us'],
  ['/jobs-1', '/jobs'],
  ['/roles', '/jobs'],
  ['/apply', '/how-to-apply'],
  ['/m/account', '/sign-in'],
  ['/m/create-account', '/create-account'],
];

/** Old job addresses (/roles/:slug, /apply/:slug) open the job's own page. */
function JobRedirect({ hash = '' }: { hash?: string }) {
  const { slug } = useParams();
  return <Navigate to={`/jobs/${slug}${hash}`} replace />;
}

/**
 * Every new page opens at the top, or at its #section when the link has one.
 * Pages load on demand, so the #section may appear a few frames later: keep looking for about a second.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    const id = hash ? decodeURIComponent(hash.slice(1)) : '';
    window.scrollTo(0, 0);
    if (!id) return;
    let frame = 0;
    let tries = 0;
    const find = () => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView();
      else if (++tries < 60) frame = requestAnimationFrame(find);
    };
    find();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return null;
}

const Loading = () => <div className="page-loading" role="status">Loading…</div>;

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  // The staff dashboard has its own layout, without the website header and footer.
  if (isAdmin)
    return (
      <Suspense fallback={<Loading />}>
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
      <Header overlay={pathname === '/'} />
      <ScrollManager />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/professional-development" element={<ProfessionalDevelopment />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/how-to-apply" element={<HowToApply />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:slug" element={<JobDetail />} />
            <Route path="/roles/:slug" element={<JobRedirect />} />
            <Route path="/apply/:slug" element={<JobRedirect hash="#apply" />} />
            <Route path="/cleaning-services" element={<CleaningServices />} />
            <Route path="/our-clients" element={<OurClients />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/create-account" element={<CreateAccount />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/modern-slavery-statement" element={<ModernSlavery />} />
            <Route path="/terms-and-conditions" element={<Terms />} />
            <Route path="/unsubscribe" element={<Unsubscribe />} />
            {REDIRECTS.map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
