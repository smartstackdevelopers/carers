import { useMemo, useRef, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES, JOB_TYPES, LOCATIONS, ROLES, formatDate, type Role } from '../data/roles';
import { Icon } from './Icon';
import { useReveal } from './Reveal';

export function RoleCard({ role }: { role: Role }) {
  return (
    <article className="role-card" data-reveal>
      <div className="role-card__top">
        <span className="tag">{role.category}</span>
        {role.experience === 'No experience needed' && <span className="tag tag--green">No experience needed</span>}
      </div>
      <h3 className="role-card__title">
        <Link to={`/roles/${role.slug}`} className="stretched">
          {role.title}
        </Link>
      </h3>
      <p className="role-card__summary">{role.summary}</p>
      <ul className="role-card__meta">
        <li><Icon name="pin" size={16} /> {role.location}</li>
        <li><Icon name="pound" size={16} /> {role.pay}</li>
        <li><Icon name="clock" size={16} /> {role.types.join(' · ')}</li>
      </ul>
      <div className="role-card__foot">
        <span className="muted small">Closes {formatDate(role.closing)}</span>
        <span className="role-card__go" aria-hidden="true">
          View role <Icon name="arrow" size={16} />
        </span>
      </div>
    </article>
  );
}

/** Home page: the three newest roles, with a link to the full list. */
export function FeaturedRoles() {
  const latest = useMemo(() => [...ROLES].sort((a, b) => b.posted.localeCompare(a.posted)).slice(0, 3), []);
  return (
    <section id="roles" className="section" aria-labelledby="featured-title">
      <div className="site-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Open roles</p>
            <h2 id="featured-title" className="h2">Latest roles, <em>ready for you</em></h2>
          </div>
          <p className="lead">A few of our newest vacancies. Search all {ROLES.length} roles by job title, town, type of work and experience.</p>
        </div>
        <div className="role-grid">
          {latest.map((r) => <RoleCard key={r.slug} role={r} />)}
        </div>
        <div className="center section-foot">
          <Link to="/roles" className="btn btn--primary btn--lg">
            See all {ROLES.length} roles <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Roles() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [cat, setCat] = useState<string>('All');
  const [loc, setLoc] = useState('Any');
  const [type, setType] = useState('Any');
  const [noExp, setNoExp] = useState(false);
  const [sort, setSort] = useState<'newest' | 'closing' | 'az'>('newest');
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const fromUrl = params.get('q');
    if (fromUrl !== null) setQ(fromUrl);
  }, [params]);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const list = ROLES.filter((r) => {
      const hay = `${r.title} ${r.location} ${r.category} ${r.summary} ${r.types.join(' ')}`.toLowerCase();
      if (words.length && !words.every((w) => hay.includes(w))) return false;
      if (cat !== 'All' && r.category !== cat) return false;
      if (loc !== 'Any' && !r.location.startsWith(loc)) return false;
      if (type !== 'Any' && !r.types.includes(type as Role['types'][number])) return false;
      if (noExp && r.experience !== 'No experience needed') return false;
      return true;
    });
    return list.sort((a, b) =>
      sort === 'az' ? a.title.localeCompare(b.title) : sort === 'closing' ? a.closing.localeCompare(b.closing) : b.posted.localeCompare(a.posted),
    );
  }, [q, cat, loc, type, noExp, sort]);

  useReveal(ref, [results.length, cat, loc, type, noExp, sort]);

  const reset = () => {
    setQ('');
    setCat('All');
    setLoc('Any');
    setType('Any');
    setNoExp(false);
    if (params.has('q')) {
      params.delete('q');
      setParams(params, { replace: true, preventScrollReset: true });
    }
  };

  return (
    <section id="roles" className="section" ref={ref} aria-labelledby="roles-title" data-reveal-root>
      <div className="site-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Open roles</p>
            <h2 id="roles-title" className="h2">Find the role that fits your life</h2>
          </div>
          <p className="lead">From your very first care job to leading a branch. Filter by type of work, place and experience.</p>
        </div>

        <div className="filters" role="search" aria-label="Filter roles">
          <div className="filters__search">
            <Icon name="search" />
            <label htmlFor="role-q" className="sr-only">Search roles</label>
            <input id="role-q" type="search" placeholder="Search by job title, town or keyword" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="chips" role="group" aria-label="Role category">
            {['All', ...CATEGORIES].map((c) => (
              <button key={c} type="button" className={`chip ${cat === c ? 'is-on' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="filters__row">
            <label className="select">
              <span>Location</span>
              <select value={loc} onChange={(e) => setLoc(e.target.value)}>
                <option>Any</option>
                {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
            <label className="select">
              <span>Type of work</span>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option>Any</option>
                {JOB_TYPES.map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
            <label className="select">
              <span>Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                <option value="newest">Newest first</option>
                <option value="closing">Closing soonest</option>
                <option value="az">A – Z</option>
              </select>
            </label>
            <label className="switch">
              <input type="checkbox" checked={noExp} onChange={(e) => setNoExp(e.target.checked)} />
              <span className="switch__track" aria-hidden="true" />
              <span>No experience needed</span>
            </label>
          </div>
        </div>

        <p className="results-count" aria-live="polite">
          Showing <strong>{results.length}</strong> of {ROLES.length} roles
        </p>

        {results.length ? (
          <div className="role-grid">
            {results.map((r) => <RoleCard key={r.slug} role={r} />)}
          </div>
        ) : (
          <div className="empty">
            <h3>No roles match those filters</h3>
            <p>Try fewer filters, or send us a general application and we will contact you when something suitable opens.</p>
            <div className="empty__actions">
              <button type="button" className="btn btn--outline" onClick={reset}>Clear filters</button>
              <Link to="/apply" className="btn btn--primary">General application</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
