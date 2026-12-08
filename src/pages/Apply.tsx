import { useEffect, useMemo, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getRole, ROLES } from '../data/roles';
import { Icon } from '../components/Icon';
import { COMPANY } from '../data/content';
import { HERO_IMAGES, PageHero } from '../components/PageHero';
import { CV_EXT, CV_MAX, CV_TYPES, emailOk, formatPostcode, phoneOk, postcodeOk } from '../validation';
import { api, ApiError } from '../api';

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  postcode: string;
  over18: '' | 'yes' | 'no';
  role: string;
  workTypes: string[];
  days: string[];
  start: string;
  licence: '' | 'yes' | 'no';
  car: '' | 'yes' | 'no';
  experience: string;
  quals: string[];
  dbs: string;
  rightToWork: string;
  about: string;
  heard: string;
  consent: boolean;
  alerts: boolean;
}

const EMPTY: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  postcode: '',
  over18: '',
  role: 'general',
  workTypes: [],
  days: [],
  start: '',
  licence: '',
  car: '',
  experience: '',
  quals: [],
  dbs: '',
  rightToWork: '',
  about: '',
  heard: '',
  consent: false,
  alerts: false,
};

const DRAFT_KEY = 'ss-application-draft';
const STEPS = ['About you', 'Role & availability', 'Experience', 'Review & send'];
const WORK_TYPES = ['Full-time', 'Part-time', 'Weekends', 'Nights', 'Live-in'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const QUALS = ['Care Certificate', 'Level 2 Diploma in Health & Social Care', 'Level 3 Diploma', 'Level 5 Diploma', 'Medication training', 'Moving & handling', 'First aid'];
const EXPERIENCE = ['No care experience yet', 'Less than 1 year', '1 to 3 years', 'More than 3 years'];
const DBS = ['No, I do not have one', 'Yes, and it is on the DBS Update Service', 'Yes, but not on the Update Service'];
const RTW = ['Yes, I have the right to work in the UK', 'Yes, with a visa that allows this work', 'No, I would need sponsorship'];
const HEARD = ['Job website', 'Social media', 'Friend or family', 'Search engine', 'Job centre', 'Other'];

type Errors = Partial<Record<keyof FormState | 'cv', string>>;

/** Which step shows a field (used to jump to errors returned by the server). */
const FIELD_STEPS: Record<string, number> = {
  firstName: 0, lastName: 0, email: 0, phone: 0, postcode: 0, over18: 0,
  role: 1, workTypes: 1, days: 1, start: 1, licence: 1, car: 1,
  experience: 2, quals: 2, dbs: 2, rightToWork: 2, cv: 2, about: 2, heard: 2,
  consent: 3, alerts: 3,
};
const stepOf = (field: string) => FIELD_STEPS[field] ?? -1;

function validate(step: number, s: FormState, cvError: string | null): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (s.firstName.trim().length < 2) e.firstName = 'Please enter your first name.';
    if (s.lastName.trim().length < 2) e.lastName = 'Please enter your last name.';
    if (!emailOk(s.email)) e.email = 'Please enter a valid email address, like name@example.com.';
    if (!phoneOk(s.phone)) e.phone = 'Please enter a valid UK phone number, like 07700 900123.';
    if (!postcodeOk(s.postcode)) e.postcode = 'Please enter a valid UK postcode, like B1 1AA.';
    if (!s.over18) e.over18 = 'Please tell us if you are 18 or over.';
    else if (s.over18 === 'no') e.over18 = 'Our care roles are open to people aged 18 and over.';
  }
  if (step === 1) {
    if (!s.workTypes.length) e.workTypes = 'Please choose at least one type of work.';
    if (!s.days.length) e.days = 'Please choose the days you could usually work.';
    if (!s.start) e.start = 'Please tell us when you could start.';
    if (!s.licence) e.licence = 'Please answer this question.';
    if (s.licence === 'yes' && !s.car) e.car = 'Please answer this question.';
  }
  if (step === 2) {
    if (!s.experience) e.experience = 'Please choose your experience.';
    if (!s.dbs) e.dbs = 'Please choose an option.';
    if (!s.rightToWork) e.rightToWork = 'Please choose an option.';
    if (s.about.length > 1000) e.about = 'Please keep this under 1,000 characters.';
    if (cvError) e.cv = cvError;
  }
  if (step === 3) {
    if (!s.consent) e.consent = 'Please confirm so we can process your application.';
  }
  return e;
}

