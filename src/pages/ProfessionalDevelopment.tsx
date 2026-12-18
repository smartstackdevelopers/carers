import { ContactForm, EMAIL, NAME, PHONE } from '../components/ContactForm';
import { Icon } from '../components/Icon';
import { AccordionItem, Button, Section, usePageTitle } from '../components/ui';
import { COURSES } from '../data/courses';
import { AUDIENCES, COMPARISON, CRITERIA, FAQS, STEPS } from '../data/cpd';
import { COMPANY, IMAGES, img } from '../data/site';

export default function ProfessionalDevelopment() {
  usePageTitle('Professional Development');
  const { body, providerNumber } = COMPANY.cpd;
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
              Flexible, CPD accredited online training built for social care professionals who are serious about their craft — and the people
              they look after.
              <br />
              The best carers never stop learning.
            </p>
            <p className="small">
              At Smart Care, we've spent 25 years on the frontline of social care recruitment. We know what employers look for, what residents
              need, and what separates a good carer from a great one. Our training courses are built around those realities — practical,
              recognised, and designed to open doors.
            </p>
            <p className="small">
              Whether you're just starting out or adding to an established career, every certificate you earn is a statement of your
              commitment to the people in your care.
            </p>
            <ul className="checks">
              <li>✓ CPD accredited, so your learning hours and certificate count</li>
              <li>✓ Learn at your own pace, from anywhere in the UK</li>
              <li>✓ Certificates recognised by care employers nationwide</li>
              <li>✓ Backed by 25 years of frontline expertise</li>
              <li>✓ Enhance your CV and land roles faster</li>
            </ul>
            <Button to="#criteria">See the CPD criteria</Button>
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
        <div className="cpd-proof">
          <div>
            <h2 className="section-title section-title--left cpd-title">Anyone can create a course. Few can prove its quality.</h2>
            <p>
              Anyone can put a course online and call it CPD. A CPD accredited course has been reviewed by an independent body, against set
              standards, before it can carry the mark.
            </p>
            <p>
              For you, that means learning your employer, your inspector and your regulator can trust — and hours that really count towards
              your CPD record.
            </p>
            <div className="cpd-badge">
              <svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M32 6 10 14v16c0 14 9.4 24.4 22 28 12.6-3.6 22-14 22-28V14L32 6Z" />
                <path d="m22 32 7 7 13-14" />
              </svg>
              <div>
                <strong>CPD accredited</strong>
                <span>{body ? `Accredited by ${body}` : 'Independently reviewed against CPD standards'}</span>
                {providerNumber && <span>Provider number: {providerNumber}</span>}
              </div>
            </div>
          </div>

          <div className="cpd-compare-wrap">
            <h3 className="sub sub--sm">Self-declared quality, or independently verified?</h3>
            <table className="cpd-compare">
              <caption className="sr-only">What a self-declared course and an independently verified CPD course each guarantee</caption>
              <thead>
                <tr>
                  <th scope="col">What to look for</th>
                  <th scope="col">Self-declared</th>
                  <th scope="col">CPD accredited</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((point) => (
                  <tr key={point}>
                    <th scope="row">{point}</th>
                    <td>Not guaranteed</td>
                    <td className="cpd-compare__yes">
                      <Icon name="check" size={18} aria-hidden="true" />
                      <span>Yes</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section id="criteria">
        <h2 className="section-title">The criteria every one of our courses meets.</h2>
        {CRITERIA.map((g) => (
          <div key={g.group} className="criteria-group">
            <div className="criteria-group__head">
              <h3>{g.group}</h3>
              <p>{g.intro}</p>
            </div>
            <ul className="cpd-cards cpd-cards--3">
              {g.items.map((c) => (
                <li key={c.title} className="criterion">
                  <span className="criterion__tick">
                    <Icon name="check" size={18} aria-hidden="true" />
                  </span>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section tone="mist">
        <h2 className="section-title">Who is our CPD training for?</h2>
        <ul className="cpd-cards cpd-cards--4">
          {AUDIENCES.map((a) => (
            <li key={a.title} className="criterion">
              <h4>{a.title}</h4>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
        <p className="center cpd-cta">
          <Button to="#apply-for-a-course" solid>
            Apply for a Course
          </Button>
        </p>
      </Section>

      <Section>
        <h2 className="section-title">Three steps to your CPD certificate.</h2>
        <ol className="cpd-steps">
          {STEPS.map((s) => (
            <li key={s.title} className="cpd-step">
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="mist">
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

      <Section>
        <h2 className="section-title">CPD, clearly explained.</h2>
        <div className="accordion">
          {FAQS.map((f) => (
            <AccordionItem key={f.q} title={f.q}>
              <p>{f.a}</p>
            </AccordionItem>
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
