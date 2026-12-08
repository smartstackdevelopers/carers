import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import { Alert, Badge, errorText, fmtDate, Loading, PageHead, Pager, useLoad, type Page } from '../ui';

export interface VacancyRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  status: 'draft' | 'published' | 'closed';
  posted: string;
  closing: string | null;
  application_count: number;
}

export default function Vacancies() {
  const { request } = useAuth();
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [search, setSearch] = useState('');
  const [offset, setOffset] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);

  const qs = new URLSearchParams({ limit: '50', offset: String(offset), ...(status ? { status } : {}), ...(search ? { q: search } : {}) }).toString();
  const { data, error, loading, reload } = useLoad(() => request<Page<VacancyRow>>(`/admin/vacancies?${qs}`), [qs]);

  const act = async (fn: () => Promise<unknown>) => {
    setMsg(null);
    try {
      await fn();
      await reload();
    } catch (err) {
      setMsg(errorText(err));
    }
  };
  const setVacancyStatus = (v: VacancyRow, s: string) =>
    act(() => request(`/admin/vacancies/${v.id}`, { method: 'PATCH', body: JSON.stringify({ status: s }) }));
  const duplicate = (v: VacancyRow) => act(() => request(`/admin/vacancies/${v.id}/duplicate`, { method: 'POST' }));
  const remove = (v: VacancyRow) => {
    if (!window.confirm(`Delete "${v.title}"? Its applications are kept. To just hide it from the website, close it instead.`)) return;
    void act(() => request(`/admin/vacancies/${v.id}`, { method: 'DELETE' }));
  };

  const expired = (v: VacancyRow) => v.status === 'published' && !!v.closing && v.closing < new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHead
        title="Vacancies"
        sub="Published roles show on the website until their closing date."
        actions={<Link className="adm-btn adm-btn--primary" to="/admin/vacancies/new">Add vacancy</Link>}
      />
      <Alert>{error ?? msg}</Alert>
      <form className="adm-filters" role="search" onSubmit={(e) => { e.preventDefault(); setOffset(0); setSearch(q.trim()); }}>
        <input type="search" placeholder="Search title or location" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search vacancies" />
        <select value={status} onChange={(e) => { setOffset(0); setStatus(e.target.value); }} aria-label="Status">
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="closed">Closed</option>
        </select>
        <button className="adm-btn adm-btn--primary">Search</button>
      </form>
      <Loading show={loading && !data} />
      {data && (
        <>
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Applications</th>
                  <th>Posted</th>
                  <th>Closes</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((v) => (
                  <tr key={v.id}>
                    <td>
                      <Link to={`/admin/vacancies/${v.id}`}>{v.title}</Link>
                      <small>{v.category} · {v.location}</small>
                    </td>
                    <td>
                      <Badge value={v.status} label={v.status[0].toUpperCase() + v.status.slice(1)} />
                      {expired(v) && <small>Past closing date: hidden</small>}
                    </td>
                    <td>
                      <Link to={`/admin/applications?role=${v.slug}`}>{v.application_count}</Link>
                    </td>
                    <td>{fmtDate(v.posted)}</td>
                    <td>{fmtDate(v.closing)}</td>
                    <td>
                      <div className="adm-actions">
                        {v.status === 'published' ? (
                          <button className="adm-btn adm-btn--small" onClick={() => setVacancyStatus(v, 'closed')}>Close</button>
                        ) : (
                          <button className="adm-btn adm-btn--small" onClick={() => setVacancyStatus(v, 'published')}>Publish</button>
                        )}
                        {v.status === 'published' && (
                          <a className="adm-btn adm-btn--small" href={`/roles/${v.slug}`} target="_blank" rel="noreferrer">View ↗</a>
                        )}
                        <button className="adm-btn adm-btn--small" onClick={() => duplicate(v)}>Copy</button>
                        <button className="adm-btn adm-btn--small adm-btn--danger" onClick={() => remove(v)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!data.data.length && <p className="adm-empty">No vacancies found.</p>}
          </div>
          <Pager page={data} onOffset={setOffset} />
        </>
      )}
    </>
  );
}