function Radios({ name, label, options, value, onChange, error, inline }: { name: string; label: string; options: string[] | [string, string][]; value: string; onChange: (v: string) => void; error?: string; inline?: boolean }) {
  return (
    <fieldset className={`fieldset ${error ? 'has-error' : ''}`} aria-describedby={error ? `${name}-err` : undefined}>
      <legend>{label} <span aria-hidden="true">*</span></legend>
      <div className={`options ${inline ? 'options--inline' : ''}`}>
        {options.map((o) => {
          const [val, text] = Array.isArray(o) ? o : [o, o];
          return (
            <label key={val} className="option">
              <input type="radio" name={name} value={val} checked={value === val} onChange={() => onChange(val)} />
              <span>{text}</span>
            </label>
          );
        })}
      </div>
      {error && <p className="field__error" id={`${name}-err`}>{error}</p>}
    </fieldset>
  );
}

function Checks({ name, label, options, value, onChange, error, chips, required = true }: { name: string; label: string; options: string[]; value: string[]; onChange: (v: string[]) => void; error?: string; chips?: boolean; required?: boolean }) {
  const toggle = (o: string) => onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o]);
  return (
    <fieldset className={`fieldset ${error ? 'has-error' : ''}`} aria-describedby={error ? `${name}-err` : undefined}>
      <legend>{label} {required && <span aria-hidden="true">*</span>}</legend>
      <div className={`options ${chips ? 'options--chips' : ''}`}>
        {options.map((o) => (
          <label key={o} className={chips ? 'chip-check' : 'option'}>
            <input type="checkbox" name={name} checked={value.includes(o)} onChange={() => toggle(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {error && <p className="field__error" id={`${name}-err`}>{error}</p>}
    </fieldset>
  );
}

function Text({ name, label, value, onChange, error, type = 'text', autoComplete, hint, onBlur }: { name: keyof FormState; label: string; value: string; onChange: (v: string) => void; error?: string; type?: string; autoComplete?: string; hint?: string; onBlur?: () => void }) {
  const id = `a-${name}`;
  const desc = [hint ? `${id}-hint` : '', error ? `${id}-err` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label} <span aria-hidden="true">*</span></label>
      {hint && <p className="field__hint" id={`${id}-hint`}>{hint}</p>}
      <input id={id} name={name} type={type} value={value} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} aria-invalid={!!error} aria-describedby={desc} />
      {error && <p className="field__error" id={`${id}-err`}>{error}</p>}
    </div>
  );
}

export default function Apply() {
  const { slug } = useParams();
  const preset = getRole(slug);
  const [step, setStep] = useState(0);
  const [s, setS] = useState<FormState>(() => {
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null');
      return { ...EMPTY, ...(d ?? {}), ...(preset ? { role: preset.slug } : {}), consent: false };
    } catch {
      return { ...EMPTY, ...(preset ? { role: preset.slug } : {}) };
    }
  });
  const [errors, setErrors] = useState<Errors>({});
  const [cv, setCv] = useState<File | null>(null);
  const [cvError, setCvError] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const role = getRole(s.role);

  useEffect(() => {
    document.title = `Apply${role ? ` – ${role.title}` : ''} | Smart Stack Home Care Careers`;
  }, [role]);

  // Save a draft (never the CV, never consent).
  useEffect(() => {
    if (done) return;
    const { consent: _c, ...rest } = s;
    void _c;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
  }, [s, done]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headRef.current?.focus();
  }, [step, done]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setS((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const pickFile = (f: File | undefined | null) => {
    if (!f) return;
    if (!(CV_TYPES.includes(f.type) || CV_EXT.test(f.name))) {
      setCv(null);
      setCvError('Please upload a PDF, Word (.doc or .docx), RTF or text file.');
      return;
    }
    if (f.size > CV_MAX) {
      setCv(null);
      setCvError('That file is larger than 5 MB. Please upload a smaller file.');
      return;
    }
    setCvError(null);
    setCv(f);
    setErrors((e) => ({ ...e, cv: undefined }));
  };

  const next = (e?: FormEvent) => {
    e?.preventDefault();
    const errs = validate(step, s, cvError);
    setErrors(errs);
    const keys = Object.keys(errs).filter((k) => errs[k as keyof Errors]);
    if (keys.length) {
      window.setTimeout(() => {
        const el = formRef.current?.querySelector<HTMLElement>(`[name="${keys[0]}"], #a-${keys[0]}`);
        el?.focus();
      }, 0);
      return;
    }
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      window.scrollTo({ top: 0 });
      return;
    }
    void send();
  };

  const send = async () => {
    setBusy(true);
    setSubmitError(null);
    const body = new FormData();
    body.append('data', JSON.stringify({ ...s, car: s.licence === 'yes' ? s.car : '' }));
    if (cv) body.append('cv', cv);
    try {
      const { reference } = await api<{ reference: string }>('/applications', { method: 'POST', body });
      localStorage.removeItem(DRAFT_KEY);
      setDone(reference);
      window.scrollTo({ top: 0 });
    } catch (err) {
      const e = err instanceof ApiError ? err : new ApiError('Something went wrong. Please try again.', 0);
      const fieldErrs = e.fields as Errors;
      const firstStep = Object.keys(fieldErrs).map(stepOf).filter((n) => n >= 0).sort()[0];
      if (firstStep !== undefined) {
        setErrors(fieldErrs);
        setStep(firstStep);
        window.scrollTo({ top: 0 });
      }
      setSubmitError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const back = () => {
    setErrors({});
    setStep((x) => Math.max(0, x - 1));
    window.scrollTo({ top: 0 });
  };

  const summary = useMemo(
    () => [
      { step: 0, title: 'About you', rows: [['Name', `${s.firstName} ${s.lastName}`], ['Email', s.email], ['Phone', s.phone], ['Postcode', s.postcode], ['18 or over', s.over18 === 'yes' ? 'Yes' : 'No']] },
      { step: 1, title: 'Role & availability', rows: [['Role', role?.title ?? 'General application'], ['Type of work', s.workTypes.join(', ')], ['Days', s.days.join(', ')], ['Could start', s.start], ['Driving licence', s.licence === 'yes' ? `Yes${s.car === 'yes' ? ', with a car' : ', no car'}` : 'No']] },
      { step: 2, title: 'Experience', rows: [['Experience', s.experience], ['Qualifications', s.quals.join(', ') || 'None yet'], ['DBS', s.dbs], ['Right to work', s.rightToWork], ['CV', cv ? cv.name : 'Not attached'], ['Heard about us', s.heard || '–']] },
    ],
    [s, role, cv],
  );

  if (done) {
    return (
      <section className="apply apply--done">
        <div className="site-container apply__narrow">
          <div className="success success--big" role="status">
            <span className="success__icon"><Icon name="check" size={40} /></span>
            <h1 ref={headRef} tabIndex={-1}>Thank you, {s.firstName}! Your application is in.</h1>
            <p>
              Your reference is <strong className="ref">{done}</strong>. We will email a copy to <strong>{s.email}</strong>.
            </p>
            <ol className="next-steps">
              <li><span>1</span> We review your application within 2 working days.</li>
              <li><span>2</span> A recruiter calls you on {s.phone} for a friendly chat.</li>
              <li><span>3</span> We arrange your interview at a time that suits you.</li>
            </ol>
            <div className="btn-row btn-row--center">
              <Link to="/roles" className="btn btn--outline">Browse more roles</Link>
              <Link to="/" className="btn btn--primary">Back to careers home</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="apply">
      <PageHero
        className="page-hero--apply"
        crumbs={[
          { to: '/', label: 'Careers' },
          ...(role ? [{ to: `/roles/${role.slug}`, label: role.title }] : []),
          { label: 'Apply' },
        ]}
        title={role ? <>Apply: <em>{role.title}</em></> : <>Apply to join <em>Smart Stack</em></>}
        lead="It takes about 5 minutes. Your progress is saved on this device as you go."
        image={HERO_IMAGES.apply}
        badge={{ icon: 'clock', title: 'No CV needed', text: 'We reply within 2 working days' }}
      >
        <ul className="page-hero__facts">
          <li><Icon name="check" size={18} /> {STEPS.length} short steps</li>
          <li><Icon name="shield" size={18} /> Your details stay private</li>
        </ul>
      </PageHero>

      <div className="site-container apply__layout">
        <div className="apply__main">
          <ol className="stepper" aria-label="Application progress">
            {STEPS.map((t, i) => (
              <li key={t} className={i < step ? 'is-done' : i === step ? 'is-current' : ''} aria-current={i === step ? 'step' : undefined}>
                <span className="stepper__n">{i < step ? <Icon name="check" size={14} /> : i + 1}</span>
                <span className="stepper__t">{t}</span>
              </li>
            ))}
          </ol>
          <div className="progress" aria-hidden="true"><span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>

          <form ref={formRef} className="form form--apply" noValidate onSubmit={next}>
            <h2 ref={headRef} tabIndex={-1} className="form__title">
              <span className="muted small">Step {step + 1} of {STEPS.length}</span>
              {STEPS[step]}
            </h2>

            {(submitError || Object.values(errors).some(Boolean)) && (
              <div className="error-summary" role="alert">
                <strong>{submitError ?? 'Please check the highlighted answers.'}</strong>
              </div>
            )}

            {step === 0 && (
              <>
                <div className="form__row">
                  <Text name="firstName" label="First name" value={s.firstName} onChange={(v) => set('firstName', v)} error={errors.firstName} autoComplete="given-name" />
                  <Text name="lastName" label="Last name" value={s.lastName} onChange={(v) => set('lastName', v)} error={errors.lastName} autoComplete="family-name" />
                </div>
                <Text name="email" label="Email address" type="email" value={s.email} onChange={(v) => set('email', v)} error={errors.email} autoComplete="email" />
                <div className="form__row">
                  <Text name="phone" label="Mobile number" type="tel" value={s.phone} onChange={(v) => set('phone', v)} error={errors.phone} autoComplete="tel" hint="We will call you on this number." />
                  <Text name="postcode" label="Postcode" value={s.postcode} onChange={(v) => set('postcode', v)} onBlur={() => s.postcode && set('postcode', formatPostcode(s.postcode))} error={errors.postcode} autoComplete="postal-code" hint="So we can offer work near you." />
                </div>
                <Radios name="over18" label="Are you 18 or over?" options={[['yes', 'Yes'], ['no', 'No']]} value={s.over18} onChange={(v) => set('over18', v as FormState['over18'])} error={errors.over18} inline />
              </>
            )}

            {step === 1 && (
              <>
                <div className="field">
                  <label htmlFor="a-role">Which role are you applying for? <span aria-hidden="true">*</span></label>
                  <select id="a-role" name="role" value={s.role} onChange={(e: ChangeEvent<HTMLSelectElement>) => set('role', e.target.value)}>
                    <option value="general">General application (any suitable role)</option>
                    {ROLES.map((r) => <option key={r.slug} value={r.slug}>{r.title} – {r.location}</option>)}
                  </select>
                </div>
                <Checks name="workTypes" label="What type of work are you looking for?" options={WORK_TYPES} value={s.workTypes} onChange={(v) => set('workTypes', v)} error={errors.workTypes} chips />
                <Checks name="days" label="Which days could you usually work?" options={DAYS} value={s.days} onChange={(v) => set('days', v)} error={errors.days} chips />
                <Radios name="start" label="When could you start?" options={['Immediately', 'Within 2 weeks', 'Within a month', 'More than a month']} value={s.start} onChange={(v) => set('start', v)} error={errors.start} inline />
                <Radios name="licence" label="Do you have a full UK driving licence?" options={[['yes', 'Yes'], ['no', 'No']]} value={s.licence} onChange={(v) => set('licence', v as FormState['licence'])} error={errors.licence} inline />
                {s.licence === 'yes' && (
                  <Radios name="car" label="Do you have access to a car for work?" options={[['yes', 'Yes'], ['no', 'No']]} value={s.car} onChange={(v) => set('car', v as FormState['car'])} error={errors.car} inline />
                )}
              </>
            )}

            {step === 2 && (
              <>
                <Radios name="experience" label="How much care experience do you have?" options={EXPERIENCE} value={s.experience} onChange={(v) => set('experience', v)} error={errors.experience} />
                <Checks name="quals" label="Qualifications and training (choose any)" options={QUALS} value={s.quals} onChange={(v) => set('quals', v)} chips required={false} />
                <Radios name="dbs" label="Do you have an enhanced DBS certificate?" options={DBS} value={s.dbs} onChange={(v) => set('dbs', v)} error={errors.dbs} />
                <Radios name="rightToWork" label="Do you have the right to work in the UK?" options={RTW} value={s.rightToWork} onChange={(v) => set('rightToWork', v)} error={errors.rightToWork} />

                <div className={`field ${errors.cv ? 'has-error' : ''}`}>
                  <span className="label" id="cv-label">Upload your CV (optional)</span>
                  <p className="field__hint" id="cv-hint">PDF, Word, RTF or text file, up to 5 MB. No CV? No problem.</p>
                  <label
                    className={`drop ${drag ? 'is-drag' : ''} ${cv ? 'has-file' : ''}`}
                    onDragOver={(e: DragEvent) => { e.preventDefault(); setDrag(true); }}
                    onDragLeave={() => setDrag(false)}
                    onDrop={(e: DragEvent) => { e.preventDefault(); setDrag(false); pickFile(e.dataTransfer.files?.[0]); }}
                  >
                    <input type="file" name="cv" accept=".pdf,.doc,.docx,.rtf,.txt" aria-labelledby="cv-label" aria-describedby={`cv-hint${errors.cv ? ' cv-err' : ''}`} onChange={(e) => pickFile(e.target.files?.[0])} />
                    <Icon name={cv ? 'file' : 'upload'} size={28} />
                    {cv ? (
                      <span><strong>{cv.name}</strong> · {(cv.size / 1024).toFixed(0)} KB</span>
                    ) : (
                      <span><strong>Choose a file</strong> or drag it here</span>
                    )}
                  </label>
                  {cv && (
                    <button type="button" className="link-btn" onClick={() => { setCv(null); setCvError(null); }}>Remove file</button>
                  )}
                  {(errors.cv || cvError) && <p className="field__error" id="cv-err">{errors.cv ?? cvError}</p>}
                </div>

                <div className={`field ${errors.about ? 'has-error' : ''}`}>
                  <label htmlFor="a-about">Tell us a little about yourself (optional)</label>
                  <p className="field__hint" id="a-about-hint">Why care? What would your friends say you are great at?</p>
                  <textarea id="a-about" name="about" rows={5} maxLength={1200} value={s.about} onChange={(e) => set('about', e.target.value)} aria-describedby="a-about-hint a-about-count" aria-invalid={!!errors.about} />
                  <p className={`counter ${s.about.length > 1000 ? 'is-over' : ''}`} id="a-about-count">{s.about.length} / 1,000</p>
                  {errors.about && <p className="field__error">{errors.about}</p>}
                </div>
                <div className="field">
                  <label htmlFor="a-heard">How did you hear about us? (optional)</label>
                  <select id="a-heard" name="heard" value={s.heard} onChange={(e) => set('heard', e.target.value)}>
                    <option value="">Choose an option</option>
                    {HEARD.map((h) => <option key={h}>{h}</option>)}
                  </select>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                {summary.map((sec) => (
                  <div key={sec.title} className="review">
                    <div className="review__head">
                      <h3>{sec.title}</h3>
                      <button type="button" className="link-btn" onClick={() => setStep(sec.step)}>
                        Change <span className="sr-only">{sec.title}</span>
                      </button>
                    </div>
                    <dl>
                      {sec.rows.map(([k, v]) => (
                        <div key={k}><dt>{k}</dt><dd>{v || '–'}</dd></div>
                      ))}
                    </dl>
                  </div>
                ))}
                <label className={`check ${errors.consent ? 'has-error' : ''}`}>
                  <input type="checkbox" name="consent" checked={s.consent} onChange={(e) => set('consent', e.target.checked)} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'consent-err' : undefined} />
                  <span>
                    I confirm the information is correct and I agree to Smart Stack Home Care using it to process my application, in line
                    with UK GDPR and the privacy policy. <span aria-hidden="true">*</span>
                  </span>
                </label>
                {errors.consent && <p className="field__error" id="consent-err">{errors.consent}</p>}
                <label className="check">
                  <input type="checkbox" name="alerts" checked={s.alerts} onChange={(e) => set('alerts', e.target.checked)} />
                  <span>Email me about new roles near me (optional, unsubscribe any time).</span>
                </label>
              </>
            )}

            <div className="form__nav">
              {step > 0 ? (
                <button type="button" className="btn btn--outline" onClick={back}>
                  <Icon name="back" size={18} /> Back
                </button>
              ) : (
                <span />
              )}
              <button type="submit" className="btn btn--primary" disabled={busy}>
                {busy ? 'Sending…' : step === STEPS.length - 1 ? 'Submit application' : 'Continue'}
                {!busy && <Icon name="arrow" size={18} />}
              </button>
            </div>
          </form>
        </div>

        <aside className="apply__aside" aria-label="Help">
          {role && (
            <div className="summary-card">
              <h2 className="summary-card__title">{role.title}</h2>
              <p className="muted small">{role.location} · {role.pay}</p>
              <Link to={`/roles/${role.slug}`} className="link-btn">View role details</Link>
            </div>
          )}
          <div className="summary-card summary-card--soft">
            <h2 className="summary-card__title">Good to know</h2>
            <ul className="ticks ticks--sm">
              <li><Icon name="check" size={16} /> No CV needed</li>
              <li><Icon name="check" size={16} /> We pay for your DBS check</li>
              <li><Icon name="check" size={16} /> Paid training before you start</li>
              <li><Icon name="check" size={16} /> We reply within 2 working days</li>
            </ul>
            <p className="small">Need help? Call <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></p>
          </div>
        </aside>
      </div>
    </section>
  );
}
