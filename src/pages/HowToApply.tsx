import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ContactForm, EMAIL, MESSAGE, NAME, PHONE } from '../components/ContactForm';
import { AccordionItem, Button, Section, Split, usePageTitle, Visit } from '../components/ui';
import { COMPANY, IMAGES, img } from '../data/site';

const CERTIFICATES = [
  'Manual Handling',
  'Infection Control',
  'First Aid',
  'Fire Safety',
  'Food Hygiene (carers only)',
  'Medication Administration',
  'Health & Safety',
  'Life Support',
  'Equality & Diversity',
  'Information Governance',
  'Safeguarding Adults',
  'Safeguarding Children',
  'Mental Capacity Act',
  'Understanding Learning Disabilities',
  'Autistic Spectrum Disorder',
];

export default function HowToApply() {
  usePageTitle('How to apply');
  const [note, setNote] = useState(false);

  return (
    <>
      <Split image={IMAGES.howToApply} alt="A younger hand gently holding an elderly hand, symbolizing care and support." imageSide="left" className="ha-hero">
        <p className="eyebrow">Join the Smart Care Network</p>
        <h1 className="h1">Your next placement starts here.</h1>
        <p>
          We don't just match CVs to job specs. We take the time to understand where you're at, where you want to go, and what kind of work
          brings out your best. If you're serious about Social Care, you're in the right place.
        </p>
        <div>
          <Button href={COMPANY.whatsappChannel}>Follow our WhatsApp channel</Button>
        </div>
      </Split>

      <Section tone="mist">
        <h2 className="section-title">Built for care professionals who take their work seriously.</h2>
        <div className="steps-list">
          <h4 className="sub sub--sm">We place the right people — not just available ones. Register with Smart Care and you can expect:</h4>
          <ul className="small">
            <li>A confidential consultation to understand your career goals</li>
            <li>A personalised service tailored to your individual needs and preferences</li>
            <li>Honest, practical guidance at every stage of the process</li>
            <li>A consultant who specialises in Social Care — not a generalist who dabbles in it</li>
          </ul>
          <p className="small">
            We work hard to get the right fit, not just any fit. That standard is why the majority of our registered candidates come to us
            through referrals from colleagues who've worked with us before.
          </p>
          <p className="small">
            <strong>
              <em>
                95% of our registered candidates have referred friends and colleagues to Smart Care.
                <br />
                That's the standard we hold ourselves to.
              </em>
            </strong>
          </p>
        </div>
      </Section>

      <Section>
        <h2 className="section-title" style={{ marginBottom: 24 }}>
          What we need from you — and why.
        </h2>
        <p className="center narrow" style={{ marginBottom: 56 }}>
          We hold ourselves to a high standard of compliance. That's not bureaucracy for its own sake, it's how we protect the people in care,
          the employers we work with, and you.
        </p>
        <div className="accordion">
          <AccordionItem title="01 - Experience in Care">
            <p>
              We require a minimum of one year's hands-on care experience in the UK. This is a non-negotiable standard — it's what allows us
              to make placements we can stand behind.
            </p>
          </AccordionItem>
          <AccordionItem title="02 - Enhanced DBS Check">
            <p>
              An Enhanced Disclosure and Barring Service check is required for all candidates before placement. If yours has expired or you
              don't have one, we'll guide you through the renewal process.
            </p>
          </AccordionItem>
          <AccordionItem title="03 - Right to Work in the UK">
            <p>
              We'll need to verify your right to work — a valid passport, visa, or share code. This is a legal requirement and applies to all
              candidates without exception.
            </p>
          </AccordionItem>
          <AccordionItem title="04 - Valid Training Certificates">
            <p>Before you can be placed, we'll need to confirm you hold up-to-date certificates across the following:</p>
            <ul>
              {CERTIFICATES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p>
              Don't have everything yet? You can complete any missing certificates through our training platform.{' '}
              <Link to="/professional-development">Visit the Professional Development Page</Link>
            </p>
          </AccordionItem>
          <AccordionItem title="05 - Two References">
            <p>
              We require two professional references — at least one of which should be from a Social Care setting. References must be
              verifiable and from within the last three years.
            </p>
            <p>For care assistants and support workers, we accept references from:</p>
            <ul>
              <li>A care home manager or another equivalent-level healthcare employer.</li>
              <li>A band-5 nurse or higher.</li>
              <li>A representative from an agency you've previously worked for in a healthcare role.</li>
            </ul>
            <p>
              We can accept one reference from a non-healthcare employer, as long as your healthcare reference can confirm at least six months
              of UK-based care experience.
            </p>
            <p>For nurses, we accept references from:</p>
            <ul>
              <li>A care home manager or another equivalent-level healthcare employer.</li>
              <li>A band-6 nurse or higher.</li>
              <li>A representative from an agency you've previously worked for in a healthcare role.</li>
            </ul>
            <p>
              <strong>Important:</strong> For both nurses and care assistants, one of your references must be from your most recent UK
              employer.
            </p>
          </AccordionItem>
          <AccordionItem title="06 - Proof of Address">
            <p>
              A utility bill, bank statement, or official letter dated within the last three months. Standard requirement — just confirms where
              you're based.
            </p>
          </AccordionItem>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="section-title">Got everything ready? Let's talk.</h2>
        <div className="grid grid--2" style={{ alignItems: 'center' }}>
          <div className="small">
            <p>
              <strong>Fill in the form and attach your CV.</strong>
            </p>
            <p>
              A member of the Smart Care team will be in touch to talk through the right roles for you, a real conversation, not an automated
              response.
            </p>
            <p>We aim to respond to all applications within one business day.</p>
            <h4 className="sub sub--sm" style={{ marginTop: 40 }}>
              Prefer to speak to someone first?
            </h4>
            <p>
              Call us on <a href={COMPANY.recruitLineHref}>{COMPANY.recruitLine}</a>
              <br />
              or email
              <br />
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
            <p>We're happy to have an informal chat before you apply.</p>
            {note ? (
              <ContactForm heading="Send a note" subject="Note (How to apply page)" fields={[NAME, EMAIL, { ...MESSAGE, required: true }]} />
            ) : (
              <button type="button" className="btn" onClick={() => setNote(true)}>
                Send a note
              </button>
            )}
          </div>
          <img className="side-photo" src={img(IMAGES.letsTalk, 1000)} alt="A care professional smiling" loading="lazy" />
        </div>
      </Section>

      <Section id="apply-now">
        <h2 className="section-title" style={{ marginBottom: 40 }}>
          Apply now!
        </h2>
        <ContactForm
          heading="Drop us a line!"
          subject="Job application (How to apply page)"
          fields={[
            NAME,
            { ...PHONE, label: 'Phone Number' },
            EMAIL,
            { name: 'roleType', label: 'Type of role you are looking For' },
            { name: 'locations', label: 'Preferred locations' },
            MESSAGE,
          ]}
          cvLabel="Upload Your CV"
        />
        <Visit showPhone />
      </Section>
    </>
  );
}
