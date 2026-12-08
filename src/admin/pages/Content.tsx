import { useState, type FormEvent } from 'react';
import { useAuth } from '../auth';
import { Alert, errorText, Field, Loading, PageHead, useLoad } from '../ui';

interface Faq {
  id: string;
  q: string;
  a: string;
  sort_order: number;
  published: boolean;
}
interface Story {
  id: string;
  quote: string;
  name: string;
  role: string;
  color: string;
  sort_order: number;
  published: boolean;
}

/** Generic list editor: one card per item, plus an "add" form. */
function Editor<T extends { id: string; sort_order: number; published: boolean }>({
  title,
  path,
  blank,
  fields,
  summary,
}: {
  title: string;
  path: string;
  blank: Omit<T, 'id' | 'sort_order' | 'published'>;
  fields: (item: Partial<T>, set: (k: keyof T, v: string) => void) => React.ReactNode;
  summary: (item: T) => React.ReactNode;
}) {
  const { request } = useAuth();
  const { data, error, loading, reload } = useLoad(() => request<T[]>(path), [path]);
  const [editing, setEditing] = useState<Partial<T> | null>(null);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);

  const act = async (fn: () => Promise<unknown>, ok: string) => {
    setMsg(null);
    try {
      await fn();
      await reload();
      setMsg({ kind: 'ok', text: ok });
      return true;
    } catch (err) {
      setMsg({ kind: 'error', text: errorText(err) });
      return false;
    }
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const { id, ...rest } = editing;
    const body = Object.fromEntries(Object.entries(rest).filter(([k]) => !['created_at', 'updated_at'].includes(k)));
    const ok = await act(
      () => request(id ? `${path}/${id}` : path, { method: id ? 'PATCH' : 'POST', body: JSON.stringify(body) }),
      'Saved. The website shows it on the next page load.',
    );
    if (ok) setEditing(null);
  };

  const move = (item: T, dir: -1 | 1) => {
    const list = data ?? [];
    const i = list.findIndex((x) => x.id === item.id);
    const other = list[i + dir];
    if (!other) return;
    void act(async () => {
      await request(`${path}/${item.id}`, { method: 'PATCH', body: JSON.stringify({ sort_order: i + dir }) });
      await request(`${path}/${other.id}`, { method: 'PATCH', body: JSON.stringify({ sort_order: i }) });
    }, 'Order saved.');
  };

  const set = (k: keyof T, v: string | boolean) => setEditing((p) => ({ ...p, [k]: v }) as Partial<T>);

  return (
    <div className="adm-card">
      <div className="adm-head" style={{ marginBottom: '1rem' }}>
        <h2 style={{ margin: 0 }}>{title}</h2>
        <button className="adm-btn adm-btn--primary adm-btn--small" onClick={() => setEditing({ ...blank } as Partial<T>)}>Add</button>
      </div>
      <Alert>{error}</Alert>
      {msg && <Alert kind={msg.kind}>{msg.text}</Alert>}
      {editing && (
        <form onSubmit={save} className="adm-card" style={{ background: '#faf9f6', marginBottom: '1rem' }}>
          {fields(editing, set)}
          <label className="adm-check">
            <input type="checkbox" checked={editing.published ?? true} onChange={(e) => set('published', e.target.checked)} />
            Show on the website
          </label>
          <div className="adm-actions">
            <button className="adm-btn adm-btn--primary">Save</button>
            <button type="button" className="adm-btn adm-btn--ghost" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}
      <Loading show={loading && !data} />
      <div className="adm-timeline" style={{ gap: '0.9rem' }}>
        {(data ?? []).map((item, i, list) => (
          <div key={item.id} style={{ borderBottom: '1px solid #f0ece5', paddingBottom: '0.9rem', opacity: item.published ? 1 : 0.55 }}>
            {summary(item)}
            {!item.published && <small className="adm-muted">Hidden from the website</small>}
            <div className="adm-actions" style={{ marginTop: '0.5rem' }}>
              <button className="adm-btn adm-btn--small" onClick={() => setEditing(item)}>Edit</button>
              <button className="adm-btn adm-btn--small" disabled={i === 0} onClick={() => move(item, -1)} aria-label="Move up">↑</button>
              <button className="adm-btn adm-btn--small" disabled={i === list.length - 1} onClick={() => move(item, 1)} aria-label="Move down">↓</button>
              <button
                className="adm-btn adm-btn--small adm-btn--danger"
                onClick={() => window.confirm('Delete this item?') && void act(() => request(`${path}/${item.id}`, { method: 'DELETE' }), 'Deleted.')}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Content() {
  return (
    <>
      <PageHead title="FAQs & stories" sub="Questions and staff stories shown on the website." />
      <div className="adm-grid adm-grid--2">
        <Editor<Faq>
          title="Frequently asked questions"
          path="/admin/faqs"
          blank={{ q: '', a: '' }}
          summary={(f) => (
            <>
              <strong>{f.q}</strong>
              <p className="adm-muted adm-small">{f.a}</p>
            </>
          )}
          fields={(f, set) => (
            <>
              <Field label="Question"><input required minLength={3} maxLength={300} value={f.q ?? ''} onChange={(e) => set('q', e.target.value)} /></Field>
              <Field label="Answer"><textarea required minLength={3} maxLength={4000} rows={4} value={f.a ?? ''} onChange={(e) => set('a', e.target.value)} /></Field>
            </>
          )}
        />
        <Editor<Story>
          title="Staff stories (testimonials)"
          path="/admin/testimonials"
          blank={{ quote: '', name: '', role: '', color: 'var(--indigo)' }}
          summary={(t) => (
            <>
              <p>“{t.quote}”</p>
              <small className="adm-muted">{t.name}, {t.role}</small>
            </>
          )}
          fields={(t, set) => (
            <>
              <Field label="Quote"><textarea required minLength={10} maxLength={1000} rows={3} value={t.quote ?? ''} onChange={(e) => set('quote', e.target.value)} /></Field>
              <div className="adm-row">
                <Field label="Name"><input required minLength={2} maxLength={80} value={t.name ?? ''} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Amara O." /></Field>
                <Field label="Role"><input required minLength={2} maxLength={120} value={t.role ?? ''} onChange={(e) => set('role', e.target.value)} placeholder="Senior Carer, 2 years" /></Field>
              </div>
            </>
          )}
        />
      </div>
    </>
  );
}
