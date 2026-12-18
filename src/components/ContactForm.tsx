import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { api, ApiError } from '../api';
import { CV_EXT, CV_MAX, emailOk, phoneOk } from '../validation';
import { Icon } from './Icon';

export interface FieldDef {
  /** name, email, phone and message are sent as they are; any other field is added to the message. */
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'password' | 'textarea';
  required?: boolean;
  autoComplete?: string;
}

export const NAME: FieldDef = { name: 'name', label: 'Name', required: true, autoComplete: 'name' };
export const PHONE: FieldDef = { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' };
export const EMAIL: FieldDef = { name: 'email', label: 'Email*', type: 'email', required: true, autoComplete: 'email' };
export const MESSAGE: FieldDef = { name: 'message', label: 'Message', type: 'textarea' };

const CORE = new Set(['name', 'email', 'phone', 'message']);

const omit = (o: Record<string, string>, key: string) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== key));

export function Field({
  def,
  value,
  error,
  onChange,
}: {
  def: FieldDef;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  const common = {
    id,
    name: def.name,
    value,
    placeholder: ' ',
    required: def.required,
    autoComplete: def.autoComplete,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-err` : undefined,
  };
  return (
    <div className={`field${def.type === 'textarea' ? ' field--area' : ''}${error ? ' has-error' : ''}`}>
      {def.type === 'textarea' ? (
        <textarea {...common} rows={4} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...common} type={def.type ?? 'text'} onChange={(e) => onChange(e.target.value)} />
      )}
      <label htmlFor={id}>{def.label}</label>
      {error && (
        <p className="field__error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Simple enquiry form. Sends to POST /api/contact, which saves it for the staff dashboard
 * (Messages) and emails the team. With `cvLabel`, a CV can be attached.
 */
export function ContactForm({
  subject,
  fields,
  cvLabel,
  submitLabel = 'Send',
  heading,
  note,
  wideSubmit = false,
}: {
  /** First line of the message the team receives, e.g. "Job application (Jobs page)". */
  subject: string;
  fields: FieldDef[];
  cvLabel?: string;
  submitLabel?: string;
  heading?: string;
  note?: ReactNode;
  wideSubmit?: boolean;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [cv, setCv] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [formError, setFormError] = useState('');
  const trap = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (name: string, v: string) => {
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) setErrors((e) => omit(e, name));
  };

  const check = () => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? '').trim();
      if (f.required && !v) e[f.name] = `Please enter your ${f.label.replace('*', '').toLowerCase()}.`;
    }
    const name = (values.name ?? '').trim();
    if (!e.name && name.length < 2) e.name = 'Please enter your name.';
    if (!e.email && !emailOk(values.email ?? '')) e.email = 'Please enter a valid email address.';
    if (values.phone?.trim() && !phoneOk(values.phone)) e.phone = 'Please enter a valid UK phone number.';
    if (cv && !CV_EXT.test(cv.name)) e.cv = 'Please attach a PDF, Word (.doc or .docx), RTF or text file.';
    else if (cv && cv.size > CV_MAX) e.cv = 'That file is larger than 5 MB. Please attach a smaller file.';
    return e;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    setFormError('');
    const found = check();
    setErrors(found);
    if (Object.keys(found).length) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], .file-field.has-error button')?.focus();
      return;
    }

    const extra = fields
      .filter((f) => !CORE.has(f.name) && values[f.name]?.trim())
      .map((f) => `${f.label.replace('*', '')}: ${values[f.name].trim()}`);
    const text = values.message?.trim();
    const message = [subject, extra.join('\n'), text ? `Message:\n${text}` : ''].filter(Boolean).join('\n\n');
    const data = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone?.trim() || undefined,
      message,
      consent: true as const,
      website: trap.current?.value || undefined,
    };

    setState('busy');
    try {
      if (cv) {
        const body = new FormData();
        body.append('data', JSON.stringify(data));
        body.append('cv', cv);
        await api('/contact', { method: 'POST', body });
      } else {
        await api('/contact', { method: 'POST', body: JSON.stringify(data) });
      }
      setState('done');
    } catch (err) {
      setState('idle');
      if (err instanceof ApiError) {
        setErrors(err.fields);
        setFormError(Object.keys(err.fields).length ? 'Please check the highlighted fields.' : err.message);
      } else setFormError('Something went wrong. Please try again.');
    }
  };

  if (state === 'done')
    return (
      <div className="form form--done" role="status">
        {heading && <h4 className="form__heading">{heading}</h4>}
        <p className="form__thanks">Thank you!</p>
        <p>Your message has been sent. A member of the Smart Care team will be in touch within one business day.</p>
      </div>
    );

  return (
    <form className="form" onSubmit={submit} noValidate ref={formRef}>
      {heading && <h4 className="form__heading">{heading}</h4>}
      {fields.map((f) => (
        <Field key={f.name} def={f} value={values[f.name] ?? ''} error={errors[f.name]} onChange={(v) => set(f.name, v)} />
      ))}

      {cvLabel && (
        <div className={`file-field${errors.cv ? ' has-error' : ''}`}>
          <input
            ref={fileInput}
            type="file"
            accept=".pdf,.doc,.docx,.rtf,.txt"
            hidden
            onChange={(e) => {
              setCv(e.target.files?.[0] ?? null);
              setErrors((e) => omit(e, 'cv'));
            }}
          />
          <button type="button" className="file-field__btn" onClick={() => fileInput.current?.click()}>
            <Icon name="attach" size={18} /> {cvLabel}
          </button>
          <span className="file-field__count">Attachments ({cv ? 1 : 0})</span>
          {cv && (
            <p className="file-field__name">
              {cv.name}{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setCv(null);
                  if (fileInput.current) fileInput.current.value = '';
                }}
              >
                Remove
              </button>
            </p>
          )}
          {errors.cv && <p className="field__error">{errors.cv}</p>}
        </div>
      )}

      {/* Spam trap: hidden from people, bots fill it in. */}
      <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" className="trap" aria-hidden="true" />

      {note && <div className="form__note">{note}</div>}
      {formError && (
        <p className="form__error" role="alert">
          {formError}
        </p>
      )}
      <p className="form__legal">
        By sending this form you agree to our <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
      <button type="submit" className={`btn${wideSubmit ? ' btn--wide' : ''}`} disabled={state === 'busy'}>
        {state === 'busy' ? 'Sending…' : submitLabel}
      </button>
    </form>
  );
}
