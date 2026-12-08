import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { APPLY_STEPS, BENEFITS, CARE_SERVICES, COMPANY, FAQS, STATS, TESTIMONIALS, TRAINING, TREATMENT_SERVICES, WHY } from '../data/content';
import { Icon } from './Icon';
import { useMotion } from '../motion';
import { emailOk, phoneOk } from '../validation';
import { api, ApiError } from '../api';

/* ---------------- Stats ---------------- */

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const { reduced } = useMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(reduced ? to : 0);
  useEffect(() => {
    if (reduced) {
      setVal(to);
      return;
    }
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver((e) => {
      if (!e[0]?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, reduced]);
  return (
    <span ref={ref} aria-label={`${to}${suffix}`}>
      <span aria-hidden="true">
        {val}
        {suffix}
      </span>
    </span>
  );
}

export function Stats() {
  return (
    <section id="stats" className="stats" aria-label="Smart Stack in numbers">
      <div className="site-container stats__grid">
        {STATS.map((s) => (
          <div key={s.label} className="stat" data-reveal>
            <strong className="stat__value">
              <CountUp to={s.value} suffix={s.suffix} />
            </strong>
            <span className="stat__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Explore (home page links to each page) ---------------- */

const EXPLORE = [
  { to: '/services', icon: 'heart', title: 'Our services', text: 'Personal care, dementia, live-in and nurse-led treatment at home.' },
  { to: '/why-join-us', icon: 'users', title: 'Why join us', text: 'A supportive team, fair rotas and a day in the life of our carers.' },
  { to: '/career-path', icon: 'stairs', title: 'Career path and training', text: 'Five funded levels, from Care Assistant to Care Manager.' },
  { to: '/benefits', icon: 'gift', title: 'Benefits', text: 'Paid travel, free qualifications, holiday and wellbeing support.' },
  { to: '/how-to-apply', icon: 'check', title: 'How to apply', text: 'Five simple steps from application to your first shift.' },
  { to: '/faq', icon: 'search', title: 'Questions and answers', text: 'Experience, driving, DBS checks, training and pay explained.' },
] as const;

export function Explore() {
  return (
    <section className="section section--tint" aria-labelledby="explore-title">
      <div className="site-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Explore</p>
            <h2 id="explore-title" className="h2">Everything you need to know <em>before you apply</em></h2>
          </div>
          <p className="lead">Take a closer look at the work we do, how we support our team and how to get started.</p>
        </div>
        <ul className="explore-grid">
          {EXPLORE.map((e) => (
            <li key={e.to} className="explore-card" data-reveal>
              <span className="icon-badge"><Icon name={e.icon} /></span>
              <h3>
                <Link to={e.to} className="stretched">{e.title}</Link>
              </h3>
              <p>{e.text}</p>
              <span className="explore-card__go" aria-hidden="true">Read more <Icon name="arrow" size={16} /></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Why work with us ---------------- */

export function Why() {
  return (
    <section id="why" className="section" aria-labelledby="why-title">
      <div className="site-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Why join Smart Stack</p>
            <h2 id="why-title" className="h2">Great care starts with a team that feels cared for</h2>
          </div>
          <p className="lead">
            We deliver personal, dementia, live-in, respite, overnight and palliative care across the UK. Our carers are the reason
            families trust us, so we invest in them first.
          </p>
        </div>
        <div className="why-grid">
          {WHY.map((w, i) => (
            <div key={w.title} className="why-card" data-reveal>
              <span className="why-card__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="icon-badge">
                <Icon name={w.icon} />
              </span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */

export function Services() {
  const [tab, setTab] = useState<'care' | 'treatment'>('care');
  const list = tab === 'care' ? CARE_SERVICES : TREATMENT_SERVICES;
  return (
    <section id="services" className="section section--tint" aria-labelledby="services-title">
      <div className="site-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Our services</p>
            <h2 id="services-title" className="h2">Care and treatment, in the comfort of home</h2>
          </div>
          <p className="lead">
            From everyday personal care to nurse-led treatment, our teams go into people's homes so they can stay where they feel
            safest. Whichever team you join, you will be part of real care that makes a difference.
          </p>
        </div>

        <div className="svc-tabs" role="tablist" aria-label="Service type">
          <button type="button" role="tab" id="svc-tab-care" aria-selected={tab === 'care'} aria-controls="svc-panel" className={tab === 'care' ? 'is-on' : ''} onClick={() => setTab('care')}>
            <Icon name="heart" size={18} /> Care at home <span className="svc-tabs__n">{CARE_SERVICES.length}</span>
          </button>
          <button type="button" role="tab" id="svc-tab-treatment" aria-selected={tab === 'treatment'} aria-controls="svc-panel" className={tab === 'treatment' ? 'is-on' : ''} onClick={() => setTab('treatment')}>
            <Icon name="plus" size={18} /> Treatment at home <span className="svc-tabs__n">{TREATMENT_SERVICES.length}</span>
          </button>
        </div>

        <div id="svc-panel" role="tabpanel" aria-labelledby={tab === 'care' ? 'svc-tab-care' : 'svc-tab-treatment'}>
          {tab === 'treatment' && (
            <p className="svc-note">
              <Icon name="shield" size={18} /> Treatment visits are carried out by registered nurses and clinically trained staff,
              following a plan agreed with the person's GP or hospital team.
            </p>
          )}
          <ul className={`svc-grid ${tab === 'treatment' ? 'svc-grid--treatment' : ''}`}>
            {list.map((sv) => (
              <li key={sv.title} className="svc">
                <span className="svc__icon"><Icon name={sv.icon} /></span>
                <div>
                  <h3>
                    {sv.title}
                    {tab === 'treatment' && <span className="tag tag--nurse">Nurse-led</span>}
                  </h3>
                  <p>{sv.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="svc-cta">
            {tab === 'treatment' ? (
              <>
                <p>Are you a nurse or healthcare assistant? Join our home treatment team.</p>
                <Link to="/roles?q=nurse" className="btn btn--primary">See nursing roles <Icon name="arrow" size={18} /></Link>
              </>
            ) : (
              <>
                <p>No experience? We train you for every one of these services.</p>
                <Link to="/roles?q=care" className="btn btn--primary">See care roles <Icon name="arrow" size={18} /></Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Benefits ---------------- */

export function Benefits() {
  return (
    <section id="benefits" className="section section--tint" aria-labelledby="benefits-title">
      <div className="site-container">
        <div className="section-head section-head--center">
          <p className="eyebrow">Benefits</p>
          <h2 id="benefits-title" className="h2">The things that make the day easier</h2>
          <p className="lead">Fair pay is the start. Here is everything else you get as part of the Smart Stack team.</p>
        </div>
        <ul className="benefit-grid">
          {BENEFITS.map((b) => (
            <li key={b.title} className="benefit" data-reveal>
              <span className="benefit__icon">
                <Icon name={b.icon} />
              </span>
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Training ---------------- */

export function Training() {
  return (
    <section id="training" className="section" aria-labelledby="training-title">
      <div className="site-container training">
        <div className="training__intro" data-reveal>
          <p className="eyebrow">Training & development</p>
          <h2 id="training-title" className="h2">You will never be thrown in at the deep end</h2>
          <p className="lead">
            Every new starter follows the same supported path, whatever their background. Training is paid, delivered by qualified
            trainers and recorded in your staff portal.
          </p>
          <ul className="ticks">
            <li><Icon name="check" size={18} /> Care Certificate for every new carer</li>
            <li><Icon name="check" size={18} /> Level 2, 3 and 5 Diplomas fully funded</li>
            <li><Icon name="check" size={18} /> Certificate expiry reminders, so you never fall behind</li>
          </ul>
        </div>
        <ol className="timeline">
          {TRAINING.map((t, i) => (
            <li key={t.title} data-reveal>
              <span className="timeline__dot">{i + 1}</span>
              <div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */

export function Testimonials() {
  const { reduced } = useMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;
  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % n), 6500);
    return () => window.clearInterval(id);
  }, [reduced, paused, n]);

  return (
    <section className="section testimonials" aria-labelledby="t-title" aria-roledescription="carousel">
      <div className="site-container">
        <div className="section-head section-head--center">
          <p className="eyebrow eyebrow--light">From our team</p>
          <h2 id="t-title" className="h2 h2--light">Hear it from the people who do it</h2>
        </div>
        <div className="t-stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          {TESTIMONIALS.map((t, k) => {
            const off = (k - i + n) % n;
            const pos = off === 0 ? 'is-current' : off === 1 ? 'is-next' : off === n - 1 ? 'is-prev' : 'is-hidden';
            return (
              <figure key={t.name} className={`t-card ${pos}`} aria-hidden={off !== 0} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
                <svg className="t-card__quote" viewBox="0 0 40 30" aria-hidden="true">
                  <path d="M0 30V18C0 7 6 1 16 0v6c-5 1-8 5-8 10h8v14H0Zm24 0V18C24 7 30 1 40 0v6c-5 1-8 5-8 10h8v14H24Z" fill="currentColor" />
                </svg>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="avatar" aria-hidden="true">{t.name.split(' ').map((p) => p[0]).join('')}</span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <div className="t-controls">
          <button type="button" className="round-btn" onClick={() => setI((x) => (x - 1 + n) % n)} aria-label="Previous testimonial">
            <Icon name="back" />
          </button>
          <div className="t-dots">
            {TESTIMONIALS.map((t, k) => (
              <button key={t.name} type="button" className={k === i ? 'is-on' : ''} aria-label={`Show testimonial ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
            ))}
          </div>
          <button type="button" className="round-btn" onClick={() => setI((x) => (x + 1) % n)} aria-label="Next testimonial">
            <Icon name="arrow" />
          </button>
        </div>
        <p className="t-note">Quotes shared by team members. Names shortened for privacy.</p>
      </div>
    </section>
  );
}

/* ---------------- How to apply ---------------- */

export function HowToApply() {
  return (
    <section id="apply-steps" className="section" aria-labelledby="steps-title">
      <div className="site-container">
        <div className="section-head section-head--center">
          <p className="eyebrow">How to apply</p>
          <h2 id="steps-title" className="h2">From application to first shift in five simple steps</h2>
          <p className="lead">Most people start within 2 to 4 weeks. We keep you updated at every stage.</p>
        </div>
        <ol className="steps">
          {APPLY_STEPS.map((s, i) => (
            <li key={s.title} className="step" data-reveal>
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="center">
          <Link to="/apply" className="btn btn--primary btn--lg">
            Start your application <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export function Faq() {
  return (
    <section id="faq" className="section section--tint" aria-labelledby="faq-title">
      <div className="site-container faq">
        <div className="faq__intro">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="h2">Questions people often ask</h2>
          <p className="lead">Cannot see your question? Call the recruitment team on <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>.</p>
        </div>
        <div className="faq__list">
          {FAQS.map((f) => (
            <details key={f.q} className="faq-item" data-reveal>
              <summary>
                <span>{f.q}</span>
                <span className="faq-item__icon" aria-hidden="true">
                  <Icon name="plus" size={18} />
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

type ContactErrors = Partial<Record<'name' | 'email' | 'phone' | 'message' | 'consent', string>>;

export function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [busy, setBusy] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? '').trim();
    const errs: ContactErrors = {};
    if (v('name').length < 2) errs.name = 'Please enter your name.';
    if (!emailOk(v('email'))) errs.email = 'Please enter a valid email address, like name@example.com.';
    if (v('phone') && !phoneOk(v('phone'))) errs.phone = 'Please enter a valid UK phone number.';
    if (v('message').length < 10) errs.message = 'Please write a short message (at least 10 characters).';
    if (!fd.get('consent')) errs.consent = 'Please agree so we can reply to you.';
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setBusy(true);
    setSendError(null);
    const form = e.currentTarget;
    api('/contact', {
      method: 'POST',
      body: JSON.stringify({ name: v('name'), email: v('email'), phone: v('phone') || undefined, message: v('message'), consent: true }),
    })
      .then(() => {
        form.reset();
        setSent(true);
      })
      .catch((err: unknown) => {
        const apiErr = err instanceof ApiError ? err : null;
        if (apiErr && Object.keys(apiErr.fields).length) setErrors(apiErr.fields as ContactErrors);
        setSendError(apiErr?.message ?? 'Something went wrong. Please try again.');
      })
      .finally(() => setBusy(false));
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="site-container contact">
        <div className="contact__info" data-reveal>
          <p className="eyebrow">Contact recruitment</p>
          <h2 id="contact-title" className="h2">Prefer to talk first? We would love to hear from you</h2>
          <ul className="contact__list">
            <li>
              <span className="icon-badge icon-badge--sm"><Icon name="phone" /></span>
              <div><small>Call us</small><a href={COMPANY.phoneHref}>{COMPANY.phone}</a></div>
            </li>
            <li>
              <span className="icon-badge icon-badge--sm"><Icon name="mail" /></span>
              <div><small>Email</small><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
            </li>
            <li>
              <span className="icon-badge icon-badge--sm"><Icon name="pin" /></span>
              <div><small>Office</small><address>{COMPANY.address.slice(1).join(', ')}</address></div>
            </li>
          </ul>
          <div className="hours">
            <h3>Office hours</h3>
            <dl>
              {COMPANY.hours.map(([d, h]) => (
                <div key={d}><dt>{d}</dt><dd>{h}</dd></div>
              ))}
            </dl>
          </div>
          <div className="mini-map" role="img" aria-label="Map showing our office in Birmingham, West Midlands">
            <svg viewBox="0 0 320 160" aria-hidden="true">
              <defs>
                <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse">
                  <path d="M16 0H0v16" fill="none" stroke="currentColor" strokeOpacity=".08" />
                </pattern>
              </defs>
              <rect width="320" height="160" fill="url(#grid)" />
              <path d="M-10 120C60 90 90 130 150 100s110-60 180-40" stroke="#cdd8c8" strokeWidth="10" fill="none" strokeLinecap="round" />
              <path d="M40-10c20 60 70 90 80 180M220-10c-10 70 20 110 60 180" stroke="#e9e1d5" strokeWidth="7" fill="none" />
              <circle cx="160" cy="72" r="26" fill="#234b3b" opacity=".12" />
              <circle cx="160" cy="72" r="8" fill="#234b3b" />
            </svg>
          </div>
        </div>

        <div className="contact__form-wrap" data-reveal>
          {sent ? (
            <div className="success" role="status">
              <span className="success__icon"><Icon name="check" size={32} /></span>
              <h3>Thank you, your message is on its way</h3>
              <p>A member of our recruitment team will reply within 1 working day.</p>
              <button type="button" className="btn btn--outline" onClick={() => setSent(false)}>Send another message</button>
            </div>
          ) : (
            <form ref={formRef} className="form" noValidate onSubmit={submit} aria-describedby="contact-note">
              <h3 className="form__title">Send us a message</h3>
              <Field label="Your name" name="name" error={errors.name} autoComplete="name" required />
              <div className="form__row">
                <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" required />
                <Field label="Phone (optional)" name="phone" type="tel" error={errors.phone} autoComplete="tel" />
              </div>
              <div className={`field ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="c-message">Message <span aria-hidden="true">*</span></label>
                <textarea id="c-message" name="message" rows={4} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : undefined} required />
                {errors.message && <p className="field__error" id="c-message-err">{errors.message}</p>}
              </div>
              <label className={`check ${errors.consent ? 'has-error' : ''}`}>
                <input type="checkbox" name="consent" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'c-consent-err' : undefined} />
                <span>I agree to Smart Stack Home Care using these details to reply to me, as set out in the privacy policy.</span>
              </label>
              {errors.consent && <p className="field__error" id="c-consent-err">{errors.consent}</p>}
              {sendError && (
                <div className="error-summary" role="alert">
                  <strong>{sendError}</strong>
                </div>
              )}
              <button className="btn btn--primary btn--block" type="submit" disabled={busy}>
                {busy ? 'Sending…' : 'Send message'}
              </button>
              <p className="muted small" id="contact-note">We reply within 1 working day. We never share your details.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Field({
  label,
  name,
  type = 'text',
  error,
  required,
  autoComplete,
  hint,
  defaultValue,
  inputMode,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  hint?: string;
  defaultValue?: string;
  inputMode?: 'text' | 'tel' | 'email' | 'numeric';
}) {
  const id = `f-${name}`;
  const desc = [hint ? `${id}-hint` : '', error ? `${id}-err` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      {hint && <p className="field__hint" id={`${id}-hint`}>{hint}</p>}
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={desc}
        required={required}
        defaultValue={defaultValue}
        inputMode={inputMode}
      />
      {error && <p className="field__error" id={`${id}-err`}>{error}</p>}
    </div>
  );
}

/* ---------------- CTA band ---------------- */

export function CtaBand() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="site-container cta-band__inner">
        <div>
          <h2 id="cta-title">Ready to make a difference, close to home?</h2>
          <p>Apply in 5 minutes. No CV needed. We will call you within 2 working days.</p>
        </div>
        <div className="cta-band__actions">
          <Link to="/apply" className="btn btn--light btn--lg">Apply now</Link>
          <a href={COMPANY.phoneHref} className="btn btn--outline-light btn--lg">Call {COMPANY.phone}</a>
        </div>
      </div>
    </section>
  );
}
