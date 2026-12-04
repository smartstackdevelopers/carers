import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from './Reveal';
import { useMotion } from '../motion';
import { gsap } from '../scroll';

/**
 * Shared layout for the separate content pages (Services, Benefits, FAQ …):
 * an ivory page header with breadcrumb, title and intro, then the page's sections.
 */
export function SectionPage({
  title,
  lead,
  eyebrow,
  docTitle,
  children,
}: {
  title: ReactNode;
  lead: string;
  eyebrow: string;
  docTitle: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { reduced } = useMotion();
  useReveal(ref);

  useEffect(() => {
    document.title = `${docTitle} | Smart Stack Home Care Careers`;
  }, [docTitle]);

  useEffect(() => {
    if (reduced || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.page-hero__inner > *', { opacity: 0, y: 18, duration: 0.9, ease: 'power3.out', stagger: 0.07 });
    }, heroRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={ref} data-reveal-root>
      <section ref={heroRef} className="page-hero page-hero--section">
        <div className="site-container page-hero__inner">
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              <li><Link to="/">Careers</Link></li>
              <li aria-current="page">{eyebrow}</li>
            </ol>
          </nav>
          <h1 className="h1-page">{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </section>
      {children}
    </div>
  );
}
