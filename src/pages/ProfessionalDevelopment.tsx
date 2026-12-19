import { ContactForm, EMAIL, NAME, PHONE } from '../components/ContactForm';
import { Icon } from '../components/Icon';
import { AccordionItem, Button, Section, usePageTitle } from '../components/ui';
import { CORE_COURSES, ROLE_COURSES, type Course } from '../data/courses';
import { AUDIENCES, CPD_IS, CPD_IS_NOT, CRITERIA, FAQS, FLAGSHIP, STEPS } from '../data/cpd';
import { COMPANY, IMAGES, img } from '../data/site';

function CourseCards({ courses }: { courses: Course[] }) {
  return (
    <ul className="cpd-cards cpd-cards--4">
      {courses.map((c) => (
        <li key={c.title} className="criterion course-card">
          <h4>{c.title}</h4>
          <p>{c.text}</p>
          <p className="chips">
            {c.practical && <span className="chip chip--practical">Hands-on + observed</span>}
            <span className="chip">{c.refresh}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function ProfessionalDevelopment() {
  usePageTitle('Professional Development');
  const { accredited, body, providerNumber } = COMPANY.cpd;
  return (
    <>
      <Section>
        <div className="photo-hero">
          <img src={img(IMAGES.training, 2000)} alt="Young woman focused on her laptop, holding a pen thoughtfully." />
        </div>
        <h1 className="h1 pd-title">Upskill. Stand Out. Put Your Best Foot Forward.</h1>

        <div className="pd-intro">
          <div>
            <h2>Training that care homes will accept.</h2>
            <p className="lead">
              The mandatory training for the carers we place, built to the standards care homes audit. Every course is mapped to Skills for
              Care statutory and mandatory training, the Care Certificate and the UK Core Skills Training Framework.
            </p>
            <p className="small">
              We supply carers to care homes, and care homes check worker files. That is why training is part of how we work: no carer is
              supplied until their mandatory training is in date and their practical competencies are signed off where required.
            </p>
            <ul className="checks">
              <li>✓ The mandatory core care homes expect</li>
              <li>✓ Practical skills taught hands-on and assessed in person</li>
              <li>✓ Assessment with an 80% pass mark</li>
              <li>✓ Certificates and records kept on your worker file</li>
              <li>✓ Built to the criteria independent CPD bodies assess</li>
            </ul>
            <Button to="#courses">See the courses</Button>
          </div>
          <div>
            <h2>Keeping it in date</h2>
            <p className="lead">Refresher training, at a glance.</p>
            <ul className="small refresh-list">
              <li>
                <strong>Most core subjects</strong>
                Every 3 years
              </li>
              <li>
                <strong>Basic life support</strong>
                At least every year
              </li>
              <li>
                <strong>Medication competency</strong>
                Reviewed every year
              </li>
            </ul>
            <p className="small">
              Some care homes ask for annual refreshers. If your client's terms are stricter, we follow the stricter requirement.
            </p>
            <Button to="#apply-for-a-course">Apply for a Course</Button>
          </div>
        </div>
      </Section>

      <Section tone="mist" id="courses">
        <h2 className="section-title">The mandatory training we run.</h2>
        <div className="criteria-group">
          <div className="criteria-group__head">
            <h3>The mandatory core</h3>
            <p>What care homes expect every carer to have.</p>
          </div>
          <CourseCards courses={CORE_COURSES} />
        </div>
        <div className="criteria-group">
          <div className="group-split">
            <img
              className="group-split__photo"
              src="/photos/training-hands-on.jpg"
              alt="Two women practising CPR on training mannequins in a workshop"
              loading="lazy"
            />
            <div className="criteria-group__head">
              <h3>Added for your role</h3>
              <p>Assisting and moving people, basic life support and medication need hands-on training and an observed competency check. Online theory alone is not enough.</p>
            </div>
          </div>
          <CourseCards courses={ROLE_COURSES} />
        </div>
      </Section>

      <Section>
        <div className="flagship">
          <div>
            <img
              className="flagship__photo"
              src="/photos/training-safeguarding.jpg"
              alt="A carer listening closely to an older woman as they talk"
              loading="lazy"
            />
            <p className="eyebrow-title flagship__tag">Our first course</p>
            <h2 className="section-title section-title--left cpd-title">{FLAGSHIP.title}</h2>
            <p>{FLAGSHIP.intro}</p>
            <Button to="#apply-for-a-course" solid>
              Apply for this course
            </Button>
          </div>
          <dl className="flagship__facts">
            {FLAGSHIP.facts.map(([term, detail]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="mist" id="criteria">
        <h2 className="section-title">How every course is built.</h2>
        {CRITERIA.map((g) => (
          <div key={g.group} className="criteria-group">
            <div className="criteria-group__head">
              <h3>{g.group}</h3>
              <p>{g.intro}</p>
            </div>
            <ul className={`cpd-cards cpd-cards--${g.items.length === 4 ? 4 : 3}`}>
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

      <Section>
        <div className="cpd-proof">
          <div>
            <h2 className="section-title section-title--left cpd-title">
              {accredited ? 'Independently reviewed. CPD accredited.' : 'Built to CPD criteria. Accreditation to follow.'}
            </h2>
            <p>
              {accredited
                ? 'Our courses have been reviewed by an independent CPD body against its standards, so the learning and the hours you earn can be trusted.'
                : 'We are preparing our courses for independent CPD accreditation. The accreditor and our provider number will appear here once a course has been approved.'}
            </p>
            <div className="cpd-badge">
              <svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M32 6 10 14v16c0 14 9.4 24.4 22 28 12.6-3.6 22-14 22-28V14L32 6Z" />
                {accredited && <path d="m22 32 7 7 13-14" />}
              </svg>
              <div>
                <strong>{accredited ? 'CPD accredited' : 'Built to CPD criteria'}</strong>
                <span>
                  {accredited
                    ? body
                      ? `Accredited by ${body}`
                      : 'Independently reviewed against CPD standards'
                    : 'Accreditation in preparation'}
                </span>
                {accredited && providerNumber && <span>Provider number: {providerNumber}</span>}
              </div>
            </div>
          </div>
          <div className="cpd-is">
            <h3 className="sub sub--sm">What CPD accreditation is</h3>
            <ul className="cpd-list cpd-list--yes">
              {CPD_IS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="sub sub--sm">And what it is not</h3>
            <ul className="cpd-list cpd-list--no">
              {CPD_IS_NOT.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="section-title">Who is our training for?</h2>
        <ul className="cpd-cards cpd-cards--3">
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
        <h2 className="section-title">Three steps to your certificate.</h2>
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
            <p>Tell us what you're after, and we'll see what we can arrange.</p>
          </div>
          <Button href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Can't Find the Course I want")}`}>Help me find my course</Button>
        </div>
      </Section>

      <Section tone="mist" id="apply-for-a-course">
        <h2 className="section-title section-title--left">Get Started Today!</h2>
        <div className="grid grid--2">
          <div>
            <h4 className="sub">Ready to get your training in date?</h4>
            <p>
              Whether you're getting ready for your first placement or refreshing certificates that are about to run out, fill in the form
              and we'll take care of the rest.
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
            note="We'll reply within one business day with dates, how the course is delivered and the fee."
            submitLabel="Send My Application"
            wideSubmit
          />
        </div>
      </Section>
    </>
  );
}
