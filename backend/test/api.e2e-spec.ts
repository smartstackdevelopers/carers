/**
 * Smoke test against a RUNNING API (and its database):
 *   npm run start:prod      (in one terminal, after `npm run setup`)
 *   npm run test:e2e        (in another)
 * Set API_URL to test somewhere else. To also test the staff side, set E2E_EMAIL and E2E_PASSWORD
 * (create the account with `npm run create-admin`).
 */
import { describe, expect, it } from 'vitest';

const API = process.env.API_URL ?? 'http://localhost:4000/api';
const EMAIL = process.env.E2E_EMAIL;
const PASSWORD = process.env.E2E_PASSWORD;

const application = {
  firstName: 'E2E',
  lastName: 'Test',
  email: 'e2e@example.test',
  phone: '07700900123',
  postcode: 'B1 1AA',
  over18: 'yes',
  role: 'general',
  workTypes: ['Full-time'],
  days: ['Mon'],
  start: 'Immediately',
  licence: 'no',
  experience: 'No care experience yet',
  dbs: 'No, I do not have one',
  rightToWork: 'Yes, I have the right to work in the UK',
  consent: true,
};

const json = (body: unknown) => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

describe('public API', () => {
  it('is healthy', async () => {
    const r = await fetch(`${API}/health`);
    expect(r.status).toBe(200);
    expect((await r.json()).status).toBe('ok');
  });

  it('serves site content and vacancies', async () => {
    const site = await (await fetch(`${API}/site`)).json();
    expect(Array.isArray(site.roles)).toBe(true);
    expect(site.roles.length).toBeGreaterThan(0);
    expect((await fetch(`${API}/vacancies`)).status).toBe(200);
  });

  it('rejects an invalid contact message with field errors', async () => {
    const r = await fetch(`${API}/contact`, json({ name: 'x', email: 'bad' }));
    expect(r.status).toBe(400);
    expect((await r.json()).fields).toBeDefined();
  });

  it('rejects an incomplete application', async () => {
    const r = await fetch(`${API}/applications`, json({ firstName: 'A' }));
    expect(r.status).toBe(400);
  });

  it('rejects a CV with a disallowed file type', async () => {
    const form = new FormData();
    form.set('data', JSON.stringify(application));
    form.set('cv', new Blob(['MZ'], { type: 'application/octet-stream' }), 'bad.exe');
    const r = await fetch(`${API}/applications`, { method: 'POST', body: form });
    expect(r.status).toBe(400);
  });
});

describe('staff API protection', () => {
  it.each(['applications', 'messages', 'subscribers', 'staff', 'dashboard', 'audit-log'])('/admin/%s needs a login', async (p) => {
    expect((await fetch(`${API}/admin/${p}`)).status).toBe(401);
  });

  it('rejects a wrong password', async () => {
    const r = await fetch(`${API}/auth/login`, json({ email: 'nobody@example.test', password: 'wrong-password-123' }));
    expect(r.status).toBe(401);
  });
});

describe.skipIf(!EMAIL || !PASSWORD)('staff flow (needs E2E_EMAIL / E2E_PASSWORD)', () => {
  it('logs in, receives an application with CV and updates it', async () => {
    const login = await fetch(`${API}/auth/login`, json({ email: EMAIL, password: PASSWORD }));
    expect(login.status).toBe(200);
    const { accessToken } = await login.json();
    const auth = { authorization: `Bearer ${accessToken}` };

    const form = new FormData();
    form.set('data', JSON.stringify(application));
    form.set('cv', new Blob(['cv text'], { type: 'text/plain' }), 'cv.txt');
    const sent = await fetch(`${API}/applications`, { method: 'POST', body: form });
    expect(sent.status).toBe(201);
    const { reference } = await sent.json();

    const list = await (await fetch(`${API}/admin/applications?q=${reference}`, { headers: auth })).json();
    expect(list.data).toHaveLength(1);
    const id = list.data[0].id;

    const cv = await fetch(`${API}/admin/applications/${id}/cv`, { headers: auth });
    expect(cv.status).toBe(200);
    expect(await cv.text()).toBe('cv text');
    expect((await fetch(`${API}/admin/applications/${id}/cv`)).status).toBe(401);

    const patched = await fetch(`${API}/admin/applications/${id}`, {
      method: 'PATCH',
      headers: { ...auth, 'content-type': 'application/json' },
      body: JSON.stringify({ status: 'reviewing', rating: 4 }),
    });
    expect(patched.status).toBe(200);
    expect((await patched.json()).status).toBe('reviewing');

    await fetch(`${API}/admin/applications/${id}`, { method: 'DELETE', headers: auth });
  });
});
