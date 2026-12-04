import { useEffect, useRef } from 'react';
import { JOURNEY } from '../data/content';
import { useMotion } from '../motion';
import { gsap } from '../scroll';

/**
 * "A day in the life": an editorial timeline. A thin line draws down the page as you
 * scroll and each moment of the day comes into focus.
 * (Placeholder for a scroll-played video once real footage is supplied.)
 */
export function Journey() {
  const { reduced } = useMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.day__line-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.day__list', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } },
      );
      gsap.utils.toArray<HTMLElement>('.day__item').forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: item, start: 'top 80%', end: 'top 55%', scrub: true },
          },
        );
      });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="journey" ref={ref} className="section day" aria-labelledby="journey-title">
      <div className="site-container day__grid">
        <div className="day__intro">
          <p className="eyebrow">A day in the life</p>
          <h2 id="journey-title" className="h2">What a day as a Smart Stack carer really looks like</h2>
          <p className="lead">
            Structured, supported and never rushed. Every visit is planned around the person, with your care manager and our on-call
            team one call away.
          </p>
        </div>
        <div className="day__list-wrap">
          <span className="day__line" aria-hidden="true">
            <span className="day__line-fill" />
          </span>
          <ol className="day__list">
            {JOURNEY.map((c) => (
              <li key={c.time} className="day__item">
                <time className="day__time">{c.time}</time>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
