import { useEffect, useRef } from 'react';
import { Hero } from '../components/Hero';
import { Journey } from '../components/Journey';
import { Roles } from '../components/Roles';
import { CareerPath } from '../components/CareerPath';
import { ScrollStory } from '../components/ScrollStory';
import { Benefits, Contact, CtaBand, Faq, HowToApply, Services, Stats, Testimonials, Training, Why } from '../components/Sections';
import { useReveal } from '../components/Reveal';
import { CARE_TREATMENT_STORY, HOME_VISIT_STORY } from '../data/stories';

export default function Home() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  useEffect(() => {
    document.title = 'Careers at Smart Stack Home Care | Carer jobs in the UK';
  }, []);
  return (
    <div ref={ref} data-reveal-root>
      <Hero />
      <Stats />
      <ScrollStory story={HOME_VISIT_STORY} />
      <Why />
      <Services />
      <ScrollStory story={CARE_TREATMENT_STORY} />
      <Roles />
      <Journey />
      <CareerPath />
      <Benefits />
      <Training />
      <Testimonials />
      <HowToApply />
      <Faq />
      <Contact />
      <CtaBand />
    </div>
  );
}
