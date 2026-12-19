import { Button, Marquee, NextStep, Section, usePageTitle } from '../components/ui';
import { IMAGES, img } from '../data/site';

const FEATURES = [
  [
    'UK-based, around the clock',
    'A genuine 24-hour service, run from the UK. When a rota falls apart at 4am, someone who knows social care answers the phone — not a call centre, not a queue.',
  ],
  [
    'Experienced staff only',
    "Every professional we place holds a minimum of one year of UK experience in their specialism. We don't send people to learn on your floor.",
  ],
  [
    'Audit-ready worker files',
    'Before we supply a carer we hold their enhanced DBS, right to work, two references, ID, Care Certificate or qualification, mandatory training in date and practical competencies signed off where required. No one is supplied until every item is complete and in date.',
  ],
  [
    'Short-notice specialists',
    'Emergency cover is where we earn our reputation. When you need someone today, we mobilise quickly — and we plan contingency as standard, not as an afterthought.',
  ],
  [
    'Our app reaches your area, fast',
    'Every member of staff books shifts through the Smart Care app. That means when you need cover, we can reach a large pool of workers near your service in minutes — not hours.',
  ],
  [
    'Same faces, every time',
    'Within the app, we can set your service to only draw on staff who have worked with you before and been inducted — so you get genuine continuity of care, not a different face on every shift.',
  ],
];

const STEPS = [
  ['We talk', 'A real conversation about your service, the people you support, and the cover you need.'],
  ['We match', 'We mobilise experienced, vetted staff who fit your setting — by skill and suitability, not just availability.'],
  ['We induct', 'Staff are inducted to your service so they arrive ready, and your settings keep them in your pool for next time.'],
  ['We stay', 'A dedicated contact, available around the clock, for as long as you need us. No drift, no handovers to strangers.'],
];

const SPECIALISMS = [
  'Mental Health',
  'Elderly Care',
  'Autism',
  'Learning Disabilities',
  'Physical Disabilities',
  'Drug & Alcohol Recovery',
  'Homelessness',
  'Acquired Brain Injury',
];

/* Placeholder quotes from the sample site: replace with real, approved testimonials. */
const QUOTES = [
  {
    quote: 'a Registered Manager on short-notice cover. Ideally a specific moment: a weekend rota gap filled within the hour.]',
    name: '[Name]',
    role: 'Registered Manager, [Service]',
  },
  {
    quote: 'a Registered Manager on short-notice cover. Ideally a specific moment: a weekend rota gap filled within the hour.]',
    name: '[Name]',
    role: 'Registered Manager, [Service]',
  },
];

export default function OurClients() {
  usePageTitle('Our Clients');
  return (
    <>
      <section className="banner" style={{ backgroundImage: `url(${img(IMAGES.clientsHero, 2000)})` }}>
        <div>
          <h1 className="h1">The Clinical Partner You Can Count On.</h1>
          <Button href="tel:+447710063944" light>
            Talk to our Team
          </Button>
        </div>
      </section>

      <Section className="section--tight">
        <h2 className="eyebrow-title">TRUSTED BY CARE PROVIDERS ACROSS THE UK</h2>
        <div className="logos">
          <img src={img(IMAGES.londonCouncils, 420)} alt="London Councils" loading="lazy" />
          <img src={img(IMAGES.nhs, 360)} alt="NHS" loading="lazy" />
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="section-title">The Right Person. Every Time.</h2>
        <div className="features">
          {FEATURES.map(([title, text]) => (
            <div key={title}>
              <h4 className="sub">{title}</h4>
              <p className="small">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Marquee
        tone="paper"
        text="Anyone can fill a shift. We place the right people — experienced, vetted, and ready for the realities of social care."
      />

      <Section>
        <h2 className="section-title">Reach in minutes. Continuity for the long term.</h2>
        <div className="grid grid--2" style={{ alignItems: 'center' }}>
          <div>
            <h4 className="sub sub--sm">Continuity of care, built in - The Smart Care APP</h4>
            <p className="small">
              All of our staff book their shifts through our own app. When your service needs cover, we can reach a large pool of experienced
              workers in your area, very quickly — and fill the gap before it becomes a problem.
            </p>
          </div>
          <img src={img(IMAGES.app, 900)} alt="A smiling woman looking at her phone" loading="lazy" />
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="section-title">Getting started is simple.</h2>
        <div className="grid grid--4 steps">
          {STEPS.map(([title, text], i) => (
            <div key={title}>
              <span className="steps__num" aria-hidden="true">
                {i + 1}
              </span>
              <h4 className="sub sub--sm">
                <span className="sr-only">Step {i + 1}: </span>
                {title}
              </h4>
              <p className="small">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="section--tight">
        <div className="next-step">
          <div>
            <h3>Need cleaning staff as well?</h3>
            <p>We supply checked, trained cleaners to care homes, supported living and private homes.</p>
          </div>
          <Button to="/cleaning-services">Cleaning Services</Button>
        </div>
      </Section>

      <Section tone="navy">
        <div className="stats" style={{ ['--cols' as string]: 3 }}>
          <div className="stat">
            <strong>25 Years</strong>
            <span>Years of frontline social care experience</span>
          </div>
          <div className="stat">
            <strong>24/7</strong>
            <span>Emergency cover, answered by a person</span>
          </div>
          <div className="stat">
            <strong>1 Year</strong>
            <span>Minimum UK experience for every placement</span>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="section-title">Trust, in their words.</h2>
        <div className="grid grid--3 quotes">
          <figure className="quote">
            <span className="quote__mark" aria-hidden="true">“</span>
            <blockquote>{QUOTES[0].quote}</blockquote>
            <figcaption>
              <strong>{QUOTES[0].name}</strong>
              {QUOTES[0].role}
            </figcaption>
          </figure>
          <p className="quotes__label">WHAT PROVIDERS SAY</p>
          <figure className="quote">
            <span className="quote__mark" aria-hidden="true">“</span>
            <blockquote>{QUOTES[1].quote}</blockquote>
            <figcaption>
              <strong>{QUOTES[1].name}</strong>
              {QUOTES[1].role}
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="section-title">Specialists across the breadth of social care.</h2>
        <div className="specialists">
          {SPECIALISMS.map((s) => (
            <h4 className="sub" key={s}>
              {s}
            </h4>
          ))}
        </div>
      </Section>

      <Marquee
        tone="mist"
        text="We are not generalists who cover everything — We are specialists in each of the areas your service delivers."
      />

      <NextStep to="/contact-us" />

      <Marquee tone="paper" text="Available 24/7 for emergency cover" />
    </>
  );
}
