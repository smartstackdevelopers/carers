import { Link } from 'react-router-dom';
import { SectionPage } from '../components/SectionPage';
import { HERO_IMAGES } from '../components/PageHero';
import { Icon } from '../components/Icon';
import { Roles } from '../components/Roles';
import { Journey } from '../components/Journey';
import { CareerPath } from '../components/CareerPath';
import { ScrollStory } from '../components/ScrollStory';
import { Benefits, Contact, CtaBand, Faq, HowToApply, Services, Testimonials, Training, Why } from '../components/Sections';
import { CARE_TREATMENT_STORY } from '../data/stories';
import { scrollToId } from '../scroll';

/* One page per topic. Each keeps its own route, title, breadcrumb and hero photo. */

const ApplyActions = ({ secondary }: { secondary?: { to: string; label: string } }) => (
  <>
    <Link to="/apply" className="btn btn--primary">
      Apply now <Icon name="arrow" size={18} />
    </Link>
    {secondary && (
      <Link to={secondary.to} className="btn btn--outline">
        {secondary.label}
      </Link>
    )}
  </>
);

export function RolesPage() {
  return (
    <SectionPage
      eyebrow="Open roles"
      docTitle="Open roles"
      title={<>Open roles <em>across the West Midlands</em></>}
      lead="Search every current vacancy, from your first care job to nursing and management. Filter by type of work, place and experience."
      image={HERO_IMAGES.roles}
      badge={{ icon: 'briefcase', title: 'New roles every week', text: 'Full-time, part-time and bank' }}
      actions={
        <button type="button" className="btn btn--primary" onClick={() => scrollToId('roles')}>
          Browse roles <Icon name="arrow" size={18} />
        </button>
      }
    >
      <Roles />
      <CtaBand />
    </SectionPage>
  );
}

export function ServicesPage() {
  return (
    <SectionPage
      eyebrow="Our services"
      docTitle="Our services"
      title={<>Care and treatment, <em>delivered at home</em></>}
      lead="The support our teams provide every day, from personal care and companionship to nurse-led treatment in people's own homes."
      image={HERO_IMAGES.services}
      badge={{ icon: 'heart', title: 'Care led by people', text: 'Personal, clinical and companionship' }}
      actions={<ApplyActions secondary={{ to: '/roles', label: 'See open roles' }} />}
    >
      <Services />
      <ScrollStory story={CARE_TREATMENT_STORY} />
      <CtaBand />
    </SectionPage>
  );
}

export function WhyPage() {
  return (
    <SectionPage
      eyebrow="Why join us"
      docTitle="Why join us"
      title={<>Why carers <em>choose Smart Stack</em></>}
      lead="A supportive team, rotas that respect your life and a real career path. Here is what working with us is like, in our carers' own words."
      image={HERO_IMAGES.why}
      badge={{ icon: 'users', title: 'A team that has your back', text: 'Mentors, on-call support, local office' }}
      actions={<ApplyActions secondary={{ to: '/why-join-us#journey', label: 'A day in the life' }} />}
    >
      <Why />
      <Journey />
      <Testimonials />
      <CtaBand />
    </SectionPage>
  );
}

export function CareerPage() {
  return (
    <SectionPage
      eyebrow="Career path"
      docTitle="Career path and training"
      title={<>Your career path <em>and training</em></>}
      lead="Five funded levels, from Care Assistant to Care Manager, with paid training and a named mentor at every step."
      image={HERO_IMAGES.career}
      badge={{ icon: 'graduation', title: 'Fully funded training', text: 'Care Certificate to Level 5' }}
      actions={<ApplyActions secondary={{ to: '/roles', label: 'See open roles' }} />}
    >
      <CareerPath />
      <Training />
      <CtaBand />
    </SectionPage>
  );
}

export function BenefitsPage() {
  return (
    <SectionPage
      eyebrow="Benefits"
      docTitle="Benefits"
      title={<>Benefits that <em>make the day easier</em></>}
      lead="Fair pay is only the start. Paid travel, free qualifications, wellbeing support and more, for every member of the team."
      image={HERO_IMAGES.benefits}
      badge={{ icon: 'pound', title: 'Paid travel time', text: 'Plus mileage for drivers' }}
      actions={<ApplyActions secondary={{ to: '/roles', label: 'See open roles' }} />}
    >
      <Benefits />
      <CtaBand />
    </SectionPage>
  );
}

export function HowToApplyPage() {
  return (
    <SectionPage
      eyebrow="How to apply"
      docTitle="How to apply"
      title={<>How to apply, <em>step by step</em></>}
      lead="A simple, friendly process. Most people go from application to first shift within two to four weeks."
      image={HERO_IMAGES.howToApply}
      badge={{ icon: 'clock', title: 'About 5 minutes', text: 'To send your application' }}
      actions={<ApplyActions secondary={{ to: '/faq', label: 'Read the FAQ' }} />}
    >
      <HowToApply />
      <CtaBand />
    </SectionPage>
  );
}

export function FaqPage() {
  return (
    <SectionPage
      eyebrow="FAQ"
      docTitle="Frequently asked questions"
      title={<>Frequently asked <em>questions</em></>}
      lead="Answers about experience, driving, DBS checks, training and pay. Still unsure? Our recruitment team is happy to help."
      image={HERO_IMAGES.faq}
      badge={{ icon: 'phone', title: 'Real people, quick replies', text: 'Within one working day' }}
      actions={
        <Link to="/contact" className="btn btn--outline">
          Ask our team <Icon name="arrow" size={18} />
        </Link>
      }
    >
      <Faq />
      <CtaBand />
    </SectionPage>
  );
}

export function ContactPage() {
  return (
    <SectionPage
      eyebrow="Contact"
      docTitle="Contact recruitment"
      title={<>Contact <em>our recruitment team</em></>}
      lead="Call, email or send a message. We reply within one working day."
      image={HERO_IMAGES.contact}
      badge={{ icon: 'mail', title: 'We reply in 1 working day', text: 'By phone, email or message' }}
    >
      <Contact />
    </SectionPage>
  );
}
