import { Link } from 'react-router-dom';
import { COMPANY, FOOTER_NAV } from '../data/site';
import { BrandIcon } from './Icon';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <nav aria-label="Footer">
          <ul className="footer-nav">
            {FOOTER_NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="social">
          {COMPANY.social.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Smart Care on ${s.name}`}>
                <BrandIcon name={s.name} />
              </a>
            </li>
          ))}
        </ul>

        <p className="footer-name">SMART CARE</p>
        <p>{COMPANY.address}</p>
        <p>
          <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>

        <p className="copyright">Copyright © {new Date().getFullYear()} Smart Care - All Rights Reserved.</p>
      </div>
    </footer>
  );
}
