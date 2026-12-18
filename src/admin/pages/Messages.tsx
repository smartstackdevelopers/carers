import { useState } from 'react';
import { useAuth } from '../auth';
import { Alert, Badge, errorText, Field, fmtDate, Loading, PageHead, Pager, useLoad, type Page } from '../ui';

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: string;
  staff_note: string | null;
  cv_name: string | null;
  cv_size: number | null;
  created_at: string;
}

const STATUSES: [string, string][] = [
  ['new', 'New'],
  ['in_progress', 'In progress'],
  ['replied', 'Replied'],
  ['closed', 'Closed'],
];
const label = (s: string) => STATUSES.find(([v]) => v === s)?.[1] ?? s;

export default function Messages() {
  const { request, download } = useAuth();
  const [status, setStatus] = useState('');
  const [offset, setOffset] = useState(0);
  const [open, setOpen] = useState<Message | null>(null);
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  const qs = new URLSearchParams({ limit: '25', offset: String(offset), ...(status ? { status } : {}) }).toString();
  const { data, error, loading, reload } = useLoad(() => request<Page<Message>>(`/admin/messages?${qs}`), [qs]);

  const select = (m: Message) => {
    setOpen(m);
    setNote(m.staff_note ?? '');
  };

  const update = async (body: object) => {
    if (!open) return;
    setMsg(null);
    try {
      const m = await request<Message>(`/admin/messages/${open.id}`, { method: 'PATCH', body: JSON.stringify(body) });
      setOpen(m);
      await reload();
    } catch (err) {
      setMsg(errorText(err));
    }
  };

  const remove = async () => {
    if (!open || !window.confirm(`Delete the message from ${open.name}? This cannot be undone.`)) return;
    try {
      await request(`/admin/messages/${open.id}`, { method: 'DELETE' });
      setOpen(null);
      await reload();
    } catch (err) {
      setMsg(errorText(err));
    }
  };

  return (
    <>
      <PageHead title="Messages" sub="Sent through the website's forms: contact, job applications, training applications and account requests." />
      <Alert>{error ?? msg}</Alert>
      <div className="adm-filters">
        <select value={status} onChange={(e) => { setOffset(0); setStatus(e.target.value); }} aria-label="Status">
          <option value="">All messages</option>
          {STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <Loading show={loading && !data} />
      {data && (
        <div className="adm-grid adm-grid--detail">
          <div>
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr><th>From</th><th>Message</th><th>Status</th><th>Received</th></tr>
                </thead>
                <tbody>
                  {data.data.map((m) => (
                    <tr key={m.id} onClick={() => select(m)} style={{ cursor: 'pointer', background: open?.id === m.id ? '#f3f7f4' : undefined }}>
                      <td><button className="adm-link" onClick={() => select(m)}>{m.name}</button><small>{m.email}</small></td>
                      <td>
                        {m.message.length > 90 ? `${m.message.slice(0, 90)}…` : m.message}
                        {m.cv_name && <small>CV attached</small>}
                      </td>
                      <td><Badge value={m.status} label={label(m.status)} /></td>
                      <td>{fmtDate(m.created_at, true)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!data.data.length && <p className="adm-empty">No messages.</p>}
            </div>
            <Pager page={data} onOffset={setOffset} />
          </div>
          <div className="adm-card">
            {!open ? (
              <p className="adm-muted">Choose a message to read it.</p>
            ) : (
              <>
                <h2>{open.name}</h2>
                <p className="adm-muted adm-small" style={{ marginBottom: '0.75rem' }}>
                  {fmtDate(open.created_at, true)}
                </p>
                <dl className="adm-dl" style={{ marginBottom: '1rem' }}>
                  <dt>Email</dt><dd><a href={`mailto:${open.email}?subject=${encodeURIComponent('Your message to Smart Care')}`}>{open.email}</a></dd>
                  <dt>Phone</dt><dd>{open.phone ? <a href={`tel:${open.phone.replace(/\s/g, '')}`}>{open.phone}</a> : '–'}</dd>
                  <dt>CV</dt>
                  <dd>
                    {open.cv_name ? (
                      <button
                        className="adm-link"
                        onClick={() => download(`/admin/messages/${open.id}/cv`, open.cv_name ?? 'cv').catch((err) => setMsg(errorText(err)))}
                      >
                        {open.cv_name}
                      </button>
                    ) : (
                      '–'
                    )}
                  </dd>
                </dl>
                <p className="adm-pre" style={{ marginBottom: '1rem' }}>{open.message}</p>
                <Field label="Status">
                  <select value={open.status} onChange={(e) => void update({ status: e.target.value })}>
                    {STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </Field>
                <Field label="Staff note">
                  <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
                </Field>
                <div className="adm-actions">
                  <button className="adm-btn adm-btn--primary" onClick={() => void update({ staff_note: note })}>Save note</button>
                  <button className="adm-btn adm-btn--danger" onClick={remove}>Delete</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
