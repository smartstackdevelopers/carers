import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from './Icon';
import { SectionLink } from './Header';
import { useMotion, useOnScreen } from '../motion';
import { gsap } from '../scroll';

const HERO_IMG = '/sequences/home-visit/lg/frame_01.webp';
const HERO_FOCUS = 0.7;
const INSET_IMG = '/sequences/care-treatment/sm/frame_10.webp';

export function Hero() {
  const { reduced, webgl } = useMotion();
  const ref = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref, '0px');
  const [q, setQ] = useState('');
  const [glReady, setGlReady] = useState(false);
  const handle = useRef<{ dispose: () => void; setActive: (on: boolean) => void } | null>(null);
  const navigate = useNavigate();

  // Entrance: text rises gently, images unveil.
  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero__intro > *', { opacity: 0, y: 22, duration: 1, stagger: 0.08 })
        .from('.hero-photo', { clipPath: 'inset(8% 8% 8% 8% round 28px)', opacity: 0, duration: 1.4, ease: 'power2.out' }, 0.1)
        .from('.hero-inset', { opacity: 0, y: 28, duration: 1 }, 0.7)
        .from('.hero-note', { opacity: 0, x: 20, duration: 0.9 }, 0.9);
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  // Subtle WebGL depth on the hero photograph (skipped for reduced motion / no WebGL).
  useEffect(() => {
    if (reduced || !webgl || !photoRef.current) return;
    let cancelled = false;
    const el = photoRef.current;
    import('../three/heroPhoto')
      .then(({ mountHeroPhoto }) => mountHeroPhoto(el, HERO_IMG, HERO_FOCUS))
      .then((h) => {
        if (cancelled) h.dispose();
        else {
          handle.current = h;
          setGlReady(true);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
      handle.current?.dispose();
      handle.current = null;
      setGlReady(false);
    };
  }, [reduced, webgl]);

  useEffect(() => {
    handle.current?.setActive(onScreen);
  }, [onScreen]);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(q.trim() ? `/?q=${encodeURIComponent(q.trim())}#roles` : '/#roles');
  };

  return (
    <section className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="site-container hero__grid">
        <div className="hero__intro">
          <p className="eyebrow">Careers at Smart Stack Home Care</p>
          <h1 id="hero-title">
            Care for people at home.
            <em> Build a career you are proud of.</em>
          </h1>
          <p className="hero__lead">
            Join a respected UK home care team supporting older and disabled people to live safely and well in their own homes.
            Paid training from day one, rotas built around your life, and a clear path from carer to manager.
          </p>
          <form className="hero__search" role="search" onSubmit={onSearch}>
            <label htmlFor="hero-q" className="sr-only">
              Search roles by job title or town
            </label>
            <Icon name="search" size={20} />
            <input id="hero-q" type="search" placeholder="Job title or town, for example carer, Leeds" value={q} onChange={(e) => setQ(e.target.value)} />
            <button className="btn btn--primary" type="submit">
              Find roles
            </button>
          </form>
          <div className="hero__ctas">
            <Link to="/apply" className="btn btn--outline">
              Apply in 5 minutes <Icon name="arrow" size={18} />
            </Link>
            <SectionLink id="home-visit" className="text-link">
              See a home visit
            </SectionLink>
          </div>
          <ul className="hero__facts" aria-label="Highlights">
            <li><strong>Paid</strong> induction and shadowing</li>
            <li><strong>Free</strong> enhanced DBS check</li>
            <li><strong>Flexible</strong> full-time, part-time and live-in</li>
          </ul>
        </div>

        <div className="hero__media">
          <div ref={photoRef} className={`hero-photo ${glReady ? 'is-gl' : ''}`}>
            <img
              src={HERO_IMG}
              alt="A Smart Stack carer in uniform arriving at a client's red-brick home."
              width={1280}
              height={720}
              fetchPriority="high"
              style={{ objectPosition: `${HERO_FOCUS * 100}% 50%` }}
            />
          </div>
          <figure className="hero-inset">
            <img src={INSET_IMG} alt="A carer with her hand on the shoulder of a smiling older woman in her living room." width={768} height={432} loading="eager" />
            <figcaption>Person-centred care, in the comfort of home</figcaption>
          </figure>
          <div className="hero-note" aria-hidden="true">
            <span className="hero-note__dot" />
            Now recruiting across the West Midlands
          </div>
        </div>
      </div>
    </section>
  );
}
