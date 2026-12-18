import { useState, type FormEvent } from 'react';
import { useAuth } from '../auth';
import { Alert, errorText, Field, PageHead } from '../ui';

export default function Account() {
  const { request, user, logout } = useAuth();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (next !== confirm) return setError('The new passwords do not match.');
    setBusy(true);
    setError(null);
    try {
      await request('/auth/change-password', { method: 'POST', body: JSON.stringify({ currentPassword: current, newPassword: next }) });
      window.alert('Password changed. Please sign in again with your new password.');
      logout();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHead title="My account" sub={`${user!.full_name} · ${user!.email} · ${user!.role === 'admin' ? 'Super admin' : 'Recruiter'}`} />
      <form className="adm-card" onSubmit={submit} style={{ maxWidth: 480 }}>
        <h2>Change password</h2>
        <Alert>{error}</Alert>
        <Field label="Current password"><input type="password" required autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} /></Field>
        <Field label="New password" hint="At least 12 characters.">
          <input type="password" required minLength={12} autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} />
        </Field>
        <Field label="Repeat new password"><input type="password" required minLength={12} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></Field>
        <button className="adm-btn adm-btn--primary" disabled={busy}>{busy ? 'Saving…' : 'Change password'}</button>
      </form>
    </>
  );
}
