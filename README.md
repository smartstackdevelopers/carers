# Smart Stack Home Care – Careers website (frontend)

A modern, 3D-animated careers and recruitment site for Smart Stack Home Care.
Frontend only: no backend, nothing is sent anywhere yet.

## Run it

```powershell
npm install
npm run dev        # http://localhost:5180
npm run build      # production build in dist/
npm run typecheck
```

## Stack

Vite 8 · React 19 · TypeScript · Three.js 0.187 · @react-three/fiber 9 + drei 10 · GSAP 3 ScrollTrigger · Lenis smooth scroll · React Router 7.
All 3D models are made in code (no downloaded models, images or videos).

### Styling

- Tailwind CSS v4 (via `@tailwindcss/vite`) is used for new components such as `ScrollStory`. Brand colours are Tailwind tokens
  in `src/index.css` (`bg-navy`, `text-brand-yellow`, `font-head`, ...).
- The original site styles live in `src/styles.css`, loaded into a `legacy` CSS layer. Tailwind utilities always win over them.
  Tailwind's preflight reset is not loaded, so existing pages keep their look.
- The page-width wrapper is `.site-container` (renamed from `.container` so it does not clash with Tailwind's `container`).

## Photo scroll stories

`src/components/ScrollStory.tsx` turns a set of keyframes into a pinned, scroll-driven "video": GSAP ScrollTrigger maps scroll
to frame position, and a canvas cross-fades the frames with a slow zoom. Captions and alt text are in `src/data/stories.ts`.
Frames live in `public/sequences/<story>/lg` (1280px) and `/sm` (768px, used on phones), as WebP.
To add a story: put frames in a new folder, add a `Story` entry, then render `<ScrollStory story={...} />`.

## Pages and sections

- `/` home: 3D hero (interactive stacked "homes" with a beating heart), stats, why join us,
  **A day in the life** (scroll moves a camera through a 3D neighbourhood from morning to dusk),
  open roles with search and filters, **Career path** (a 96-frame 3D sequence that plays with scroll),
  benefits, training, testimonials, how to apply, FAQ, contact form, call-to-action band.
- `/roles/:slug` role detail with summary card, similar roles and a sticky Apply bar on mobile.
- `/apply` and `/apply/:slug` 4-step application form: client-side validation (UK phone and postcode,
  email, CV type and size), draft saved on the device, review step, confirmation with a reference number.
- 404 page.

## Performance and accessibility

- 3D code is lazy-loaded and only starts near the viewport; render loops pause off-screen; pixel ratio capped.
- The career sequence is rendered once in the browser into WebP frames, then scrubbed with scroll (no live scene running).
- "3D on / 3D off" button in the header; the system "reduce motion" setting is respected. With 3D off there is no live WebGL,
  no smooth scrolling, and static versions of each animated section.
- Keyboard friendly: skip link, visible focus, labelled form fields, error messages linked to fields.

## Before going live – replace the placeholder content

These are sample values written for the design. Replace them with real, approved content:

- Vacancies, pay rates, locations and dates: `src/data/roles.ts`
- Phone, email, address, hours, testimonials, stats: `src/data/content.ts`
- Social links and legal page links in `src/components/Footer.tsx` (currently `#`)
- Form submit handlers in `src/pages/Apply.tsx` and `src/components/Sections.tsx` (`Contact`) only simulate sending.
