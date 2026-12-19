import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROLES } from '../data/roles';
import { COURSES } from '../data/courses';
import { Icon } from './Icon';

interface Entry {
  title: string;
  to: string;
  text: string;
}

const PAGES: Entry[] = [
  { title: 'Home', to: '/', text: 'social care recruitment since 1999 who are we specialist areas roles we cover mental health elderly autism' },
  { title: 'Professional Development', to: '/professional-development', text: 'training mandatory courses certificates cpd care certificate upskill learning online refresher' },
  { title: 'Cleaning Services', to: '/cleaning-services', text: 'cleaning cleaner care home domestic deep clean infection control hygiene enquiry' },
  { title: 'Contact Us', to: '/contact-us', text: 'phone email whatsapp message address hours harrow out of hours emergency cover' },
  { title: 'How to apply', to: '/how-to-apply', text: 'register apply cv dbs right to work references proof of address requirements placement' },
  { title: 'Jobs', to: '/jobs', text: 'vacancies roles hiring support worker carer nurse pay apply' },
  { title: 'Our Clients', to: '/our-clients', text: 'care employers providers staff cover app emergency nhs councils' },
  { title: 'Privacy Policy', to: '/privacy-policy', text: 'data protection gdpr cookies personal information' },
  { title: 'Modern Slavery Statement', to: '/modern-slavery-statement', text: 'modern slavery human trafficking policies due diligence' },
  { title: 'Terms and Conditions', to: '/terms-and-conditions', text: 'terms conditions' },
];

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const entries: Entry[] = [
      ...PAGES,
      ...ROLES.map((r) => ({ title: `${r.title} – ${r.location}`, to: `/jobs/${r.slug}`, text: `${r.summary} ${r.types.join(' ')} ${r.hours} ${r.pay} job vacancy` })),
      ...COURSES.map((c) => ({ title: `${c.title} course`, to: '/professional-development', text: c.text })),
    ];
    return entries.filter((e) => words.every((w) => `${e.title} ${e.text}`.toLowerCase().includes(w))).slice(0, 8);
  }, [q]);

  return (
    <div className="search-panel" role="dialog" aria-modal="true" aria-label="Search">
      <div className="search-panel__bar">
        <Icon name="search" size={24} />
        <input
          ref={input}
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search"
          aria-label="Search the site"
        />
        <button type="button" className="icon-btn" aria-label="Close search" onClick={onClose}>
          <Icon name="close" size={26} />
        </button>
      </div>
      {q.trim() && (
        <ul className="search-panel__results" aria-live="polite">
          {results.length ? (
            results.map((r) => (
              <li key={r.title}>
                <Link to={r.to} onClick={onClose}>
                  {r.title}
                </Link>
              </li>
            ))
          ) : (
            <li className="search-panel__empty">No results for “{q.trim()}”.</li>
          )}
        </ul>
      )}
    </div>
  );
}
