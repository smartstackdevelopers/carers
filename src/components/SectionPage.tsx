import { useEffect, useRef, type ReactNode } from 'react';
import { useReveal } from './Reveal';
import { PageHero, type HeroBadge, type HeroImage } from './PageHero';

/**
 * Shared layout for the separate content pages (Services, Benefits, FAQ …):
 * a photo page header with breadcrumb, title and intro, then the page's sections.
 */
export function SectionPage({
  title,
  lead,
  eyebrow,
  docTitle,
  image,
  badge,
  actions,
  children,
}: {
  title: ReactNode;
  lead: string;
  eyebrow: string;
  docTitle: string;
  image: HeroImage;
  badge?: HeroBadge;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  useEffect(() => {
    document.title = `${docTitle} | Smart Stack Home Care Careers`;
  }, [docTitle]);

  return (
    <div ref={ref} data-reveal-root>
      <PageHero
        className="page-hero--section"
        crumbs={[{ to: '/', label: 'Careers' }, { label: eyebrow }]}
        title={title}
        lead={lead}
        image={image}
        badge={badge}
      >
        {actions && <div className="page-hero__actions">{actions}</div>}
      </PageHero>
      {children}
    </div>
  );
}
