import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth, type StaffUser } from '../auth';
import { Alert, APP_STATUSES, Badge, errorText, Field, fmtDate, Loading, statusLabel, useLoad } from '../ui';

interface Detail {
  id: string;
  reference: string;
  role_slug: string;
  role_title: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  postcode: string;
  work_types: string[];
  days: string[];
  start_availability: string;
  driving_licence: boolean;
  has_car: boolean | null;
  experience: string;
  qualifications: string[];
  dbs: string;
  right_to_work: string;
  about: string | null;
  heard: string | null;
  consent_at: string;
  job_alerts: boolean;
  cv_name: string | null;
  cv_size: number | null;
  status: string;
  assigned_to: string | null;
  rating: number | null;
  created_at: string;
  timeline: {
    id: string;
    type: string;
    from_status: string | null;
    to_status: string | null;
    note: string | null;
    created_at: string;
    actor: { full_name: string } | null;
  }[];
}

const eventText = (e: Detail['timeline'][number]) => {
  if (e.type === 'created') return 'Application received';
  if (e.type === 'status_changed') return `Status: ${statusLabel(e.from_status ?? '')} → ${statusLabel(e.to_status ?? '')}`;
  if (e.type === 'assigned') return e.note ?? 'Assignment changed';
  return 'Note';
};

