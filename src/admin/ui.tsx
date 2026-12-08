import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ApiError } from '../api';

export interface Page<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}

/** Loads data and reloads when `deps` change. */
export function useLoad<T>(load: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const loadRef = useRef(load);
  loadRef.current = load;
  const seq = useRef(0);

  const reload = useCallback(async () => {
    const n = ++seq.current;
    setLoading(true);
    try {
      const d = await loadRef.current();
      if (n === seq.current) {
        setData(d);
        setError(null);
      }
    } catch (err) {
      if (n === seq.current) setError(errorText(err));
    } finally {
      if (n === seq.current) setLoading(false);
    }
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => void reload(), deps);
  return { data, error, loading, reload, setData };
}

export const errorText = (err: unknown) => {
  if (err instanceof ApiError) {
    const first = Object.values(err.fields)[0];
    return first && err.message.startsWith('Please check') ? first : err.message;
  }
  return 'Something went wrong. Please try again.';
};

export const fmtDate = (iso?: string | null, withTime = false) =>
  iso
    ? new Date(iso.length === 10 ? `${iso}T12:00:00` : iso).toLocaleString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
      })
    : '–';

export const APP_STATUSES: [string, string][] = [
  ['new', 'New'],
  ['reviewing', 'Reviewing'],
  ['phone_screen', 'Phone screen'],
  ['interview', 'Interview'],
  ['checks', 'DBS & references'],
  ['offer', 'Offer made'],
  ['hired', 'Hired'],
  ['rejected', 'Not progressed'],
  ['withdrawn', 'Withdrawn'],
];
export const statusLabel = (s: string) => APP_STATUSES.find(([v]) => v === s)?.[1] ?? s;

export function Badge({ value, label }: { value: string; label?: string }) {
  return <span className={`adm-badge adm-badge--${value}`}>{label ?? statusLabel(value)}</span>;
}

export function PageHead({ title, sub, actions }: { title: string; sub?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="adm-head">
      <div>
        <h1>{title}</h1>
        {sub && <p className="adm-muted">{sub}</p>}
      </div>
      {actions && <div className="adm-actions">{actions}</div>}
    </div>
  );
}

export function Alert({ kind = 'error', children }: { kind?: 'error' | 'ok'; children: ReactNode }) {
  if (!children) return null;
  return (
    <div className={`adm-alert adm-alert--${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}

export function Loading({ show }: { show: boolean }) {
  return show ? <p className="adm-muted" role="status">Loading…</p> : null;
}

export function Pager({ page, onOffset }: { page: Page<unknown>; onOffset: (o: number) => void }) {
  const { total, limit, offset } = page;
  if (total <= limit) return <p className="adm-muted adm-pager">{total} result{total === 1 ? '' : 's'}</p>;
  return (
    <div className="adm-pager">
      <span className="adm-muted">
        {offset + 1}–{Math.min(offset + limit, total)} of {total}
      </span>
      <button className="adm-btn adm-btn--ghost" disabled={offset === 0} onClick={() => onOffset(Math.max(0, offset - limit))}>
        Previous
      </button>
      <button className="adm-btn adm-btn--ghost" disabled={offset + limit >= total} onClick={() => onOffset(offset + limit)}>
        Next
      </button>
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="adm-field">
      <span>{label}</span>
      {children}
      {hint && <small className="adm-muted">{hint}</small>}
    </label>
  );
}

/** A list of strings edited as one item per line. */
export function LinesField({ label, value, onChange, hint }: { label: string; value: string[]; onChange: (v: string[]) => void; hint?: string }) {
  return (
    <Field label={label} hint={hint ?? 'One item per line'}>
      <textarea rows={5} value={value.join('\n')} onChange={(e) => onChange(e.target.value.split('\n'))} />
    </Field>
  );
}
export const cleanLines = (v: string[]) => v.map((s) => s.trim()).filter(Boolean);
