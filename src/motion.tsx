import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';

interface MotionState {
  reduced: boolean;
  systemReduced: boolean;
  userPref: 'auto' | 'reduce' | 'full';
  setUserPref: (p: 'auto' | 'reduce' | 'full') => void;
  webgl: boolean;
}

const MotionContext = createContext<MotionState | null>(null);
const STORAGE_KEY = 'ss-motion-pref';

function detectWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [userPref, setPref] = useState<'auto' | 'reduce' | 'full'>(() => {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'reduce' || v === 'full' ? v : 'auto';
  });
  const [webgl] = useState(detectWebGL);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setSystemReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const setUserPref = useCallback((p: 'auto' | 'reduce' | 'full') => {
    setPref(p);
    if (p === 'auto') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, p);
  }, []);

  const reduced = userPref === 'reduce' || (userPref === 'auto' && systemReduced);

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reduced);
  }, [reduced]);

  return (
    <MotionContext.Provider value={{ reduced, systemReduced, userPref, setUserPref, webgl }}>{children}</MotionContext.Provider>
  );
}

export function useMotion() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error('useMotion must be used inside MotionProvider');
  return ctx;
}

/** True once the element has come within `margin` of the viewport (stays true). */
export function useNearViewport(ref: RefObject<Element | null>, margin = '400px') {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);
  return near;
}

/** Live visibility (true while on screen), used to pause render loops. */
export function useOnScreen(ref: RefObject<Element | null>, margin = '100px') {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => setOn(entries[0]?.isIntersecting ?? false), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return on;
}

/**
 * Scroll progress (0..1) through a tall section whose child is position: sticky.
 * Calls `onProgress` on every animation frame the page scrolls; no React re-render.
 */
export function useSectionProgress(ref: RefObject<HTMLElement | null>, onProgress: (p: number) => void) {
  const cb = useRef(onProgress);
  cb.current = onProgress;
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      cb.current(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}
