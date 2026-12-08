import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../auth';
import { Alert, cleanLines, errorText, Field, LinesField, Loading } from '../ui';

const CATEGORIES = ['Care & Support', 'Senior & Specialist', 'Office & Management'];
const JOB_TYPES = ['Full-time', 'Part-time', 'Live-in', 'Nights', 'Weekends', 'Flexible'];
const EXPERIENCE = ['No experience needed', 'Some experience', 'Experienced'];
const DRIVER = ['Required', 'Preferred', 'Not required'];
const ACCENTS: [string, string][] = [
  ['var(--indigo)', 'Indigo'],
  ['var(--teal)', 'Teal'],
  ['var(--magenta)', 'Magenta'],
  ['var(--orange)', 'Orange'],
  ['var(--sky)', 'Sky'],
  ['var(--yellow)', 'Yellow'],
];

interface Form {
  slug: string;
  title: string;
  category: string;
  location: string;
  types: string[];
  pay: string;
  hours: string;
  experience: string;
  driver: string;
  posted: string;
  closing: string;
  accent: string;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  perks: string[];
  status: 'draft' | 'published' | 'closed';
}

const EMPTY: Form = {
  slug: '',
  title: '',
  category: CATEGORIES[0],
  location: '',
  types: [],
  pay: '',
  hours: '',
  experience: EXPERIENCE[0],
  driver: DRIVER[1],
  posted: new Date().toISOString().slice(0, 10),
  closing: '',
  accent: ACCENTS[0][0],
  summary: '',
  about: '',
  responsibilities: [],
  requirements: [],
  niceToHave: [],
  perks: [],
  status: 'draft',
};

