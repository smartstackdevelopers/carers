import { useState } from 'react';
import { useAuth } from '../auth';
import { Alert, Badge, errorText, fmtDate, Loading, PageHead, Pager, useLoad, type Page } from '../ui';

interface Subscriber {
  id: string;
  email: string;
  first_name: string | null;
  postcode: string | null;
  active: boolean;
  source: string;
  created_at: string;
}

export default function Subscribers() {
  const { request } = useAuth();
  const [active, setActive] = useState('true');
  const [q, setQ] = useState('');
  const [search, setSearch] = useState('');
  const [offset, setOffset] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);

  const qs = new URLSearchParams({ limit: '50', offset: String(offset), ...(active ? { active } : {}), ...(search ? { q: search } : {}) }).toString();
  const { data, error, loading, reload } = useLoad(() => request<Page<Subscriber>>(`/admin/subscribers?${qs}`), [qs]);

  const remove = async (s: Subscriber) => {
    if (!window.confirm(`Delete ${s.email} from job alerts?`)) return;
    try {
      await request(`/admin/subscribers/${s.id}`, { method: 'DELETE' });
      await reload();
    } catch (err) {
      setMsg(errorText(err));
    }
  };

  return (
    <>
      <PageHead title="Job alert subscribers" sub="People who asked to hear about new roles near them." />
      <Alert>{error ?? msg}</Alert>
      <form className="adm-filters" role="search" onSubmit={(e) => { e.preventDefault(); setOffset(0); setSearch(q.trim()); }}>
        <input type="search" placeholder="Search email or postcode" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search subscribers" />
        <select value={active} onChange={(e) => { setOffset(0); setActive(e.target.value); }} aria-label="Subscription">
          <option value="true">Subscribed</option>
          <option value="false">Unsubscribed</option>
          <option value="">All</option>
        </select>
        <button className="adm-btn adm-btn--primary">Search</button>
      </form>
      <Loading show={loading && !data} />
      {data && (
        <>
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr><th>Email</th><th>Postcode</th><th>Status</th><th>Signed up</th><th></th></tr>
              </thead>
              <tbody>
                {data.data.map((s) => (
                  <tr key={s.id}>
                    <td>{s.email}{s.first_name && <small>{s.first_name}</small>}</td>
                    <td>{s.postcode ?? '–'}</td>
                    <td><Badge value={s.active ? 'active' : 'inactive'} label={s.active ? 'Subscribed' : 'Unsubscribed'} /></td>
                    <td>{fmtDate(s.created_at)}<small>via {s.source}</small></td>
                    <td><button className="adm-btn adm-btn--small adm-btn--danger" onClick={() => remove(s)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!data.data.length && <p className="adm-empty">Nobody here yet.</p>}
          </div>
          <Pager page={data} onOffset={setOffset} />
        </>
      )}
    </>
  );
}
