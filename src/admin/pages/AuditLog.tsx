import { useState } from 'react';
import { useAuth } from '../auth';
import { Alert, fmtDate, Loading, PageHead, Pager, useLoad, type Page } from '../ui';

interface Log {
  id: string;
  actor_email: string | null;
  action: string;
  entity: string;
  entity_id: string | null;
  created_at: string;
}

const ENTITIES = ['application', 'vacancy', 'contact_message', 'job_alert_subscription', 'faq', 'testimonial', 'setting', 'staff_user'];

export default function AuditLog() {
  const { request } = useAuth();
  const [entity, setEntity] = useState('');
  const [offset, setOffset] = useState(0);
  const qs = new URLSearchParams({ limit: '50', offset: String(offset), ...(entity ? { entity } : {}) }).toString();
  const { data, error, loading } = useLoad(() => request<Page<Log>>(`/admin/audit-log?${qs}`), [qs]);

  return (
    <>
      <PageHead title="Audit log" sub="Who did what in the staff dashboard, including every CV download." />
      <Alert>{error}</Alert>
      <div className="adm-filters">
        <select value={entity} onChange={(e) => { setOffset(0); setEntity(e.target.value); }} aria-label="Area">
          <option value="">Everything</option>
          {ENTITIES.map((e) => <option key={e} value={e}>{e.replace(/_/g, ' ')}</option>)}
        </select>
      </div>
      <Loading show={loading && !data} />
      {data && (
        <>
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead><tr><th>When</th><th>Who</th><th>Action</th><th>What</th></tr></thead>
              <tbody>
                {data.data.map((l) => (
                  <tr key={l.id}>
                    <td>{fmtDate(l.created_at, true)}</td>
                    <td>{l.actor_email ?? 'System'}</td>
                    <td>{l.action.replace(/_/g, ' ')}</td>
                    <td>{l.entity.replace(/_/g, ' ')}{l.entity_id && <small>{l.entity_id}</small>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!data.data.length && <p className="adm-empty">Nothing recorded yet.</p>}
          </div>
          <Pager page={data} onOffset={setOffset} />
        </>
      )}
    </>
  );
}
