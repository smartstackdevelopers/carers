import { useEffect, useId, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY, IMAGES, img } from '../data/site';
import { Icon } from './Icon';

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === 'Home' ? 'Smart Care | Social Care Recruitment' : `${title} | Smart Care`;
  }, [title]);
}

type Tone = 'paper' | 'mist' | 'navy';

export function Section({ tone = 'paper', className = '', id, children }: { tone?: Tone; className?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={`section section--${tone} ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

/** Text on one half, a photo filling the other half. */
export function Split({
  image,
  alt = '',
  imageSide = 'right',
  tone = 'paper',
  className = '',
  eager = false,
  children,
}: {
  image: string;
  alt?: string;
  imageSide?: 'left' | 'right';
  tone?: Tone;
  className?: string;
  /** Load the photo straight away (use it for a photo at the top of the page). */
  eager?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={`split split--image-${imageSide} section--${tone} ${className}`}>
      <div className="split__text">{children}</div>
      <div className="split__media">
        <img src={img(image, 1400)} alt={alt} loading={eager ? 'eager' : 'lazy'} />
      </div>
    </section>
  );
}

/** Pill-shaped outline button. A `to` is a page on this site; an `href` is anything else (tel:, mailto:, external). */
export function Button({
  to,
  href,
  light = false,
  solid = false,
  className = '',
  children,
}: {
  to?: string;
  href?: string;
  light?: boolean;
  solid?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const cls = `btn${light ? ' btn--light' : ''}${solid ? ' btn--solid' : ''} ${className}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  const external = href?.startsWith('http');
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}

/** Scrolling line of text. Stands still for people who prefer less motion. */
export function Marquee({ text, tone = 'paper' }: { text: string; tone?: Tone }) {
  return (
    <div className={`marquee section--${tone}`}>
      <p className="sr-only">{text}</p>
      {/* Two identical halves, so moving the track by 50% loops without a jump. */}
      <div className="marquee__track" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i}>{text}</span>
        ))}
      </div>
    </div>
  );
}

export function AccordionItem({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`accordion__item${open ? ' is-open' : ''}`}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          {title}
          <Icon name="chevron" size={18} className={open ? 'flip' : ''} />
        </button>
      </h3>
      <div id={id} className="accordion__panel" hidden={!open}>
        {children}
      </div>
    </div>
  );
}

/** Opening hours, today in bold. */
export function Hours() {
  const today = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()];
  return (
    <table className="hours">
      <tbody>
        {COMPANY.hours.map(([day, time]) => (
          <tr key={day} className={day === today ? 'is-today' : undefined}>
            <th scope="row">{day}</th>
            <td>{time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Address and hours, side by side (Contact Us and How to apply). */
export function Visit({ showPhone = false }: { showPhone?: boolean }) {
  return (
    <div className="visit">
      <div>
        <h4 className="sub">Smart Care</h4>
        <p>{COMPANY.address}</p>
        {showPhone && (
          <p>
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          </p>
        )}
      </div>
      <div>
        <h4 className="sub">Hours</h4>
        <Hours />
      </div>
    </div>
  );
}

/** "Tell us who you are — we'll take it from there." (Home and Contact Us). */
export function WhoAreYou({ tone, dash = '-' }: { tone: Tone; dash?: string }) {
  return (
    <Section tone={tone}>
      <h2 className="section-title">Tell us who you are {dash} we'll take it from there.</h2>
      <div className="grid grid--2 who">
        <div>
          <h4 className="sub">I'm a Care Employer</h4>
          <img src={img(IMAGES.employer, 800)} alt="A manager and a candidate talking at an interview" loading="lazy" />
          <p>
            You need rigorous, reliable staff — fast. Whether it's an emergency shift or a permanent placement, we mobilise skilled
            professionals who already understand the weight of your responsibility.
          </p>
          <Button href={COMPANY.clientTeamHref}>Talk to our client team (24/7)</Button>
        </div>
        <div>
          <h4 className="sub">I'm a Care Professional</h4>
          <img src={img(IMAGES.professional, 800)} alt="A carer sharing a meal with a woman she supports" loading="lazy" />
          <p>
            You're skilled, dedicated, and serious about where you work next. We match you with placements that respect your experience —
            and connect you with employers who understand what good care actually looks like.
          </p>
          <Button href={COMPANY.recruiterHref}>Speak to a recruiter (8am - 5.30pm)</Button>
        </div>
      </div>
    </Section>
  );
}

/** "Ready to take the next step?" bar. */
export function NextStep({ to = '/contact-us', tone = 'paper' }: { to?: string; tone?: Tone }) {
  return (
    <Section tone={tone} className="section--tight">
      <div className="next-step">
        <div>
          <h3>Ready to take the next step?</h3>
          <p>Join us and discover what we can do for you.</p>
        </div>
        <Button to={to}>Get Started</Button>
      </div>
    </Section>
  );
}
