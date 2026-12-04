import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { Icon } from './Icon';
import { useMotion } from '../motion';
import { scrollToId } from '../scroll';

export const NAV = [
  { to: '/roles', label: 'Open roles' },
  { to: '/services', label: 'Services' },
  { to: '/why-join-us', label: 'Why join us' },
  { to: '/career-path', label: 'Career path' },
  { to: '/benefits', label: 'Benefits' },
  { to: '/how-to-apply', label: 'How to apply' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

/** In-page link that smooth-scrolls on the home page and routes there from other pages. */
export function SectionLink({ id, children, className, onNavigate }: { id: string; children: ReactNode; className?: string; onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    onNavigate?.();
    if (pathname === '/') {
      scrollToId(id);
      history.replaceState(null, '', `/#${id}`);
    } else {
      navigate(`/#${id}`);
    }
  };
  return (
    <a href={`/#${id}`} className={className} onClick={onClick}>
      {children}
    </a>
  );
}

export function MotionToggle({ compact = false }: { compact?: boolean }) {
  const { reduced, setUserPref } = useMotion();
  return (
    <button
      type="button"
      className={`motion-toggle ${compact ? 'motion-toggle--compact' : ''}`}
      aria-pressed={!reduced}
      onClick={() => setUserPref(reduced ? 'full' : 'reduce')}
      title={reduced ? 'Turn animations on' : 'Reduce motion'}
    >
      <Icon name={reduced ? 'play' : 'pause'} size={16} />
      <span>{reduced ? 'Motion off' : 'Motion on'}</span>
      <span className="sr-only">{reduced ? ', animations are reduced. Activate to turn them on.' : ', activate to reduce motion.'}</span>
    </button>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.classList.add('menu-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  const solid = scrolled || pathname !== '/';

  return (
    <header className={`site-header ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="site-container site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="Smart Stack Home Care Careers, home">
          <Logo />
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to}>{n.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__actions">
          <MotionToggle compact />
          <Link to="/apply" className="btn btn--primary btn--sm">
            Apply now
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} onClick={() => setOpen(false)}>
                  {n.label}
                  <Icon name="arrow" size={18} />
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mobile-menu__foot">
            <MotionToggle />
            <Link to="/apply" className="btn btn--primary">
              Apply now
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
