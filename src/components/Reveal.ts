import { useEffect, type RefObject } from 'react';
import { useMotion } from '../motion';
import { gsap, ScrollTrigger } from '../scroll';

/**
 * Fades up every [data-reveal] element inside `root` as it scrolls into view.
 * With reduced motion the CSS keeps everything visible and nothing is animated.
 */
export function useReveal(root: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  const { reduced } = useMotion();
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // Only items owned by this root (nested roots manage their own items).
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)')).filter(
      (i) => (i.parentElement?.closest('[data-reveal-root]') ?? el) === el,
    );
    if (reduced) {
      items.forEach((i) => i.classList.add('is-in'));
      return;
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.08,
              clearProps: 'transform,opacity',
            },
          );
          // Inline styles from the tween now control visibility; the class keeps it visible afterwards.
          batch.forEach((b) => (b as HTMLElement).classList.add('is-in'));
        },
      });
    }, el);
    ScrollTrigger.refresh();
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, root, ...deps]);
}
