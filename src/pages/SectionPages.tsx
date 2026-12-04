import { SectionPage } from '../components/SectionPage';
import { Roles } from '../components/Roles';
import { Journey } from '../components/Journey';
import { CareerPath } from '../components/CareerPath';
import { ScrollStory } from '../components/ScrollStory';
import { Benefits, Contact, CtaBand, Faq, HowToApply, Services, Testimonials, Training, Why } from '../components/Sections';
import { CARE_TREATMENT_STORY } from '../data/stories';

/* One page per topic. Each keeps its own route, title and breadcrumb. */

export function RolesPage() {
  return (
    <SectionPage
      eyebrow="Open roles"
      docTitle="Open roles"
      title={<>Open roles <em>across the West Midlands</em></>}
      lead="Search every current vacancy, from your first care job to nursing and management. Filter by type of work, place and experience."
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
    >
      <Contact />
    </SectionPage>
  );
}
