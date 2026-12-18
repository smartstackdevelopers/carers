import { ContactForm, EMAIL, NAME, PHONE } from '../components/ContactForm';
import { Button, Section, usePageTitle } from '../components/ui';
import { COURSES } from '../data/courses';
import { COMPANY, IMAGES, img } from '../data/site';

const STEPS = [
  ['01 — Apply Below', "Complete the application form with the course or courses you want. We'll take it from there."],
  ['02 — Receive Payment Link', "We'll send you a secure payment link — straightforward, no unnecessary steps."],
  ['03 — Confirm Payment', 'Share your proof of payment. A screenshot or confirmation email works perfectly.'],
  ['04 — Get Your Login', "Your login details land in your inbox. You're in — start learning straight away."],
  ['05 — Earn Your Certificate', "Complete your course. We'll issue your certificate by email. Carry it with pride."],
];

export default function ProfessionalDevelopment() {
  usePageTitle('Professional Development');
  return (
    <>
      <Section>
        <div className="photo-hero">
          <img src={img(IMAGES.training, 2000)} alt="Young woman focused on her laptop, holding a pen thoughtfully." />
        </div>
        <h1 className="h1 pd-title">Upskill. Stand Out. Put Your Best Foot Forward.</h1>

        <div className="pd-intro">
          <div>
            <h2>The best carers never stop learning.</h2>
            <p className="lead">
              Flexible, accredited online training built for social care professionals who are serious about their craft — and the people
              they look after.
              <br />
              The best carers never stop learning.
            </p>
            <p className="small">
              At PST Group, we've spent 25 years on the frontline of social care recruitment. We know what employers look for, what residents
              need, and what separates a good carer from a great one. Our training courses are built around those realities — practical,
              recognised, and designed to open doors.
            </p>
            <p className="small">
              Whether you're just starting out or adding to an established career, every certificate you earn is a statement of your
              commitment to the people in your care.
            </p>
            <ul className="checks">
              <li>✓ Certified in high-demand social care topics</li>
              <li>✓ Learn at your own pace, from anywhere in the UK</li>
              <li>✓ Certificates recognised by care employers nationwide</li>
              <li>✓ Backed by 25 years of frontline expertise</li>
              <li>✓ Enhance your CV and land roles faster</li>
            </ul>
          </div>
          <div>
            <h2>Pricing</h2>
            <p className="lead">Simple pricing. No hidden costs.</p>
            <p className="small">
              Invest in yourself at a price that makes sense. Pick a single course, or go all-in and get through as many as you like in seven
              days.
            </p>
            <p className="price">
              <strong>Single Course — £15</strong>
              Access to one course of your choice. Study at your own pace and collect your certificate on completion. <em>Per course</em>
            </p>
            <p className="price">
              <strong>All-Access Pass — £100 (Best Value)</strong>
              Unlimited access to every course for a full seven days. The smart choice if you're serious about levelling up fast.{' '}
              <em>7-day unlimited</em>
            </p>
            <Button to="#apply-for-a-course">Apply for a Course</Button>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="section-title">Five straightforward steps. No faff.</h2>
        <div className="steps-list">
          <h4 className="sub">How it Works</h4>
          <p>From application to certificate — we make the process as clean and simple as the care you deliver.</p>
          {STEPS.map(([title, text]) => (
            <div key={title}>
              <h4 className="sub sub--sm">{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="section-title">Our most popular courses</h2>
        <div className="grid grid--3 courses">
          {COURSES.map((c) => (
            <div key={c.title}>
              <h4 className="sub">{c.title}</h4>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="section--tight">
        <div className="next-step">
          <div>
            <h3>Can't see the course you need?</h3>
            <p>This is a fraction of what we offer — we run hundreds more. Tell us what you're after, and we'll sort it.</p>
          </div>
          <Button href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Can't Find the Course I want")}`}>Help me find my course</Button>
        </div>
      </Section>

      <Section tone="mist" id="apply-for-a-course">
        <h2 className="section-title section-title--left">Get Started Today!</h2>
        <div className="grid grid--2">
          <div>
            <h4 className="sub">Ready to invest in yourself?</h4>
            <p>
              Whether you're building your CV or advancing a career in social care you're already proud of, our courses are here to back you
              up. Fill in the form and we'll take care of the rest — simple, secure, and sorted.
            </p>
            <p>
              <strong>Need guidance on which course to choose?</strong>
              <br />
              Give us a call on <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> or email{' '}
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> — our team will point you in the right direction.
            </p>
          </div>
          <ContactForm
            heading="Training Application Form"
            subject="Training application (Professional Development page)"
            fields={[NAME, PHONE, EMAIL, { name: 'courses', label: "Course(s) You'd Like to Apply For", type: 'textarea', required: true }]}
            note="We'll respond with a secure payment link within one business day."
            submitLabel="Send My Application"
            wideSubmit
          />
        </div>
      </Section>
    </>
  );
}
