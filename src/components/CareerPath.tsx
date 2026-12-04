import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CAREER_LEVELS } from '../data/content';
import { useMotion } from '../motion';
import { gsap } from '../scroll';
import { Icon } from './Icon';

/**
 * Career path: five funded levels shown as an ascending staircase. The steps rise
 * with scroll (GSAP ScrollTrigger, scrubbed) and settle into place.
 */
export function CareerPath() {
  const { reduced } = useMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    // Bars grow upwards on wider screens and sideways on phones (where the ladder is a list).
    const mm = gsap.matchMedia(el);
    const build = (axis: 'scaleX' | 'scaleY') => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '.ladder', start: 'top 85%', end: 'bottom 60%', scrub: 0.6 },
      });
      tl.fromTo('.ladder__bar', { [axis]: 0 }, { [axis]: 1, ease: 'power2.out', stagger: 0.15, duration: 1 }).fromTo(
        '.ladder__label',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.6 },
        0.3,
      );
    };
    mm.add('(min-width: 641px)', () => build('scaleY'));
    mm.add('(max-width: 640px)', () => build('scaleX'));
    return () => mm.revert();
  }, [reduced]);

  return (
    <section id="career" ref={ref} className="section career" aria-labelledby="career-title">
      <div className="site-container career__grid">
        <div className="career__copy">
          <p className="eyebrow eyebrow--light">Your career path</p>
          <h2 id="career-title" className="h2 h2--light">
            Grow from your first shift <em>to leading a branch</em>
          </h2>
          <p className="lead lead--light">
            Every step is funded and supported, with protected time for learning and a named mentor at each level.
          </p>
          <Link to="/apply" className="btn btn--light">
            Start at level one <Icon name="arrow" size={18} />
          </Link>
        </div>

        <ol className="ladder" aria-label="Career levels">
          {CAREER_LEVELS.map((l, i) => (
            <li key={l.level} className="ladder__step" style={{ ['--h' as string]: `${20 + i * 14}%` }}>
              <div className="ladder__label">
                <span className="ladder__num">Level {l.level}</span>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </div>
              <span className="ladder__bar" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
