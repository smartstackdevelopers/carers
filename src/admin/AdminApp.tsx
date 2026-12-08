import { lazy, Suspense, useEffect, useState, type FormEvent } from 'react';
import { Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import './admin.css';
import { AuthProvider, useAuth } from './auth';
import { Alert, errorText, Field } from './ui';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Applications = lazy(() => import('./pages/Applications'));
const ApplicationDetail = lazy(() => import('./pages/ApplicationDetail'));
const Vacancies = lazy(() => import('./pages/Vacancies'));
const VacancyEdit = lazy(() => import('./pages/VacancyEdit'));
const Messages = lazy(() => import('./pages/Messages'));
const Subscribers = lazy(() => import('./pages/Subscribers'));
const Content = lazy(() => import('./pages/Content'));
const Staff = lazy(() => import('./pages/Staff'));
const Settings = lazy(() => import('./pages/Settings'));
const Account = lazy(() => import('./pages/Account'));
const AuditLog = lazy(() => import('./pages/AuditLog'));

/** Staff dashboard at /admin. */
export default function AdminApp() {
  useEffect(() => {
    document.title = 'Staff dashboard | Smart Stack Home Care Careers';
    document.documentElement.classList.add('adm-root');
    return () => document.documentElement.classList.remove('adm-root');
  }, []);
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  );
}

function Gate() {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Login from={location.pathname} />;
  return <Shell />;
}

function Login({ from }: { from: string }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await login(email.trim(), password);
      navigate(from.startsWith('/admin') ? from : '/admin', { replace: true });
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-login">
      <form className="adm-card adm-login__card" onSubmit={submit}>
        <div className="adm-brand">
          <span className="adm-brand__mark">SS</span>
          <div>
            <strong>Smart Stack Home Care</strong>
            <small>Staff dashboard</small>
          </div>
        </div>
        <h1>Sign in</h1>
        <Alert>{error}</Alert>
        <Field label="Email">
          <input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} autoFocus />
        </Field>
        <Field label="Password">
          <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </Field>
        <button className="adm-btn adm-btn--primary adm-btn--block" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
        <a className="adm-muted adm-small" href="/">← Back to the careers website</a>
      </form>
    </div>
  );
}

function Shell() {
  const { user, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  const links: [string, string, boolean?][] = [
    ['/admin', 'Dashboard', true],
    ['/admin/applications', 'Applications'],
    ['/admin/vacancies', 'Vacancies'],
    ['/admin/messages', 'Messages'],
    ['/admin/subscribers', 'Job alerts'],
    ['/admin/content', 'FAQs & stories'],
  ];
  const adminLinks: [string, string][] = [
    ['/admin/settings', 'Company & stats'],
    ['/admin/staff', 'Staff accounts'],
    ['/admin/audit-log', 'Audit log'],
  ];

  return (
    <div className={`adm ${open ? 'is-open' : ''}`}>
      <aside className="adm-side">
        <div className="adm-brand">
          <span className="adm-brand__mark">SS</span>
          <div>
            <strong>Smart Stack</strong>
            <small>Recruitment</small>
          </div>
        </div>
        <nav aria-label="Staff dashboard">
          {links.map(([to, label, end]) => (
            <NavLink key={to} to={to} end={end}>
              {label}
            </NavLink>
          ))}
          {isAdmin && <p className="adm-side__group">Admin</p>}
          {isAdmin && adminLinks.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <div className="adm-side__foot">
          <NavLink to="/admin/account" className="adm-user">
            <strong>{user!.full_name}</strong>
            <small>{user!.role === 'admin' ? 'Admin' : 'Recruiter'} · My account</small>
          </NavLink>
          <a href="/" target="_blank" rel="noreferrer">View website ↗</a>
          <button className="adm-btn adm-btn--ghost adm-btn--block" onClick={logout}>Sign out</button>
        </div>
      </aside>
      <div className="adm-main">
        <header className="adm-top">
          <button className="adm-btn adm-btn--ghost" onClick={() => setOpen((o) => !o)} aria-expanded={open}>Menu</button>
          <strong>Smart Stack Recruitment</strong>
        </header>
        <main className="adm-content">
          <Suspense fallback={<p className="adm-muted">Loading…</p>}>
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="applications" element={<Applications />} />
              <Route path="applications/:id" element={<ApplicationDetail />} />
              <Route path="vacancies" element={<Vacancies />} />
              <Route path="vacancies/new" element={<VacancyEdit />} />
              <Route path="vacancies/:id" element={<VacancyEdit />} />
              <Route path="messages" element={<Messages />} />
              <Route path="subscribers" element={<Subscribers />} />
              <Route path="content" element={<Content />} />
              <Route path="account" element={<Account />} />
              {isAdmin && <Route path="settings" element={<Settings />} />}
              {isAdmin && <Route path="staff" element={<Staff />} />}
              {isAdmin && <Route path="audit-log" element={<AuditLog />} />}
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </div>
  );
}
