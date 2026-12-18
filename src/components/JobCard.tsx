import { Link } from 'react-router-dom';
import { fmtJobDate, jobTags, type Role } from '../data/roles';
import { Icon } from './Icon';

/** One job in a list: where, what, pay and hours, with a link to its own page. */
export function JobCard({ role: r }: { role: Role }) {
  const to = `/jobs/${r.slug}`;
  return (
    <li className="job-card">
      <div className="job-card__body">
        <p className="job-card__loc">
          <Icon name="pin" size={16} /> {r.location}
        </p>
        <h3 className="job-card__title">
          <Link to={to}>{r.title}</Link>
        </h3>
        <p className="job-card__summary">{r.summary}</p>
        <ul className="job-tags" aria-label="Type of work">
          {jobTags(r).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div className="job-card__side">
        <p className="job-card__pay">{r.pay}</p>
        <p className="job-card__hours">{r.hours}</p>
        <p className="job-card__date">Posted {fmtJobDate(r.posted)}</p>
        <Link className="btn btn--solid job-card__btn" to={to} aria-label={`View and apply: ${r.title} in ${r.location}`}>
          View &amp; apply
        </Link>
      </div>
    </li>
  );
}
