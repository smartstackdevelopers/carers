import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ROLES } from '../../data/roles';
import { useAuth } from '../auth';
import { Alert, APP_STATUSES, Badge, errorText, fmtDate, Loading, PageHead, Pager, useLoad, type Page } from '../ui';

export interface ApplicationRow {
  id: string;
  reference: string;
  role_slug: string;
  role_title: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  postcode: string;
  status: string;
  rating: number | null;
  cv_name: string | null;
  created_at: string;
  assignee?: { id: string; full_name: string } | null;
}

export default function Applications() {
  const { request, download } = useAuth();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [exportError, setExportError] = useState<string | null>(null);

  const query = new URLSearchParams();
  for (const k of ['status', 'role', 'q', 'from', 'to', 'offset']) {
    const v = params.get(k);
    if (v) query.set(k, v);
  }
  query.set('limit', '25');
  const qs = query.toString();

  const { data, error, loading } = useLoad(() => request<Page<ApplicationRow>>(`/admin/applications?${qs}`), [qs]);

  const setParam = (k: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    if (k !== 'offset') next.delete('offset');
    setParams(next, { replace: true });
  };

  const exportCsv = async () => {
    setExportError(null);
    const p = new URLSearchParams(qs);
    p.delete('limit');
    p.delete('offset');
    try {
      await download(`/admin/applications/export.csv?${p}`, 'applications.csv');
    } catch (err) {
      setExportError(errorText(err));
    }
  };

  return (
    <>
      <PageHead
        title="Applications"
        sub="Everyone who has applied through the website."
        actions={<button className="adm-btn" onClick={exportCsv}>Export CSV</button>}
      />
      <Alert>{error ?? exportError}</Alert>

      <form
        className="adm-filters"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setParam('q', q.trim());
        }}
      >
        <input type="search" placeholder="Search name, email, phone, postcode or reference" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search applications" />
        <select value={params.get('status') ?? ''} onChange={(e) => setParam('status', e.target.value)} aria-label="Status">
          <option value="">All statuses</option>
          {APP_STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <select value={params.get('role') ?? ''} onChange={(e) => setParam('role', e.target.value)} aria-label="Role">
          <option value="">All roles</option>
          <option value="general">General application</option>
          {ROLES.map((r) => <option key={r.slug} value={r.slug}>{r.title}</option>)}
        </select>
        <input type="date" value={params.get('from') ?? ''} onChange={(e) => setParam('from', e.target.value)} aria-label="From date" />
        <input type="date" value={params.get('to') ?? ''} onChange={(e) => setParam('to', e.target.value)} aria-label="To date" />
        <button className="adm-btn adm-btn--primary">Search</button>
        {[...params.keys()].length > 0 && (
          <button type="button" className="adm-btn adm-btn--ghost" onClick={() => { setQ(''); setParams({}, { replace: true }); }}>
            Clear
          </button>
        )}
      </form>

      <Loading show={loading && !data} />
      {data && (
        <>
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Role</th>
                  <th>Contact</th>
                  <th>Status</th>
                  <th>Assigned</th>
                  <th>Received</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <Link to={`/admin/applications/${a.id}`}>{a.first_name} {a.last_name}</Link>
                      <small>{a.reference}{a.cv_name ? ' · CV' : ''}{a.rating ? ` · ${'★'.repeat(a.rating)}` : ''}</small>
                    </td>
                    <td>{a.role_title}</td>
                    <td>{a.email}<small>{a.phone} · {a.postcode}</small></td>
                    <td><Badge value={a.status} /></td>
                    <td>{a.assignee?.full_name ?? <span className="adm-muted">–</span>}</td>
                    <td>{fmtDate(a.created_at, true)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!data.data.length && <p className="adm-empty">No applications match these filters.</p>}
          </div>
          <Pager page={data} onOffset={(o) => setParam('offset', String(o))} />
        </>
      )}
    </>
  );
}
