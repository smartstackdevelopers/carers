import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ContactForm, EMAIL, MESSAGE, NAME, PHONE } from '../components/ContactForm';
import { Icon } from '../components/Icon';
import { JobCard } from '../components/JobCard';
import { Button, NextStep, Section, usePageTitle } from '../components/ui';
import { CATEGORY_ORDER, ROLES, type JobType } from '../data/roles';
import { COMPANY, IMAGES, img } from '../data/site';

const TYPE_ORDER: JobType[] = ['Full-time', 'Part-time', 'Live-in', 'Nights', 'Weekends', 'Flexible'];

export default function Jobs() {
  usePageTitle('Jobs');
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const where = params.get('location') ?? '';
  const type = params.get('type') ?? '';
  const area = params.get('area') ?? '';

  const locations = useMemo(() => [...new Set(ROLES.map((r) => r.location))].sort(), []);
  const types = useMemo(() => TYPE_ORDER.filter((t) => ROLES.some((r) => r.types.includes(t))), []);
  const areas = useMemo(
    () => CATEGORY_ORDER.map((c) => ({ name: c, count: ROLES.filter((r) => r.category === c).length })).filter((a) => a.count > 0),
    [],
  );

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = ROLES.filter((r) => {
    const text = `${r.title} ${r.category} ${r.location} ${r.summary} ${r.types.join(' ')} ${r.pay}`.toLowerCase();
    return (
      words.every((w) => text.includes(w)) &&
      (!where || r.location === where) &&
      (!type || r.types.includes(type as JobType)) &&
      (!area || r.category === area)
    );
  });
  const filtered = Boolean(q || where || type || area);

  // Starts from the address bar, not this render's copy, so quick changes never undo each other.
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Section className="jobs-hero">
        <h1 className="h1 pd-title" style={{ marginTop: 0 }}>
          Find work that means something.
        </h1>
        <div className="photo-hero">
          <img src={img(IMAGES.jobs, 2000)} alt="Two women and an elderly lady sitting and chatting around a table in a cozy room." />
        </div>
        <p>
          We place care and cleaning professionals with employers who take their responsibility seriously. These aren't just shifts — they're
          opportunities to do the work you trained for, with people who need you.
        </p>
        <div className="jobs-hero__actions">
          <Button to="#openings" solid>
            See {ROLES.length} open {ROLES.length === 1 ? 'job' : 'jobs'}
          </Button>
          <Button to="#join-our-team">Send us your CV</Button>
        </div>
      </Section>

      <Section tone="mist" id="openings" className="openings">
        <h2 className="section-title">Roles we're hiring for right now.</h2>

        {areas.length > 1 && (
          <div className="job-areas" role="group" aria-label="Job area">
            <button type="button" className={!area ? 'is-active' : ''} aria-pressed={!area} onClick={() => update('area', '')}>
              All jobs <span>{ROLES.length}</span>
            </button>
            {areas.map((a) => (
              <button
                key={a.name}
                type="button"
                className={area === a.name ? 'is-active' : ''}
                aria-pressed={area === a.name}
                onClick={() => update('area', a.name)}
              >
                {a.name} <span>{a.count}</span>
              </button>
            ))}
          </div>
        )}

        <form className="job-filters" role="search" aria-label="Search jobs" onSubmit={(e) => e.preventDefault()}>
          <div className="job-filter job-filter--q">
            <label htmlFor="job-q">Search</label>
            <div className="job-filter__input">
              <Icon name="search" size={18} />
              <input id="job-q" type="search" placeholder="Job title, skill or town" value={q} onChange={(e) => update('q', e.target.value)} />
            </div>
          </div>
          <div className="job-filter">
            <label htmlFor="job-location">Location</label>
            <select id="job-location" value={where} onChange={(e) => update('location', e.target.value)}>
              <option value="">All locations</option>
              {locations.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
          <div className="job-filter">
            <label htmlFor="job-type">Type of work</label>
            <select id="job-type" value={type} onChange={(e) => update('type', e.target.value)}>
              <option value="">Any</option>
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </form>

        <div className="job-count">
          <p aria-live="polite">
            <strong>{results.length}</strong> {results.length === 1 ? 'job' : 'jobs'} {filtered ? 'match your search' : 'open now'}
          </p>
          {filtered && (
            <button type="button" className="link-btn" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>
              Clear search
            </button>
          )}
        </div>

        {results.length ? (
          <ul className="job-list">
            {results.map((r) => (
              <JobCard key={r.slug} role={r} />
            ))}
          </ul>
        ) : (
          <div className="job-empty">
            <h3 className="sub sub--sm">No jobs match your search right now.</h3>
            <p>New roles come in every week. Send us your CV and we'll call you when the right one does.</p>
            <Button to="#join-our-team">Send us your CV</Button>
          </div>
        )}
      </Section>

      <Section className="center">
        <h2 className="section-title">An agency that's in your corner.</h2>
        <div className="narrow">
          <p>
            Most agencies will place you and move on. We stay. Your consultant is the same person from your first conversation to your
            hundredth shift — and they're reachable around the clock, not just during office hours.
          </p>
          <ul className="small" style={{ textAlign: 'left', display: 'inline-block' }}>
            <li>Competitive rates of pay — always clearly stated upfront</li>
            <li>Flexible working — full time, part time and live-in roles available</li>
            <li>Consistent, same-person consultant support throughout</li>
            <li>Help getting placement-ready if your certificates need updating</li>
            <li>24/7 team availability — we don't disappear after 5pm</li>
          </ul>
          <div>
            <Button to="#join-our-team">Apply Now</Button>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <div className="proof">
          <div>
            <h2>It's what happens when you do right by your people.</h2>
            <p className="proof__num">95%</p>
            <p>of our registered candidates have referred friends and colleagues to Smart Care. That's not a marketing claim.</p>
            <p>Not sure if you're ready to register? Give us a call. We'll tell you honestly what you need and how to get there.</p>
            <Button href={COMPANY.recruitLineHref}>Call</Button>
          </div>
        </div>
      </Section>

      <NextStep to="#join-our-team" />

      <Section tone="mist" id="join-our-team">
        <h2 className="section-title">Ready to take the next step?</h2>
        <div className="narrow center small" style={{ marginBottom: 48 }}>
          <div>
            <h4 className="sub">Join Our Team</h4>
            <p>
              <strong>Don't see the right job? Fill in the form and attach your CV.</strong>
            </p>
            <p>
              A member of the Smart Care team will be in touch to talk through the right roles for you — a real conversation, not an automated
              response.
            </p>
            <p>We aim to respond to all applications within one business day.</p>
            <p>
              <strong>Prefer to speak to someone first?</strong>
            </p>
            <p>
              Call us on <a href={COMPANY.recruitLineHref}>{COMPANY.recruitLine}</a> or email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>{' '}
              - we're happy to have an informal chat before you apply.
            </p>
          </div>
        </div>
        <ContactForm
          heading="Apply Now"
          subject="Job application (Jobs page)"
          fields={[NAME, PHONE, EMAIL, MESSAGE]}
          cvLabel="Attach Resume"
          submitLabel="Submit Application"
        />
      </Section>
    </>
  );
}
