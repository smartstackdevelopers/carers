import { Link } from 'react-router-dom';
import { ContactForm, EMAIL, MESSAGE, NAME, PHONE } from '../components/ContactForm';
import { Icon } from '../components/Icon';
import { Button, Section, Split, usePageTitle } from '../components/ui';
import { ROLES } from '../data/roles';
import { COMPANY } from '../data/site';

// Photos are in public/photos (credits in public/photos/CREDITS.md). `position` is where the photo is cropped to fit the card.
const SETTINGS = [
  {
    title: 'Care homes',
    text: 'Daily cleaning and deep cleans for residential and nursing homes, built around your routines and your infection control procedures.',
    photo: '/photos/cleaning-care-home.jpg',
    alt: 'A cleaner in an orange apron with a bucket in a bright room',
    position: '50% 40%',
  },
  {
    title: 'Supported living and day services',
    text: 'Reliable cleaning for shared houses, flats and day centres, so the people who live and spend time there are in a safe, pleasant place.',
    photo: '/photos/cleaning-supported-living.jpg',
    alt: 'A smiling cleaner wearing rubber gloves and holding a cloth by a window',
    position: '50% 35%',
  },
  {
    title: 'Private homes',
    text: 'Domestic cleaning for people we support, so they can stay comfortable and independent at home.',
    photo: '/photos/cleaning-homes.jpg',
    alt: 'A cleaner mopping the floor of a living room',
    position: '50% 80%',
  },
];

const INCLUDED = [
  ['Daily and routine cleaning', 'Bedrooms, bathrooms, lounges, corridors and kitchens, to your cleaning schedule.'],
  ['Deep cleans', 'Periodic top-to-bottom cleans, and one-off cleans before a new resident arrives.'],
  ['Infection prevention and control', 'Colour-coded equipment, high-touch surfaces and cleaning that follows your procedures.'],
  ['Kitchens and dining areas', 'Clean, safe food areas. Staff who work in kitchens hold food hygiene training.'],
  ['Laundry and linen', 'Bed linen and laundry, where it is part of the plan we agree with you.'],
  ['Waste and spillages', 'Safe handling of waste and spillages, with hazards reported straight away.'],
];

const CHECKS = [
  'Right to work in the UK and proof of identity',
  'Two professional references',
  'Enhanced DBS check where the setting needs it',
  'Mandatory training in date before they start',
];

const TRAINING = [
  'Infection prevention and control',
  'Health and safety',
  'Fire safety',
  'Moving and handling objects',
  'Food hygiene, for kitchen work',
];

const STEPS = [
  ['Tell us what you need', 'A short conversation about your setting, the hours and the cleaning you need.'],
  ['We match and agree a plan', 'We choose checked, trained staff who suit your setting and agree the plan and price with you.'],
  ['We supply and stay in touch', 'Your cleaner arrives ready to start, and you have a named contact at Smart Care if anything changes.'],
];

export default function CleaningServices() {
  usePageTitle('Cleaning Services');
  const openJobs = ROLES.filter((r) => r.category === 'Cleaning').length;

  return (
    <>
      <Split
        image="/photos/cleaning-hero.jpg"
        alt="Two cleaners making a bed together in a bright bedroom"
        imageSide="right"
        tone="navy"
        className="svc-hero"
        eager
      >
        <p className="eyebrow-title svc-hero__tag">CLEANING SERVICES</p>
        <h1 className="h1">Cleaning that keeps care settings safe.</h1>
        <p className="lead">
          Cleaning staff for care homes, supported living and the homes of the people we support. Checked, trained and backed by the same
          team that supplies our carers.
        </p>
        <div className="svc-hero__actions">
          <Button to="#enquire" light>
            Ask about cleaning
          </Button>
          <Button to="/jobs?area=Cleaning" light>
            Cleaning jobs
          </Button>
        </div>
      </Split>

      <Section>
        <h2 className="section-title">Where we clean.</h2>
        <ul className="cpd-cards cpd-cards--3 photo-cards">
          {SETTINGS.map((s) => (
            <li key={s.title} className="criterion photo-card">
              <img src={s.photo} alt={s.alt} loading="lazy" style={{ objectPosition: s.position }} />
              <div className="photo-card__body">
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <h2 className="section-title">What's included.</h2>
        <ul className="cpd-cards cpd-cards--3">
          {INCLUDED.map(([title, text]) => (
            <li key={title} className="criterion">
              <span className="criterion__tick">
                <Icon name="check" size={18} aria-hidden="true" />
              </span>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">Cleaning staff you can trust.</h2>
        <div className="svc-trust">
          <img
            className="svc-trust__photo"
            src="/photos/cleaning-team.jpg"
            alt="A team of three cleaners in orange overalls with their cleaning equipment"
            loading="lazy"
          />
          <div className="svc-trust__lists">
            <div>
              <h3 className="sub sub--sm">Checked before they start</h3>
              <ul className="cpd-list cpd-list--yes">
                {CHECKS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="sub sub--sm">Trained for care settings</h3>
              <ul className="cpd-list cpd-list--yes">
                {TRAINING.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="small">
                We check training is in date before we supply anyone. See our <Link to="/professional-development">mandatory training</Link>.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="section-title">How it works.</h2>
        <ol className="cpd-steps">
          {STEPS.map(([title, text]) => (
            <li key={title} className="cpd-step">
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="section--tight">
        <div className="next-step">
          <div>
            <h3>Looking for cleaning work?</h3>
            <p>
              {openJobs
                ? `We have ${openJobs} cleaning ${openJobs === 1 ? 'job' : 'jobs'} open now. See the pay, hours and what we need from you.`
                : 'Send us your CV and we will call you when the right cleaning job comes up.'}
            </p>
          </div>
          <Button to="/jobs?area=Cleaning">See cleaning jobs</Button>
        </div>
      </Section>

      <Section tone="mist" id="enquire">
        <h2 className="section-title section-title--left">Ask about cleaning.</h2>
        <div className="grid grid--2">
          <div>
            <h4 className="sub">Tell us what you need.</h4>
            <p>
              Fill in the form and a member of the Smart Care team will be in touch within one business day to talk through your setting and
              the cleaning you need.
            </p>
            <p>
              <strong>Prefer to speak to someone?</strong>
              <br />
              Call us on <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> or email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
            </p>
          </div>
          <ContactForm
            heading="Cleaning Services Enquiry"
            subject="Cleaning service enquiry (Cleaning Services page)"
            fields={[
              NAME,
              PHONE,
              EMAIL,
              { name: 'setting', label: 'Type of setting (care home, supported living, private home)' },
              { name: 'location', label: 'Where do you need cleaning?' },
              MESSAGE,
            ]}
            note="We'll reply within one business day."
            submitLabel="Send Enquiry"
            wideSubmit
          />
        </div>
      </Section>
    </>
  );
}
