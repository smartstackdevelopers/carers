import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { useMotion } from '../motion';
import { gsap } from '../scroll';

export interface HeroImage {
  /** Story folder and 1-based frame number, e.g. ['care-treatment', 2] */
  frame: [folder: string, n: number];
  alt: string;
  /** Horizontal focus point of the subject (0 = left, 1 = right) */
  focusX?: number;
}

export interface HeroBadge {
  icon: string;
  title: string;
  text: string;
}

const src = ([folder, n]: [string, number], size: 'lg' | 'sm') => `/sequences/${folder}/${size}/frame_${String(n).padStart(2, '0')}.webp`;

/** All Care-at-home photos for each page, chosen so no page repeats another. */
export const HERO_IMAGES = {
  roles: { frame: ['care-treatment', 1], alt: 'A Smart Stack carer knocks on the front door of a client’s ivy-covered home.', focusX: 0.4 },
  services: { frame: ['care-treatment', 2], alt: 'A carer checks an older woman’s blood pressure in her living room.', focusX: 0.45 },
  why: { frame: ['care-treatment', 6], alt: 'A carer and an older woman laughing together on a sofa by the fire.', focusX: 0.45 },
  career: { frame: ['care-treatment', 9], alt: 'A carer and a nurse colleague reviewing care notes on a tablet.', focusX: 0.45 },
  benefits: { frame: ['care-treatment', 3], alt: 'A carer brings a mug of tea and biscuits to a client at the kitchen table.', focusX: 0.55 },
  howToApply: { frame: ['home-visit', 2], alt: 'A smiling carer is welcomed into a client’s hallway.', focusX: 0.6 },
  faq: { frame: ['home-visit', 9], alt: 'A carer shows a client her visit notes on a tablet.', focusX: 0.45 },
  contact: { frame: ['home-visit', 10], alt: 'A client smiles in her armchair as her carer says goodbye.', focusX: 0.6 },
  apply: { frame: ['home-visit', 3], alt: 'A carer smiles while checking a client’s blood pressure.', focusX: 0.45 },
  care: { frame: ['home-visit', 5], alt: 'A carer supports a client walking along her hallway.', focusX: 0.5 },
  clinical: { frame: ['home-visit', 4], alt: 'A carer hands a client her tablets with a glass of water.', focusX: 0.6 },
} satisfies Record<string, HeroImage>;

/**
 * Inner-page hero: breadcrumb, title and intro on the left, a framed photograph on
 * the right. Text rises in, the photo unveils and then drifts gently with scroll.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  image,
  badge,
  above,
  className = '',
  children,
}: {
  className?: string;
  crumbs: { to?: string; label: string }[];
  eyebrow?: string;
  title: ReactNode;
  lead: ReactNode;
  image: HeroImage;
  badge?: HeroBadge;
  above?: ReactNode;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { reduced } = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.page-hero__copy > *', { opacity: 0, y: 20, duration: 0.9, stagger: 0.07 })
        .from('.page-hero__frame', { clipPath: 'inset(10% 10% 10% 10% round 24px)', opacity: 0, duration: 1.3, ease: 'power2.out' }, 0.1)
        .from('.page-hero__frame img', { scale: 1.12, duration: 1.8, ease: 'power2.out' }, 0.1)
        .from('.page-hero__badge', { opacity: 0, y: 16, duration: 0.8 }, 0.7);
      // A slow drift as the page scrolls away.
      gsap.to('.page-hero__frame img', {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={ref} className={`page-hero page-hero--photo ${className}`.trim()}>
      <div className="site-container page-hero__grid">
        <div className="page-hero__copy">
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              {crumbs.map((c) => (
                <li key={c.label} aria-current={c.to ? undefined : 'page'}>
                  {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {above}
          <h1 className="h1-page">{title}</h1>
          <div className="lead">{lead}</div>
          {children}
        </div>

        <div className="page-hero__media">
          <figure className="page-hero__frame">
            <img
              src={src(image.frame, 'lg')}
              srcSet={`${src(image.frame, 'sm')} 768w, ${src(image.frame, 'lg')} 1280w`}
              sizes="(max-width: 900px) 100vw, 46vw"
              alt={image.alt}
              width={1280}
              height={720}
              fetchPriority="high"
              style={{ objectPosition: `${(image.focusX ?? 0.5) * 100}% 50%` }}
            />
          </figure>
          {badge && (
            <div className="page-hero__badge">
              <span className="icon-badge icon-badge--sm"><Icon name={badge.icon} size={20} /></span>
              <span>
                <strong>{badge.title}</strong>
                <small>{badge.text}</small>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
