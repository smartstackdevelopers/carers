import { useCallback, useEffect, useRef, useState } from 'react';
import type { Story } from '../data/stories';
import { useMotion, useNearViewport } from '../motion';
import { gsap, ScrollTrigger, scrollToY } from '../scroll';

const VH_PER_FRAME = 45;
const MAX_DPR = 1.5;

const pad = (n: number) => String(n).padStart(2, '0');
const frameSrc = (folder: string, size: 'lg' | 'sm', i: number) => `/sequences/${folder}/${size}/frame_${pad(i + 1)}.webp`;
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Static, accessible version: used with reduced motion. */
function StoryGallery({ story }: { story: Story }) {
  return (
    <section id={story.id} aria-labelledby={`${story.id}-title`} className="bg-charcoal py-20 text-white md:py-28">
      <div className="site-container">
        <p className="eyebrow eyebrow--light">{story.eyebrow.split('·')[0].trim()}</p>
        <h2 id={`${story.id}-title`} className="h2 h2--light max-w-3xl">
          {story.title}
        </h2>
        <p className="lead lead--light mb-10">{story.intro}</p>
        <ol className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {story.frames.map((f, i) => (
            <li key={f.title} className="overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
              <figure className="m-0">
                <img
                  src={frameSrc(story.folder, 'sm', i)}
                  alt={f.alt}
                  loading="lazy"
                  decoding="async"
                  width={768}
                  height={432}
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="p-5">
                  <span className="text-xs font-semibold tracking-wide text-sage">
                    {pad(i + 1)} / {pad(story.frames.length)}
                  </span>
                  <h3 className="mt-1 mb-1 font-head text-lg text-white">{f.title}</h3>
                  <p className="m-0 text-sm text-white/70">{f.text}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * Pinned, scroll-scrubbed photo story. GSAP ScrollTrigger maps scroll position to a
 * frame position; frames cross-fade with a slow cinematic zoom on a <canvas>.
 */
function ScrollStoryPlayer({ story }: { story: Story }) {
  const n = story.frames.length;
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const captionRef = useRef<HTMLDivElement>(null);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const pos = useRef(0); // 0..n-1, fractional
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const nearViewport = useNearViewport(sectionRef, '1200px');
  // Also preload during idle time after the page has loaded, so frames are ready before the reader arrives.
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let idleId = 0;
    let timer = 0;
    const schedule = () => {
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(() => setIdle(true), { timeout: 4000 });
      else timer = globalThis.setTimeout(() => setIdle(true), 2500) as unknown as number;
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.removeEventListener('load', schedule);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timer) window.clearTimeout(timer);
    };
  }, []);
  const near = nearViewport || idle;

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const cw = canvas.width;
    const ch = canvas.height;
    const f = pos.current;
    const i = Math.min(n - 1, Math.floor(f));
    const t = f - i;

    const paint = (k: number, alpha: number) => {
      const img = images.current[k];
      if (!img || !img.complete || !img.naturalWidth || alpha <= 0) return false;
      // Each frame zooms in slowly over its own stretch of scroll.
      const life = Math.min(1, Math.max(0, (f - k + 1) / 2));
      const zoom = 1.04 + life * 0.08;
      const dir = k % 2 === 0 ? 1 : -1;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * zoom;
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      const panX = dir * (life - 0.5) * cw * 0.03;
      // Shift a cropped frame toward its subject, never exposing an edge.
      const spare = Math.max(0, w - cw) / 2;
      const focus = story.frames[k]?.focusX ?? 0.5;
      const offset = Math.max(-spare, Math.min(spare, (0.5 - focus) * w + panX));
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2 + offset, (ch - h) / 2, w, h);
      return true;
    };

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#292d2a';
    ctx.fillRect(0, 0, cw, ch);
    // Hold each frame, then cross-fade into the next during the last part of its stretch.
    const blend = smooth(0.55, 1, t);
    if (!paint(i, 1)) {
      // current frame not loaded yet: show the nearest one we have
      for (let d = 1; d < n; d++) if (paint(i - d, 1) || paint(i + d, 1)) break;
    }
    if (i + 1 < n) paint(i + 1, blend);
    ctx.globalAlpha = 1;

    // Segment progress bars
    barRefs.current.forEach((bar, k) => {
      if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, f - k + 1))})`;
    });
  }, [n, story]);

  // Keep the canvas sized to its box (capped pixel ratio).
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw();
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [draw]);

  // Load frames once the section is close to the viewport.
  useEffect(() => {
    if (!near) return;
    const size = window.innerWidth < 768 ? 'sm' : 'lg';
    let cancelled = false;
    const imgs = story.frames.map((_, i) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameSrc(story.folder, size, i);
      img
        .decode()
        .catch(() => undefined)
        .then(() => {
          if (cancelled) return;
          setLoaded((c) => c + 1);
          draw();
        });
      return img;
    });
    images.current = imgs;
    return () => {
      cancelled = true;
      images.current = [];
      imgs.forEach((img) => (img.src = ''));
    };
  }, [near, story, draw]);

  // GSAP ScrollTrigger drives the frame position (scrub smooths it).
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const state = { f: 0 };
    const ctx = gsap.context(() => {
      gsap.to(state, {
        f: n - 1,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
        onUpdate: () => {
          pos.current = state.f;
          draw();
          const a = Math.min(n - 1, Math.round(state.f));
          setActive((prev) => (prev === a ? prev : a));
        },
      });
    }, section);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [n, draw]);

  // Animate the caption whenever the active frame changes.
  useEffect(() => {
    const el = captionRef.current;
    if (!el) return;
    const tween = gsap.fromTo(el.children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.06 });
    return () => {
      tween.kill();
    };
  }, [active]);

  const jumpTo = (k: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const total = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + total * (k / (n - 1)) + 2);
  };

  const frame = story.frames[active];
  const pct = Math.round((loaded / n) * 100);

  return (
    <section
      id={story.id}
      ref={sectionRef}
      aria-labelledby={`${story.id}-title`}
      className="relative bg-charcoal"
      style={{ height: `${n * VH_PER_FRAME + 100}vh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block size-full"
          role="img"
          aria-label={frame.alt}
        />

        {/* readability gradients */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/15 to-charcoal/45 md:bg-gradient-to-r md:from-charcoal/80 md:via-charcoal/15 md:to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-charcoal/60 to-transparent" />

        {loaded < n && (
          <div role="status" className="absolute right-5 bottom-5 z-10 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur">
            <span className="spinner" aria-hidden="true" /> Loading story… {pct}%
          </div>
        )}

        <div className="site-container relative flex h-full flex-col justify-between pt-[calc(var(--header-h)+24px)] pb-8 md:pb-14">
          <header className="max-w-xl">
            <p className="eyebrow eyebrow--light mb-2">{story.eyebrow}</p>
            <h2 id={`${story.id}-title`} className="m-0 font-head text-[clamp(1.6rem,1rem+2vw,2.8rem)] font-normal leading-tight text-white">
              {story.title}
            </h2>
            <p className="story-intro mt-3 mb-0 hidden max-w-md text-white/75 md:block">{story.intro}</p>
          </header>

          <div className="story-foot flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div ref={captionRef} aria-live="polite" className="story-caption max-w-md rounded-2xl bg-ivory/95 p-6 text-ink shadow-xl backdrop-blur-md md:p-7">
              <p className="m-0 mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-forest uppercase tabular-nums">
                {pad(active + 1)} <span className="text-muted">/ {pad(n)}</span>
              </p>
              <h3 className="m-0 mb-1 font-head text-xl font-medium md:text-2xl">{frame.title}</h3>
              <p className="m-0 text-ink-2">{frame.text}</p>
            </div>

            {/* segmented progress, one bar per frame (also jump links) */}
            <ol className="m-0 flex list-none gap-1.5 p-0 md:w-80" aria-label="Story frames">
              {story.frames.map((f, k) => (
                <li key={f.title} className="flex-1">
                  <button
                    type="button"
                    onClick={() => jumpTo(k)}
                    aria-label={`Frame ${k + 1}: ${f.title}`}
                    aria-current={k === active ? 'step' : undefined}
                    className="group block w-full cursor-pointer border-0 bg-transparent py-3"
                  >
                    <span className="block h-1 overflow-hidden rounded-full bg-white/25 transition-[height] group-hover:h-1.5">
                      <span
                        ref={(el) => {
                          barRefs.current[k] = el;
                        }}
                        className="block h-full origin-left scale-x-0 rounded-full bg-ivory"
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ScrollStory({ story }: { story: Story }) {
  const { reduced } = useMotion();
  return reduced ? <StoryGallery story={story} /> : <ScrollStoryPlayer story={story} />;
}
