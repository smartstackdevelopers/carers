import { BrandIcon } from '../components/Icon';
import { ContactForm, EMAIL, MESSAGE, NAME } from '../components/ContactForm';
import { Button, Section, Split, usePageTitle, Visit, WhoAreYou } from '../components/ui';
import { COMPANY, IMAGES } from '../data/site';

export default function ContactUs() {
  usePageTitle('Contact Us');
  return (
    <>
      <Split image={IMAGES.contact} alt="A smiling older woman stretching her arms" tone="navy" className="contact-hero">
        <h1 className="h1">You're Never Walking Alone on the Frontline.</h1>
        <h2>We're Here When You Need Us</h2>
        <p>
          Whether you're a care employer in need of safe hands, or a support worker ready for your next placement — our team picks up.
          Always.
        </p>
      </Split>

      <WhoAreYou tone="paper" dash="—" />

      <Section tone="mist" className="center">
        <h2 className="section-title">Real people. Real responses.</h2>
        <div className="narrow">
          <h4 className="sub sub--sm">
            We're a team, not a ticket system. When you contact Smart Care, someone who knows the social care sector answers.
          </h4>
          <p className="small">
            <strong>Out of Hours Cover</strong>
            <br />
            <strong>We're available 24/7 for emergency cover.</strong>
          </p>
          <p className="small">Short-notice shifts, rota emergencies, urgent placements — message us on WhatsApp any time, day or night.</p>
          <Button href={COMPANY.whatsapp} solid>
            <BrandIcon name="WhatsApp" size={20} /> Message us on WhatsApp - 24/7
          </Button>

          <h4 className="sub sub--sm" style={{ marginTop: 56 }}>
            Direct Line
          </h4>
          <p className="small">
            <a href={COMPANY.directLineHref}>{COMPANY.directLine}</a>
            <br />
            Call us directly — someone from the team will pick up.
          </p>
          <p className="small">
            Email
            <br />
            <a href={`mailto:${COMPANY.directEmail}`}>{COMPANY.directEmail}</a>
            <br />
            Placements, enquiries and general correspondence.
          </p>
        </div>
      </Section>

      <Section>
        <h2 className="section-title" style={{ marginBottom: 24 }}>
          Send us a message
        </h2>
        <p className="center lead" style={{ marginBottom: 40 }}>
          Fill in the form below and a member of the Smart Care team will be in touch within one business day.
        </p>
        <ContactForm subject="Website message (Contact Us page)" fields={[NAME, EMAIL, { ...MESSAGE, required: true }]} />

        <div className="center" style={{ marginTop: 96 }}>
          <h4 className="sub">Based in Harrow. Operating nationwide.</h4>
          <p>Our head office is in Harrow, but our reach isn't. We place staff and support care organisations across the UK.</p>
        </div>
        <Visit />
      </Section>
    </>
  );
}