export default function VacancyEdit() {
  const { id } = useParams();
  const isNew = !id;
  const { request } = useAuth();
  const navigate = useNavigate();
  const [f, setF] = useState<Form>(EMPTY);
  const [loading, setLoading] = useState(!isNew);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (isNew) return;
    request<Form & { closing: string | null }>(`/admin/vacancies/${id}`)
      .then((v) => {
        // Keep only the editable fields (the API rejects unknown ones such as id or created_at).
        const picked = Object.fromEntries(Object.keys(EMPTY).map((k) => [k, v[k as keyof Form] ?? EMPTY[k as keyof Form]])) as unknown as Form;
        setF({ ...picked, closing: v.closing ?? '' });
      })
      .catch((err) => setMsg({ kind: 'error', text: errorText(err) }))
      .finally(() => setLoading(false));
  }, [id, isNew, request]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!f.types.length) return setMsg({ kind: 'error', text: 'Choose at least one type of work.' });
    setBusy(true);
    setMsg(null);
    const body = {
      ...f,
      slug: f.slug.trim() || undefined,
      closing: f.closing || null,
      responsibilities: cleanLines(f.responsibilities),
      requirements: cleanLines(f.requirements),
      niceToHave: cleanLines(f.niceToHave),
      perks: cleanLines(f.perks),
    };
    if (isNew && !body.closing) delete (body as Partial<typeof body>).closing;
    try {
      const saved = await request<{ id: string; slug: string }>(isNew ? '/admin/vacancies' : `/admin/vacancies/${id}`, {
        method: isNew ? 'POST' : 'PATCH',
        body: JSON.stringify(body),
      });
      if (isNew) navigate(`/admin/vacancies/${saved.id}`, { replace: true });
      else setF((p) => ({ ...p, slug: saved.slug }));
      setMsg({ kind: 'ok', text: 'Saved.' });
    } catch (err) {
      setMsg({ kind: 'error', text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loading show />;

  return (
    <form onSubmit={save}>
      <p style={{ marginBottom: '0.75rem' }}>
        <Link to="/admin/vacancies">← All vacancies</Link>
      </p>
      <div className="adm-head">
        <h1>{isNew ? 'New vacancy' : f.title || 'Edit vacancy'}</h1>
        <div className="adm-actions">
          {!isNew && f.status === 'published' && (
            <a className="adm-btn" href={`/roles/${f.slug}`} target="_blank" rel="noreferrer">View on website ↗</a>
          )}
          <button className="adm-btn adm-btn--primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        </div>
      </div>
      {msg && <Alert kind={msg.kind}>{msg.text}</Alert>}

      <div className="adm-grid adm-grid--detail">
        <div>
          <div className="adm-card">
            <h2>The role</h2>
            <Field label="Job title"><input required minLength={3} maxLength={120} value={f.title} onChange={(e) => set('title', e.target.value)} /></Field>
            <Field label="Short summary" hint="Shown on role cards (10–400 characters).">
              <textarea required minLength={10} maxLength={400} rows={2} value={f.summary} onChange={(e) => set('summary', e.target.value)} />
            </Field>
            <Field label="About the role"><textarea required minLength={10} maxLength={4000} rows={5} value={f.about} onChange={(e) => set('about', e.target.value)} /></Field>
            <LinesField label="Responsibilities" value={f.responsibilities} onChange={(v) => set('responsibilities', v)} />
            <LinesField label="Requirements" value={f.requirements} onChange={(v) => set('requirements', v)} />
            <LinesField label="Nice to have" value={f.niceToHave} onChange={(v) => set('niceToHave', v)} />
            <LinesField label="Perks" value={f.perks} onChange={(v) => set('perks', v)} />
          </div>
        </div>
        <div>
          <div className="adm-card">
            <h2>Publishing</h2>
            <Field label="Status">
              <select value={f.status} onChange={(e) => set('status', e.target.value as Form['status'])}>
                <option value="draft">Draft (not on website)</option>
                <option value="published">Published</option>
                <option value="closed">Closed</option>
              </select>
            </Field>
            <div className="adm-row">
              <Field label="Posted"><input type="date" required value={f.posted} onChange={(e) => set('posted', e.target.value)} /></Field>
              <Field label="Closing date"><input type="date" value={f.closing} onChange={(e) => set('closing', e.target.value)} /></Field>
            </div>
            <Field label="Web address" hint={`/roles/${f.slug || 'made-from-the-title'}`}>
              <input value={f.slug} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="made from the title" onChange={(e) => set('slug', e.target.value.toLowerCase())} />
            </Field>
          </div>
          <div className="adm-card">
            <h2>Details</h2>
            <Field label="Category">
              <select value={f.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
            </Field>
            <Field label="Location"><input required value={f.location} onChange={(e) => set('location', e.target.value)} placeholder="e.g. Birmingham" /></Field>
            <Field label="Pay"><input required value={f.pay} onChange={(e) => set('pay', e.target.value)} placeholder="£12.75 – £13.60 per hour" /></Field>
            <Field label="Hours"><input required value={f.hours} onChange={(e) => set('hours', e.target.value)} placeholder="16 – 40 hours a week" /></Field>
            <fieldset className="adm-field" style={{ border: 0, padding: 0 }}>
              <span>Type of work</span>
              {JOB_TYPES.map((t) => (
                <label key={t} className="adm-check" style={{ marginBottom: 0 }}>
                  <input type="checkbox" checked={f.types.includes(t)} onChange={() => set('types', f.types.includes(t) ? f.types.filter((x) => x !== t) : [...f.types, t])} />
                  {t}
                </label>
              ))}
            </fieldset>
            <Field label="Experience">
              <select value={f.experience} onChange={(e) => set('experience', e.target.value)}>{EXPERIENCE.map((c) => <option key={c}>{c}</option>)}</select>
            </Field>
            <Field label="Driver">
              <select value={f.driver} onChange={(e) => set('driver', e.target.value)}>{DRIVER.map((c) => <option key={c}>{c}</option>)}</select>
            </Field>
            <Field label="Card colour">
              <select value={f.accent} onChange={(e) => set('accent', e.target.value)}>{ACCENTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            </Field>
          </div>
        </div>
      </div>
    </form>
  );
}
