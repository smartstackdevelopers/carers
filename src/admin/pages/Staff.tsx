import { useState, type FormEvent } from 'react';
import { useAuth, type StaffRole, type StaffUser } from '../auth';
import { Alert, Badge, errorText, Field, fmtDate, Loading, PageHead, useLoad } from '../ui';

export default function Staff() {
  const { request, user } = useAuth();
  const { data, error, loading, reload } = useLoad(() => request<StaffUser[]>('/admin/staff'), []);
  const [form, setForm] = useState<{ email: string; full_name: string; role: StaffRole; password: string } | null>(null);
  const [reset, setReset] = useState<{ id: string; password: string } | null>(null);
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

  const create = async (e: FormEvent) => {
    e.preventDefault();
    if (!form) return;
    if (await act(() => request('/admin/staff', { method: 'POST', body: JSON.stringify(form) }), `Account created for ${form.email}. Share the password with them securely.`))
      setForm(null);
  };

  const patch = (id: string, body: object, ok: string) =>
    act(() => request(`/admin/staff/${id}`, { method: 'PATCH', body: JSON.stringify(body) }), ok);

  const savePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (reset && (await patch(reset.id, { password: reset.password }, 'Password changed. They have been signed out everywhere.'))) setReset(null);
  };

  return (
    <>
      <PageHead
        title="Staff accounts"
        sub="Super admins can do everything, including the website settings and home page video. Recruiters manage vacancies, applications, messages and content."
        actions={<button className="adm-btn adm-btn--primary" onClick={() => setForm({ email: '', full_name: '', role: 'recruiter', password: '' })}>Add staff member</button>}
      />
      <Alert>{error}</Alert>
      {msg && <Alert kind={msg.kind}>{msg.text}</Alert>}

      {form && (
        <form className="adm-card" onSubmit={create} style={{ marginBottom: '1rem' }}>
          <h2>New staff member</h2>
          <div className="adm-row">
            <Field label="Full name"><input required minLength={2} value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></Field>
            <Field label="Email"><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
            <Field label="Role">
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as StaffRole })}>
                <option value="recruiter">Recruiter</option>
                <option value="admin">Super admin</option>
              </select>
            </Field>
            <Field label="Starting password" hint="At least 12 characters.">
              <input type="text" required minLength={12} autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </Field>
          </div>
          <div className="adm-actions">
            <button className="adm-btn adm-btn--primary">Create account</button>
            <button type="button" className="adm-btn adm-btn--ghost" onClick={() => setForm(null)}>Cancel</button>
          </div>
        </form>
      )}

      {reset && (
        <form className="adm-card" onSubmit={savePassword} style={{ marginBottom: '1rem' }}>
          <h2>Set a new password for {data?.find((s) => s.id === reset.id)?.full_name}</h2>
          <Field label="New password" hint="At least 12 characters.">
            <input type="text" required minLength={12} autoComplete="new-password" value={reset.password} onChange={(e) => setReset({ ...reset, password: e.target.value })} />
          </Field>
          <div className="adm-actions">
            <button className="adm-btn adm-btn--primary">Save password</button>
            <button type="button" className="adm-btn adm-btn--ghost" onClick={() => setReset(null)}>Cancel</button>
          </div>
        </form>
      )}

      <Loading show={loading && !data} />
      {data && (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr><th>Name</th><th>Role</th><th>Status</th><th>Last sign-in</th><th></th></tr>
            </thead>
            <tbody>
              {data.map((s) => {
                const me = s.id === user!.id;
                return (
                  <tr key={s.id}>
                    <td>{s.full_name}{me && ' (you)'}<small>{s.email}</small></td>
                    <td>
                      <select
                        value={s.role}
                        disabled={me}
                        onChange={(e) => void patch(s.id, { role: e.target.value }, 'Role changed.')}
                        aria-label={`Role for ${s.full_name}`}
                        style={{ width: 'auto' }}
                      >
                        <option value="recruiter">Recruiter</option>
                        <option value="admin">Super admin</option>
                      </select>
                    </td>
                    <td><Badge value={s.is_active ? 'active' : 'inactive'} label={s.is_active ? 'Active' : 'Deactivated'} /></td>
                    <td>{fmtDate(s.last_login_at, true)}</td>
                    <td>
                      {!me && (
                        <div className="adm-actions">
                          <button className="adm-btn adm-btn--small" onClick={() => setReset({ id: s.id, password: '' })}>Set password</button>
                          <button className="adm-btn adm-btn--small" onClick={() => void patch(s.id, { is_active: !s.is_active }, s.is_active ? 'Deactivated.' : 'Reactivated.')}>
                            {s.is_active ? 'Deactivate' : 'Reactivate'}
                          </button>
                          <button
                            className="adm-btn adm-btn--small adm-btn--danger"
                            onClick={() => window.confirm(`Delete ${s.full_name}'s account?`) && void act(() => request(`/admin/staff/${s.id}`, { method: 'DELETE' }), 'Account deleted.')}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
