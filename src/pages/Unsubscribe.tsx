import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, ApiError } from '../api';
import { Button, Section, usePageTitle } from '../components/ui';

/** Linked from job-alert emails: /unsubscribe?token=... */
export default function Unsubscribe() {
  usePageTitle('Job alerts');
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const [state, setState] = useState<'ready' | 'busy' | 'done' | 'error'>('ready');
  const [error, setError] = useState('');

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
    <Section className="account">
      <div role="status">
        {state === 'done' ? (
          <>
            <h1 className="h1">You are unsubscribed</h1>
            <p className="account__intro">We will not email you about new roles any more.</p>
          </>
        ) : !token ? (
          <>
            <h1 className="h1">This link is not complete</h1>
            <p className="account__intro">Please use the unsubscribe link from one of our emails.</p>
          </>
        ) : (
          <>
            <h1 className="h1">Stop job alert emails?</h1>
            <p className="account__intro">{state === 'error' ? error : 'You can sign up again at any time.'}</p>
            <button type="button" className="btn" onClick={unsubscribe} disabled={state === 'busy'}>
              {state === 'busy' ? 'Please wait…' : 'Unsubscribe'}
            </button>
          </>
        )}
      </div>
      <p style={{ marginTop: 32 }}>
        <Button to="/jobs">See our jobs</Button>
      </p>
    </Section>
  );
}
