import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, ApiError } from '../api';

/** Linked from job-alert emails: /unsubscribe?token=... */
export default function Unsubscribe() {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const [state, setState] = useState<'ready' | 'busy' | 'done' | 'error'>('ready');
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Job alerts | Smart Stack Home Care Careers';
  }, []);

  const unsubscribe = async () => {
    setState('busy');
    try {
      await api('/job-alerts/unsubscribe', { method: 'POST', body: JSON.stringify({ token }) });
      setState('done');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.');
      setState('error');
    }
  };

  return (
    <section className="page-hero page-hero--center">
      <div className="site-container" role="status">
        <p className="eyebrow eyebrow--light">Job alerts</p>
        {state === 'done' ? (
          <>
            <h1 className="h1-page">You are unsubscribed</h1>
            <p className="lead lead--light">We will not email you about new roles any more.</p>
          </>
        ) : !token ? (
          <>
            <h1 className="h1-page">This link is not complete</h1>
            <p className="lead lead--light">Please use the unsubscribe link from one of our emails.</p>
          </>
        ) : (
          <>
            <h1 className="h1-page">Stop job alert emails?</h1>
            <p className="lead lead--light">{state === 'error' ? error : 'You can sign up again at any time when you apply.'}</p>
            <div className="btn-row btn-row--center">
              <button type="button" className="btn btn--primary" onClick={unsubscribe} disabled={state === 'busy'}>
                {state === 'busy' ? 'Please wait…' : 'Unsubscribe'}
              </button>
            </div>
          </>
        )}
        <div className="btn-row btn-row--center">
          <Link to="/roles" className="btn btn--outline">See open roles</Link>
        </div>
      </div>
    </section>
  );
}
