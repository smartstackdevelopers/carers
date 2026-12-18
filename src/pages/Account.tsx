import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, ApiError } from '../api';
import { staffLogin } from '../admin/auth';
import { Field } from '../components/ContactForm';
import { Section, usePageTitle } from '../components/ui';
import { emailOk, phoneOk } from '../validation';

type Values = Record<string, string>;

function useFields(initial: Values) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Values>({});
  const set = (name: string) => (v: string) => {
    setValues((s) => ({ ...s, [name]: v }));
    setErrors((e) => ({ ...e, [name]: '' }));
  };
  return { values, errors, setErrors, set };
}

/** Sign in for Smart Care staff accounts; opens the staff dashboard. */
export function SignIn() {
  usePageTitle('Sign in');
  const navigate = useNavigate();
  const { values, errors, setErrors, set } = useFields({ email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reset, setReset] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const found: Values = {};
    if (!emailOk(values.email)) found.email = 'Please enter a valid email address.';
    if (!values.password) found.password = 'Please enter your password.';
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await staffLogin(values.email.trim(), values.password);
      navigate('/admin');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Sign in failed. Please try again.');
      setBusy(false);
    }
  };

  return (
    <Section className="account">
      <h1 className="h1">Account sign in</h1>
      <p className="account__intro">Sign in to your account to access your profile, history, and any private pages you've been granted access to.</p>
      <form className="form" onSubmit={submit} noValidate>
        <Field def={{ name: 'email', label: 'Email', type: 'email', autoComplete: 'email' }} value={values.email} error={errors.email} onChange={set('email')} />
        <Field
          def={{ name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' }}
          value={values.password}
          error={errors.password}
          onChange={set('password')}
        />
        {error && (
          <p className="form__error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn" disabled={busy} style={{ marginTop: 16 }}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
      <div className="account__links">
        <p>
          <button type="button" className="link-btn" style={{ color: 'inherit', textDecoration: 'none' }} onClick={() => setReset((r) => !r)} aria-expanded={reset}>
            Reset password
          </button>
        </p>
        {reset && <p role="status">To reset your password, please ask a Smart Care administrator. They can set a new one for you in the staff dashboard.</p>}
        <p style={{ marginTop: 56 }}>
          Not a member? <Link to="/create-account">Create account.</Link>
        </p>
      </div>
    </Section>
  );
}

/** Account request: sent to the team as a message; the checkbox signs the person up for job alert emails. */
export function CreateAccount() {
  usePageTitle('Create Account');
  const { values, errors, setErrors, set } = useFields({ first: '', last: '', email: '', phone: '' });
  const [alerts, setAlerts] = useState(false);
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const found: Values = {};
    if (values.first.trim().length < 1) found.first = 'Please enter your first name.';
    if (values.last.trim().length < 1) found.last = 'Please enter your last name.';
    if (!emailOk(values.email)) found.email = 'Please enter a valid email address.';
    if (values.phone.trim() && !phoneOk(values.phone)) found.phone = 'Please enter a valid UK phone number.';
    setErrors(found);
    if (Object.keys(found).length) return;

    const name = `${values.first.trim()} ${values.last.trim()}`;
    setState('busy');
    try {
      await api('/contact', {
        method: 'POST',
        body: JSON.stringify({
          name,
          email: values.email.trim(),
          phone: values.phone.trim() || undefined,
          message: `Account request (Create Account page)\n\n${name} asked for a website account.${alerts ? '\nSigned up for job alert emails.' : ''}`,
          consent: true,
        }),
      });
      if (alerts)
        await api('/job-alerts', {
          method: 'POST',
          body: JSON.stringify({ email: values.email.trim(), firstName: values.first.trim(), consent: true }),
        }).catch(() => undefined);
      setState('done');
    } catch (err) {
      setState('idle');
      if (err instanceof ApiError && Object.keys(err.fields).length) setErrors(err.fields);
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <Section className="account">
      <h1 className="h1">Create Account</h1>
      {state === 'done' ? (
        <div role="status">
          <p className="form__thanks">Thank you!</p>
          <p className="account__intro">Your request has been sent. A member of the Smart Care team will be in touch within one business day.</p>
        </div>
      ) : (
        <form className="form" onSubmit={submit} noValidate>
          <Field def={{ name: 'first', label: 'First name', autoComplete: 'given-name' }} value={values.first} error={errors.first} onChange={set('first')} />
          <Field def={{ name: 'last', label: 'Last name', autoComplete: 'family-name' }} value={values.last} error={errors.last} onChange={set('last')} />
          <Field def={{ name: 'email', label: 'Email', type: 'email', autoComplete: 'email' }} value={values.email} error={errors.email} onChange={set('email')} />
          <Field def={{ name: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel' }} value={values.phone} error={errors.phone} onChange={set('phone')} />
          <label className="check">
            <input type="checkbox" checked={alerts} onChange={(e) => setAlerts(e.target.checked)} />
            Sign me up to receive job alerts and member benefits via email.
          </label>
          {error && (
            <p className="form__error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn" disabled={state === 'busy'}>
            {state === 'busy' ? 'Sending…' : 'Create Account'}
          </button>
        </form>
      )}
      <p className="account__links">
        Already have an account? <Link to="/sign-in">Sign in</Link>
      </p>
      <p className="form__legal">
        By creating an account you agree to our <Link to="/privacy-policy">Privacy Policy</Link> and{' '}
        <Link to="/terms-and-conditions">Terms and Conditions</Link>.
      </p>
    </Section>
  );
}
