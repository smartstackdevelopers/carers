import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MORE_NAV, NAV } from '../data/site';
import { Icon } from './Icon';
import { SearchPanel } from './SearchPanel';

/** Closes a popup when the user clicks outside it or presses Escape. */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);
  return ref;
}

function Dropdown({ label, icon, items, align = 'left' }: { label: string; icon?: boolean; items: { to: string; label: string }[]; align?: 'left' | 'right' }) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  const id = useId();
  const { pathname } = useLocation();
  const active = items.some((i) => i.to === pathname);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="dropdown" ref={ref}>
      <button
        type="button"
        className={`nav-link${icon ? ' icon-btn' : ''}${active ? ' active' : ''}`}
        aria-expanded={open}
        aria-controls={id}
        aria-label={icon ? label : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        {icon ? <Icon name="user" size={26} /> : <>{label} <Icon name="chevron" size={16} className={open ? 'flip' : ''} /></>}
      </button>
      <ul id={id} className={`dropdown-menu dropdown-menu--${align}`} hidden={!open}>
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to}>{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ACCOUNT = [
  { to: '/sign-in', label: 'Sign In' },
  { to: '/create-account', label: 'Create Account' },
];

export function Header({ overlay = false }: { overlay?: boolean }) {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menu);
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menu]);

  return (
    <header className={`site-header${overlay ? ' site-header--overlay' : ''}`}>
      <div className="site-header__inner">
        <Link to="/" className="logo">
          <img src="/logo-on-dark.svg" alt="Smart Stack Home Care – home page" width={436} height={100} />
        </Link>

        <nav className="main-nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end className="nav-link">
              {n.label}
            </NavLink>
          ))}
          <Dropdown label="More" items={MORE_NAV} />
        </nav>

        <div className="header-icons">
          <button type="button" className="icon-btn" aria-label="Search the site" onClick={() => setSearch(true)}>
            <Icon name="search" size={26} />
          </button>
          <Dropdown label="Account" icon items={ACCOUNT} align="right" />
          <button type="button" className="icon-btn menu-btn" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}>
            <Icon name="menu" size={28} />
          </button>
        </div>
      </div>

      {menu && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="icon-btn drawer__close" aria-label="Close menu" onClick={() => setMenu(false)}>
            <Icon name="close" size={30} />
          </button>
          <nav aria-label="Mobile">
            {[...NAV, ...MORE_NAV, ...ACCOUNT].map((n) => (
              <NavLink key={n.to} to={n.to} end>
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}

      {search && <SearchPanel onClose={() => setSearch(false)} />}
    </header>
  );
}
