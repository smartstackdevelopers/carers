import { useEffect, useRef } from 'react';
import { Hero } from '../components/Hero';
import { FeaturedRoles } from '../components/Roles';
import { ScrollStory } from '../components/ScrollStory';
import { CtaBand, Explore, Stats, Testimonials } from '../components/Sections';
import { useReveal } from '../components/Reveal';
import { HOME_VISIT_STORY } from '../data/stories';

/** Home: an overview that links out to the separate pages (services, benefits, FAQ …). */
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
      <FeaturedRoles />
      <Explore />
      <Testimonials />
      <CtaBand />
    </div>
  );
}
