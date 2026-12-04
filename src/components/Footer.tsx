import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { COMPANY, SERVICES } from '../data/content';
import { ROLES } from '../data/roles';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__grid">
        <div className="site-footer__brand">
          <Logo light />
          <p>
            Care that feels like home, for our clients and for our team. We are always looking for kind people who want a career
            that matters.
          </p>
          <Link to="/apply" className="btn btn--primary">
            Start your application
          </Link>
        </div>
        <div>
          <h2 className="site-footer__title">Popular roles</h2>
          <ul>
            {ROLES.slice(0, 6).map((r) => (
              <li key={r.slug}>
                <Link to={`/roles/${r.slug}`}>{r.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="site-footer__title">Explore</h2>
          <ul>
            <li><Link to="/roles">Open roles</Link></li>
            <li><Link to="/services">Our services</Link></li>
            <li><Link to="/why-join-us">Why join us</Link></li>
            <li><Link to="/why-join-us#journey">A day in the life</Link></li>
            <li><Link to="/career-path">Career path and training</Link></li>
            <li><Link to="/benefits">Benefits</Link></li>
            <li><Link to="/how-to-apply">How to apply</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="site-footer__title">Talk to recruitment</h2>
          <ul>
            <li><a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
            <li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            <li className="muted">{COMPANY.address.slice(2).join(', ')}</li>
          </ul>
          <ul className="socials" aria-label="Social media">
            <li><a href="#" aria-label="Facebook (link coming soon)">Fb</a></li>
            <li><a href="#" aria-label="Instagram (link coming soon)">Ig</a></li>
            <li><a href="#" aria-label="LinkedIn (link coming soon)">in</a></li>
            <li><a href="#" aria-label="TikTok (link coming soon)">Tk</a></li>
          </ul>
        </div>
      </div>
      <div className="site-container site-footer__services" aria-label="Care services we provide">
        {SERVICES.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="site-container site-footer__legal">
        <p>© {year} {COMPANY.name}. All rights reserved.</p>
        <ul>
          <li><a href="#">Privacy policy</a></li>
          <li><a href="#">Cookie policy</a></li>
          <li><a href="#">Accessibility</a></li>
          <li><a href="#">Safeguarding</a></li>
          <li><a href="#">Modern slavery statement</a></li>
        </ul>
      </div>
    </footer>
  );
}
