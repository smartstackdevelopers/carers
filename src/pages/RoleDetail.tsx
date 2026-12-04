import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { formatDate, getRole, ROLES } from '../data/roles';
import { Icon } from '../components/Icon';
import { RoleCard } from '../components/Roles';
import { useReveal } from '../components/Reveal';
import NotFound from './NotFound';
import { COMPANY } from '../data/content';
import { HERO_IMAGES, PageHero, type HeroImage } from '../components/PageHero';

const ROLE_IMAGE: Record<string, HeroImage> = {
  'Care & Support': HERO_IMAGES.care,
  'Senior & Specialist': HERO_IMAGES.clinical,
  'Office & Management': HERO_IMAGES.career,
};

export default function RoleDetail() {
  const { slug } = useParams();
  const role = getRole(slug);
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  useReveal(ref, [slug]);

  useEffect(() => {
    if (role) document.title = `${role.title} in ${role.location} | Smart Stack Home Care Careers`;
  }, [role]);

  if (!role) return <NotFound />;

  const related = ROLES.filter((r) => r.slug !== role.slug && r.category === role.category).slice(0, 3);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: role.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div ref={ref} data-reveal-root>
      <PageHero
        key={role.slug}
        crumbs={[{ to: '/', label: 'Careers' }, { to: '/roles', label: 'Open roles' }, { label: role.title }]}
        above={
          <div className="page-hero__tags">
            <span className="tag tag--light">{role.category}</span>
            {role.types.map((t) => <span key={t} className="tag tag--light">{t}</span>)}
          </div>
        }
        title={role.title}
        lead={role.summary}
        image={ROLE_IMAGE[role.category] ?? HERO_IMAGES.care}
        badge={{ icon: 'pound', title: role.pay, text: role.location }}
      >
        <ul className="page-hero__facts">
          <li><Icon name="pin" size={18} /> {role.location}</li>
          <li><Icon name="clock" size={18} /> {role.hours}</li>
        </ul>
        <div className="page-hero__actions">
          <Link to={`/apply/${role.slug}`} className="btn btn--primary">
            Apply for this role <Icon name="arrow" size={18} />
          </Link>
        </div>
      </PageHero>

      <div className="site-container role-layout">
        <article className="role-body">
          <section data-reveal>
            <h2>About the role</h2>
            <p>{role.about}</p>
          </section>
          <section data-reveal>
            <h2>What you will do</h2>
            <ul className="ticks">
              {role.responsibilities.map((x) => <li key={x}><Icon name="check" size={18} /> {x}</li>)}
            </ul>
          </section>
          <section data-reveal>
            <h2>What you need</h2>
            <ul className="ticks">
              {role.requirements.map((x) => <li key={x}><Icon name="check" size={18} /> {x}</li>)}
            </ul>
          </section>
          <section data-reveal>
            <h2>Nice to have</h2>
            <ul className="ticks ticks--soft">
              {role.niceToHave.map((x) => <li key={x}><Icon name="plus" size={18} /> {x}</li>)}
            </ul>
          </section>
          <section data-reveal>
            <h2>Why you will love it</h2>
            <div className="perk-row">
              {role.perks.map((x) => (
                <div key={x} className="perk"><Icon name="sparkle" /> {x}</div>
              ))}
            </div>
            <p className="muted small">Plus all our standard benefits: free DBS, 28 days holiday, pension, wellbeing support and more.</p>
          </section>
        </article>

        <aside className="role-aside" aria-label="Role summary">
          <div className="summary-card">
            <h2 className="summary-card__title">Role summary</h2>
            <dl>
              <div><dt>Pay</dt><dd>{role.pay}</dd></div>
              <div><dt>Hours</dt><dd>{role.hours}</dd></div>
              <div><dt>Location</dt><dd>{role.location}</dd></div>
              <div><dt>Experience</dt><dd>{role.experience}</dd></div>
              <div><dt>Driving</dt><dd>{role.driver}</dd></div>
              <div><dt>Posted</dt><dd>{formatDate(role.posted)}</dd></div>
              <div><dt>Closing date</dt><dd>{formatDate(role.closing)}</dd></div>
            </dl>
            <Link to={`/apply/${role.slug}`} className="btn btn--primary btn--block">
              Apply for this role <Icon name="arrow" size={18} />
            </Link>
            <button type="button" className="btn btn--outline btn--block" onClick={share}>
              {copied ? 'Link copied' : 'Share this role'}
            </button>
            <p className="muted small center">
              Questions? Call <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
            </p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section section--tint" aria-labelledby="related-title">
          <div className="site-container">
            <h2 id="related-title" className="h2">Similar roles</h2>
            <div className="role-grid">
              {related.map((r) => <RoleCard key={r.slug} role={r} />)}
            </div>
          </div>
        </section>
      )}

      <div className="sticky-apply">
        <span><strong>{role.title}</strong><small>{role.pay}</small></span>
        <Link to={`/apply/${role.slug}`} className="btn btn--primary btn--sm">Apply</Link>
      </div>
    </div>
  );
}
