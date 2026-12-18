import { useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '../auth';
import { Alert, errorText, Field, Loading, PageHead } from '../ui';
import { HomeVideoCard } from './HomeVideoCard';

interface Company {
  name: string;
  short: string;
  phone: string;
  phoneHref: string;
  email: string;
  address: string[];
  hours: [string, string][];
}
interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export default function Settings() {
  const { request } = useAuth();
  const [company, setCompany] = useState<Company | null>(null);
  const [stats, setStats] = useState<Stat[]>([]);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);

  useEffect(() => {
    request<{ company?: Company; stats?: Stat[] }>('/admin/settings')
      .then((s) => {
        setCompany(s.company ?? { name: '', short: '', phone: '', phoneHref: '', email: '', address: [], hours: [] });
        setStats(s.stats ?? []);
      })
      .catch((err) => setMsg({ kind: 'error', text: errorText(err) }));
  }, [request]);

  const save = async (path: string, body: object) => {
    setMsg(null);
    try {
      await request(path, { method: 'PUT', body: JSON.stringify(body) });
      setMsg({ kind: 'ok', text: 'Saved. The website shows it on the next page load.' });
    } catch (err) {
      setMsg({ kind: 'error', text: errorText(err) });
    }
  };

  const saveCompany = (e: FormEvent) => {
    e.preventDefault();
    if (!company) return;
    const digits = company.phone.replace(/[^\d+]/g, '').replace(/^0/, '+44');
    void save('/admin/settings/company', {
      ...company,
      phoneHref: `tel:${digits}`,
      address: company.address.map((s) => s.trim()).filter(Boolean),
      hours: company.hours.filter(([d, h]) => d.trim() && h.trim()),
    });
  };

  if (!company) return msg ? <Alert>{msg.text}</Alert> : <Loading show />;

  const setHour = (i: number, j: 0 | 1, v: string) =>
    setCompany({ ...company, hours: company.hours.map((h, k) => (k === i ? ((j === 0 ? [v, h[1]] : [h[0], v]) as [string, string]) : h)) });

  return (
    <>
      <PageHead title="Website settings" sub="The home page video, contact details, opening hours and the numbers shown on the website." />
      <HomeVideoCard />
      {msg && <Alert kind={msg.kind}>{msg.text}</Alert>}
      <div className="adm-grid adm-grid--2">
        <form className="adm-card" onSubmit={saveCompany}>
          <h2>Company details</h2>
          <div className="adm-row">
            <Field label="Company name"><input required value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} /></Field>
            <Field label="Short name"><input required value={company.short} onChange={(e) => setCompany({ ...company, short: e.target.value })} /></Field>
            <Field label="Recruitment phone"><input required value={company.phone} onChange={(e) => setCompany({ ...company, phone: e.target.value })} /></Field>
            <Field label="Recruitment email"><input type="email" required value={company.email} onChange={(e) => setCompany({ ...company, email: e.target.value })} /></Field>
          </div>
          <Field label="Address" hint="One line per row">
            <textarea rows={4} value={company.address.join('\n')} onChange={(e) => setCompany({ ...company, address: e.target.value.split('\n') })} />
          </Field>
          <div className="adm-field">
            <span>Opening hours</span>
            {company.hours.map(([d, h], i) => (
              <div key={i} className="adm-actions" style={{ flexWrap: 'nowrap' }}>
                <input value={d} onChange={(e) => setHour(i, 0, e.target.value)} aria-label="Days" />
                <input value={h} onChange={(e) => setHour(i, 1, e.target.value)} aria-label="Hours" />
                <button type="button" className="adm-btn adm-btn--small adm-btn--danger" onClick={() => setCompany({ ...company, hours: company.hours.filter((_, k) => k !== i) })} aria-label="Remove row">✕</button>
              </div>
            ))}
            <button type="button" className="adm-btn adm-btn--small" style={{ alignSelf: 'flex-start' }} onClick={() => setCompany({ ...company, hours: [...company.hours, ['', '']] })}>
              Add row
            </button>
          </div>
          <button className="adm-btn adm-btn--primary">Save company details</button>
        </form>

        <form
          className="adm-card"
          onSubmit={(e) => {
            e.preventDefault();
            void save('/admin/settings/stats', { items: stats });
          }}
        >
          <h2>Numbers on the home page</h2>
          {stats.map((s, i) => (
            <div key={i} className="adm-row" style={{ gridTemplateColumns: '90px 70px 1fr auto', alignItems: 'end' }}>
              <Field label="Number"><input type="number" required value={s.value} onChange={(e) => setStats(stats.map((x, k) => (k === i ? { ...x, value: Number(e.target.value) } : x)))} /></Field>
              <Field label="After"><input maxLength={10} value={s.suffix} onChange={(e) => setStats(stats.map((x, k) => (k === i ? { ...x, suffix: e.target.value } : x)))} placeholder="%" /></Field>
              <Field label="Label"><input required maxLength={80} value={s.label} onChange={(e) => setStats(stats.map((x, k) => (k === i ? { ...x, label: e.target.value } : x)))} /></Field>
              <button type="button" className="adm-btn adm-btn--small adm-btn--danger" style={{ marginBottom: '0.9rem' }} onClick={() => setStats(stats.filter((_, k) => k !== i))} aria-label="Remove">✕</button>
            </div>
          ))}
          <div className="adm-actions">
            {stats.length < 8 && (
              <button type="button" className="adm-btn" onClick={() => setStats([...stats, { value: 0, suffix: '', label: '' }])}>Add number</button>
            )}
            <button className="adm-btn adm-btn--primary">Save numbers</button>
          </div>
        </form>
      </div>
    </>
  );
}
