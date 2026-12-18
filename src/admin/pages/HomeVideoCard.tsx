import { useEffect, useRef, useState, type FormEvent } from 'react';
import { API_URL } from '../../api';
import { videoSource, type HomeVideo } from '../../homeVideo';
import { useAuth } from '../auth';
import { Alert, errorText, Field } from '../ui';

type Saved = { type: 'file'; file: string; name: string; size: number; mime: string } | { type: 'link'; url: string };
interface State {
  video: Saved | null;
  maxBytes: number;
}

const PATH = '/admin/settings/home-video';
const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(bytes < 10 * 1024 * 1024 ? 1 : 0)} MB`;
const toPublic = (v: Saved | null): HomeVideo | null =>
  v?.type === 'file' ? { type: 'file', src: `/media/${v.file}`, mime: v.mime } : v;

/** Super admin only: the film behind the heading on the home page. */
export function HomeVideoCard() {
  const { request, upload } = useAuth();
  const [state, setState] = useState<State | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [link, setLink] = useState('');
  const [progress, setProgress] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    request<State>(PATH)
      .then(setState)
      .catch((err) => setMsg({ kind: 'error', text: errorText(err) }));
  }, [request]);

  const done = (s: State, text: string) => {
    setState(s);
    setMsg({ kind: 'ok', text });
  };

  const sendFile = async (e: FormEvent) => {
    e.preventDefault();
    if (!file || !state) return;
    if (!/\.(mp4|m4v|webm)$/i.test(file.name)) return setMsg({ kind: 'error', text: 'Please choose an MP4 or WebM video.' });
    if (file.size > state.maxBytes)
      return setMsg({ kind: 'error', text: `That video is ${mb(file.size)}. Please choose one under ${mb(state.maxBytes)}.` });
    setMsg(null);
    setBusy(true);
    setProgress(0);
    try {
      const body = new FormData();
      body.append('video', file);
      done(await upload<State>(PATH, body, setProgress), 'Uploaded. The home page now shows this video.');
      setFile(null);
      if (fileInput.current) fileInput.current.value = '';
    } catch (err) {
      setMsg({ kind: 'error', text: errorText(err) });
    } finally {
      setBusy(false);
      setProgress(null);
    }
  };

  const sendLink = async (e: FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setBusy(true);
    try {
      done(await request<State>(PATH, { method: 'PUT', body: JSON.stringify({ url: link.trim() }) }), 'Saved. The home page now shows this video.');
      setLink('');
    } catch (err) {
      setMsg({ kind: 'error', text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  const reset = async () => {
    if (!window.confirm('Go back to the original PST Group video?')) return;
    setMsg(null);
    setBusy(true);
    try {
      done(await request<State>(PATH, { method: 'DELETE' }), 'The home page shows the original video again.');
    } catch (err) {
      setMsg({ kind: 'error', text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  const current = state?.video ?? null;
  const preview = videoSource(toPublic(current), API_URL);

  return (
    <section className="adm-card adm-video">
      <h2>Home page video</h2>
      <p className="adm-muted adm-small">
        Plays muted and on a loop behind “Safe hands. Since 1999”. A short (10–30 second) landscape clip, 1920 × 1080, without important text
        or sound works best.
      </p>
      {msg && <Alert kind={msg.kind}>{msg.text}</Alert>}

      <div className="adm-video__grid">
        <div>
          <div className="adm-video__preview">
            {!state ? null : preview.kind === 'file' ? (
              <video key={preview.src} src={preview.src} autoPlay muted loop playsInline controls />
            ) : (
              <iframe key={preview.src} src={preview.src} title="Home page video preview" allow="autoplay; fullscreen" />
            )}
          </div>
          <p className="adm-small adm-video__now">
            <strong>Now showing: </strong>
            {!state
              ? 'Loading…'
              : current?.type === 'file'
                ? `${current.name} (${mb(current.size)}, uploaded)`
                : current?.type === 'link'
                  ? current.url
                  : 'The original PST Group video'}
          </p>
          {current && (
            <button type="button" className="adm-btn adm-btn--small adm-btn--danger" onClick={reset} disabled={busy}>
              Use the original video again
            </button>
          )}
        </div>

        <div>
          <form onSubmit={sendFile}>
            <Field label="Upload a video" hint={`MP4 or WebM, up to ${mb(state?.maxBytes ?? 100 * 1024 * 1024)}.`}>
              <input
                ref={fileInput}
                type="file"
                accept="video/mp4,video/webm,.mp4,.m4v,.webm"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                disabled={busy}
              />
            </Field>
            {progress !== null && (
              <div className="adm-progress" role="progressbar" aria-label="Upload progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
                <span style={{ width: `${Math.round(progress * 100)}%` }} />
                <small>{progress < 1 ? `Uploading… ${Math.round(progress * 100)}%` : 'Checking the video…'}</small>
              </div>
            )}
            <button className="adm-btn adm-btn--primary" disabled={!file || busy}>
              {progress !== null ? 'Uploading…' : 'Upload and use this video'}
            </button>
          </form>

          <p className="adm-video__or">or</p>

          <form onSubmit={sendLink}>
            <Field label="Use a link" hint="A YouTube or Vimeo link, or a link straight to an MP4 file.">
              <input type="url" required value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://www.youtube.com/watch?v=…" disabled={busy} />
            </Field>
            <button className="adm-btn" disabled={!link.trim() || busy}>
              Use this link
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