export default function ApplicationDetail() {
  const { id = '' } = useParams();
  const { request, download } = useAuth();
  const navigate = useNavigate();
  const { data: a, error, loading, setData } = useLoad(() => request<Detail>(`/admin/applications/${id}`), [id]);
  const staff = useLoad(() => request<Pick<StaffUser, 'id' | 'full_name'>[]>('/admin/staff/options').catch(() => []), []);

  const [status, setStatus] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<Detail | void>, ok: string) => {
    setBusy(true);
    setMsg(null);
    try {
      const d = await fn();
      if (d) setData(d);
      setMsg({ kind: 'ok', text: ok });
    } catch (err) {
      setMsg({ kind: 'error', text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  const patch = (body: object, ok: string) =>
    run(() => request<Detail>(`/admin/applications/${id}`, { method: 'PATCH', body: JSON.stringify(body) }), ok);

  const changeStatus = (e: FormEvent) => {
    e.preventDefault();
    if (!status || status === a?.status) return;
    void patch({ status, note: statusNote.trim() || undefined }, `Status changed to ${statusLabel(status)}.`).then(() => {
      setStatus('');
      setStatusNote('');
    });
  };

  const addNote = (e: FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    void run(() => request<Detail>(`/admin/applications/${id}/notes`, { method: 'POST', body: JSON.stringify({ note: note.trim() }) }), 'Note added.').then(() =>
      setNote(''),
    );
  };

  const remove = () => {
    if (!a || !window.confirm(`Permanently delete ${a.first_name} ${a.last_name}'s application and CV? This cannot be undone.`)) return;
    void run(async () => {
      await request(`/admin/applications/${id}`, { method: 'DELETE' });
      navigate('/admin/applications', { replace: true });
    }, 'Deleted.');
  };

  if (loading && !a) return <Loading show />;
  if (!a) return <Alert>{error ?? 'Application not found.'}</Alert>;

  const yesNo = (b: boolean | null) => (b == null ? '–' : b ? 'Yes' : 'No');

  return (
    <>
      <p style={{ marginBottom: '0.75rem' }}>
        <Link to="/admin/applications">← All applications</Link>
      </p>
      <div className="adm-head">
        <div>
          <h1>{a.first_name} {a.last_name}</h1>
          <p className="adm-muted">
            {a.role_title} · {a.reference} · received {fmtDate(a.created_at, true)}
          </p>
        </div>
        <div className="adm-actions">
          <Badge value={a.status} />
          {a.cv_name && (
            <button className="adm-btn" onClick={() => download(`/admin/applications/${id}/cv`, a.cv_name!).catch((err) => setMsg({ kind: 'error', text: errorText(err) }))}>
              Download CV
            </button>
          )}
          <a className="adm-btn" href={`mailto:${a.email}`}>Email</a>
          <a className="adm-btn" href={`tel:${a.phone.replace(/\s/g, '')}`}>Call</a>
        </div>
      </div>
      {msg && <Alert kind={msg.kind}>{msg.text}</Alert>}

      <div className="adm-grid adm-grid--detail">
        <div>
          <div className="adm-card">
            <h2>About the applicant</h2>
            <dl className="adm-dl">
              <dt>Email</dt><dd>{a.email}</dd>
              <dt>Phone</dt><dd>{a.phone}</dd>
              <dt>Postcode</dt><dd>{a.postcode}</dd>
              <dt>Role</dt><dd>{a.role_slug === 'general' ? a.role_title : <a href={`/roles/${a.role_slug}`} target="_blank" rel="noreferrer">{a.role_title} ↗</a>}</dd>
              <dt>Type of work</dt><dd>{a.work_types.join(', ')}</dd>
              <dt>Days</dt><dd>{a.days.join(', ')}</dd>
              <dt>Could start</dt><dd>{a.start_availability}</dd>
              <dt>Driving licence</dt><dd>{yesNo(a.driving_licence)}{a.driving_licence ? `, car: ${yesNo(a.has_car)}` : ''}</dd>
              <dt>Experience</dt><dd>{a.experience}</dd>
              <dt>Qualifications</dt><dd>{a.qualifications.join(', ') || 'None yet'}</dd>
              <dt>DBS</dt><dd>{a.dbs}</dd>
              <dt>Right to work</dt><dd>{a.right_to_work}</dd>
              <dt>Heard about us</dt><dd>{a.heard ?? '–'}</dd>
              <dt>CV</dt><dd>{a.cv_name ? `${a.cv_name} (${Math.round((a.cv_size ?? 0) / 1024)} KB)` : 'Not attached'}</dd>
              <dt>Job alerts</dt><dd>{yesNo(a.job_alerts)}</dd>
              <dt>Consent given</dt><dd>{fmtDate(a.consent_at, true)}</dd>
            </dl>
          </div>
          {a.about && (
            <div className="adm-card">
              <h2>In their own words</h2>
              <p className="adm-pre">{a.about}</p>
            </div>
          )}
          <div className="adm-card">
            <h2>Timeline & notes</h2>
            <form onSubmit={addNote}>
              <Field label="Add a note">
                <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Called, available for interview on Tuesday" />
              </Field>
              <button className="adm-btn adm-btn--primary" disabled={busy || !note.trim()}>Add note</button>
            </form>
            <ul className="adm-timeline" style={{ marginTop: '1.25rem' }}>
              {[...a.timeline].reverse().map((e) => (
                <li key={e.id}>
                  <strong>{eventText(e)}</strong>
                  {e.note && e.type !== 'assigned' && <p>{e.note}</p>}
                  <small>{fmtDate(e.created_at, true)}{e.actor ? ` · ${e.actor.full_name}` : ''}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <form className="adm-card" onSubmit={changeStatus}>
            <h2>Move to</h2>
            <Field label="Status">
              <select value={status || a.status} onChange={(e) => setStatus(e.target.value)}>
                {APP_STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </Field>
            <Field label="Note (optional)">
              <textarea rows={2} value={statusNote} onChange={(e) => setStatusNote(e.target.value)} />
            </Field>
            <button className="adm-btn adm-btn--primary adm-btn--block" disabled={busy || !status || status === a.status}>Update status</button>
          </form>

          <div className="adm-card">
            <h2>Owner & rating</h2>
            <Field label="Assigned to">
              <select value={a.assigned_to ?? ''} onChange={(e) => void patch({ assigned_to: e.target.value || null }, 'Assignment saved.')} disabled={busy}>
                <option value="">Nobody</option>
                {(staff.data ?? []).map((s) => <option key={s.id} value={s.id}>{s.full_name}</option>)}
              </select>
            </Field>
            <Field label="Rating">
              <select value={a.rating ?? ''} onChange={(e) => void patch({ rating: e.target.value ? Number(e.target.value) : null }, 'Rating saved.')} disabled={busy}>
                <option value="">Not rated</option>
                {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{'★'.repeat(n)}</option>)}
              </select>
            </Field>
          </div>

          <div className="adm-card">
            <h2>Data protection</h2>
            <p className="adm-muted adm-small" style={{ marginBottom: '0.75rem' }}>
              Delete when the applicant asks you to, or when you no longer need to keep it. The CV file is deleted too.
            </p>
            <button className="adm-btn adm-btn--danger adm-btn--block" onClick={remove} disabled={busy}>Delete application</button>
          </div>
        </div>
      </div>
    </>
  );
}
