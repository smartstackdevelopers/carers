import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let tick: ((time: number) => void) | null = null;

export function startSmoothScroll() {
  if (lenis) return;
  lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: false });
  lenis.on('scroll', ScrollTrigger.update);
  tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
}

export function stopSmoothScroll() {
  if (tick) gsap.ticker.remove(tick);
  lenis?.destroy();
  lenis = null;
  tick = null;
}

const HEADER_OFFSET = -76;

export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
  if (lenis) {
    lenis.scrollTo(top, immediate ? { immediate: true, force: true } : {});
  } else {
    window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
  }
  return true;
}

/**
 * Page changes: freeze smooth scrolling so leftover wheel / trackpad momentum from the
 * previous page cannot carry the new page down, then jump straight to the top.
 */
export function holdScroll() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  lenis?.stop();
}

export function releaseScroll() {
  if (!lenis) return;
  lenis.resize();
  lenis.start();
}

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.4 });
  else window.scrollTo({ top: y, behavior: 'auto' });
}

export function scrollToTop() {
  lenis?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

export { gsap, ScrollTrigger };
