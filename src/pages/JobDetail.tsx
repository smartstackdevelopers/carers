import { Link, useParams } from 'react-router-dom';
import { ContactForm, EMAIL, MESSAGE, NAME, PHONE } from '../components/ContactForm';
import { Icon, type IconName } from '../components/Icon';
import { JobCard } from '../components/JobCard';
import { Button, Section, usePageTitle } from '../components/ui';
import { fmtJobDate, ROLES, type Role } from '../data/roles';
import { COMPANY } from '../data/site';

const EMPLOYMENT: Record<string, string> = {
  'Full-time': 'FULL_TIME',
  'Part-time': 'PART_TIME',
  'Live-in': 'FULL_TIME',
  Nights: 'OTHER',
  Weekends: 'PART_TIME',
  Flexible: 'OTHER',
};

/** Google for Jobs listing data (schema.org JobPosting). */
function jobPosting(r: Role) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: r.title,
    description: [r.about, ...r.responsibilities, ...r.requirements].join('\n'),
    datePosted: r.posted,
    ...(r.closing ? { validThrough: `${r.closing}T23:59:59` } : {}),
    employmentType: [...new Set(r.types.map((t) => EMPLOYMENT[t] ?? 'OTHER'))],
    hiringOrganization: { '@type': 'Organization', name: COMPANY.name },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: r.location, addressCountry: 'GB' } },
  };
  // "<" is escaped so text from the dashboard can never close the script tag.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <>
      <h2 className="job-h2">{title}</h2>
      <ul className="job-ticks">
        {items.map((s) => (
          <li key={s}>
            <Icon name="check" size={18} />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function JobDetail() {
  const { slug } = useParams();
  const role = ROLES.find((r) => r.slug === slug);
  usePageTitle(role ? `${role.title} in ${role.location}` : 'Job not found');

  if (!role)
    return (
      <Section className="account">
        <h1 className="h1">This job is no longer open</h1>
        <p className="account__intro">It may have been filled, or the link may be incomplete. Have a look at the jobs we're hiring for now.</p>
        <Button to="/jobs">See all open jobs</Button>
      </Section>
    );

  const facts: [IconName, string, string][] = [
    ['pin', 'Location', role.location],
    ['pound', 'Pay', role.pay],
    ['clock', 'Hours', role.hours],
    ['briefcase', 'Type of work', role.types.join(', ')],
    ['user', 'Experience', role.experience],
    ['car', 'Driver', role.driver === 'Required' ? 'Must be a driver' : role.driver === 'Preferred' ? 'Driver preferred' : 'Not needed'],
    ['calendar', 'Posted', fmtJobDate(role.posted)],
    ...(role.closing ? ([['calendar', 'Closing date', fmtJobDate(role.closing)]] as [IconName, string, string][]) : []),
  ];
  const others = [...ROLES.filter((r) => r.slug !== role.slug && r.title === role.title), ...ROLES.filter((r) => r.title !== role.title)].slice(0, 3);

  return (
    <>
      <section className="job-hero">
        <div className="container">
          <Link to="/jobs#openings" className="job-back">
            <Icon name="arrow" size={18} className="flip" /> All jobs
          </Link>
          <p className="job-hero__loc">
            <Icon name="pin" size={18} /> {role.location}
          </p>
          <h1 className="h1 job-hero__title">{role.title}</h1>
          <ul className="job-hero__facts">
            <li>
              <Icon name="pound" size={18} /> {role.pay}
            </li>
            <li>
              <Icon name="clock" size={18} /> {role.hours}
            </li>
            <li>
              <Icon name="briefcase" size={18} /> {role.types.join(' · ')}
            </li>
            {role.driver === 'Required' && (
              <li>
                <Icon name="car" size={18} /> Must be a driver
              </li>
            )}
          </ul>
          <div className="job-hero__actions">
            <Button to="#apply" solid>
              Apply for this job
            </Button>
            <Button href={COMPANY.recruitLineHref}>Call {COMPANY.recruitLine}</Button>
          </div>
        </div>
      </section>

      <Section>
        <div className="job-layout">
          <article className="job-body">
            <h2 className="job-h2">About the role</h2>
            {role.about.split(/\n{2,}/).map((p) => (
              <p key={p}>{p}</p>
            ))}
            <List title="What you'll do" items={role.responsibilities} />
            <List title="What we need from you" items={role.requirements} />
            <List title="Nice to have" items={role.niceToHave} />
            <List title="What you get" items={role.perks} />
            <p className="job-body__more">
              Missing a certificate or your DBS? <Link to="/how-to-apply">See what we need from you — and why</Link>, or complete missing
              training through our <Link to="/professional-development">training platform</Link>.
            </p>
          </article>

          <aside className="job-summary" aria-label="Job summary">
            <h2>Job summary</h2>
            <dl>
              {facts.map(([icon, label, value]) => (
                <div key={label}>
                  <dt>
                    <Icon name={icon} size={18} /> {label}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <Button to="#apply" solid className="btn--wide">
              Apply for this job
            </Button>
            <p className="job-summary__help">
              Questions? Call <a href={COMPANY.recruitLineHref}>{COMPANY.recruitLine}</a> or email{' '}
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
          </aside>
        </div>
      </Section>

      <Section tone="mist" id="apply">
        <h2 className="section-title">Apply for this job</h2>
        <div className="narrow center small" style={{ marginBottom: 40 }}>
          <p>
            <strong>Fill in the form and attach your CV.</strong>
          </p>
          <p>A member of the Smart Care team will be in touch to talk it through — we aim to respond to all applications within one business day.</p>
        </div>
        <ContactForm
          heading={`${role.title} – ${role.location}`}
          subject={`Job application: ${role.title} – ${role.location} (/jobs/${role.slug})`}
          fields={[NAME, PHONE, EMAIL, MESSAGE]}
          cvLabel="Attach Resume"
          submitLabel="Submit Application"
        />
      </Section>

      {others.length > 0 && (
        <Section>
          <h2 className="section-title">Other jobs you might like</h2>
          <ul className="job-list">
            {others.map((r) => (
              <JobCard key={r.slug} role={r} />
            ))}
          </ul>
          <div className="center" style={{ marginTop: 48 }}>
            <Button to="/jobs#openings">See all jobs</Button>
          </div>
        </Section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jobPosting(role) }} />
    </>
  );
}
