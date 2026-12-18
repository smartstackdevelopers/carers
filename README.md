# PST Group – Social Care Recruitment website

A simple website for PST Group, built to match the design of https://pstgroup.uk.com.
The API (NestJS + PostgreSQL) lives in [`backend/`](backend/README.md). It stores the messages sent through the website's
forms (with an optional CV), job alert sign-ups and vacancies, and runs the staff dashboard at `/admin`.

## Run it

Start the API first (see [backend/README.md](backend/README.md)), then:

```powershell
npm install
npm run dev        # http://localhost:5180  (/api is forwarded to http://localhost:4000)
npm run build      # production build in dist/ (set VITE_API_URL to the API address)
npm run typecheck
```

On start-up the site loads live vacancies and the home page video from `GET /api/site` (`src/api.ts`). If the API cannot
be reached it uses the built-in roles in `src/data/roles.ts` and PST Group's own video. The forms need the API to be running.

## Stack

Vite 8 · React 19 · TypeScript · React Router 7 · plain CSS (`src/site.css`).
Fonts: Raleway and Source Sans 3 from Google Fonts (`index.html`).

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: video hero, who we are, stats, WhatsApp channel, areas, roles we cover, "Tell us who you are" |
| `/professional-development` | Online courses, pricing, how it works, training application form |
| `/contact-us` | Contact numbers, WhatsApp, message form, address and hours |
| `/how-to-apply` | What we expect, requirements, application form with CV |
| `/jobs` | Job openings with search and filters (location, type of work), and the "Join Our Team" form with CV |
| `/jobs/:slug` | One job: pay, hours, duties, requirements, job summary and an apply form with CV |
| `/our-clients` | For care providers: features, PST app, how it works, specialisms |
| `/sign-in`, `/create-account` | Staff sign-in (opens the dashboard) and account requests |
| `/privacy-policy`, `/modern-slavery-statement`, `/terms-and-conditions` | Legal pages |

Old addresses from the previous site (`/contact-us-3`, `/jobs-1`, `/home-1`, `/m/account`, ...) redirect to the new pages,
and `/roles/:slug` and `/apply/:slug` open the job's own page.

Every form posts to `POST /api/contact` (JSON, or multipart with `data` + `cv` when a CV is attached), so all of them show
in **Messages** in the staff dashboard, where staff can also download the CV.

## Content

- Company details, links and images: `src/data/site.ts`
- Jobs: `src/data/roles.ts` (or **Vacancies** in the staff dashboard, once the API is running)
- Home page video: **Super admin → Website settings** in the staff dashboard (upload an MP4/WebM up to 100 MB, or paste a
  YouTube or Vimeo link). Without one, PST Group's own Vimeo film plays.
- Logo: `public/logo-on-dark.svg` (header) and `public/favicon.svg`
- Courses: `src/data/courses.ts`

## Before going live

- Images are loaded from the old site's host (img1.wsimg.com). The `getty` and `stock` photos are licensed to GoDaddy
  sites only: replace them with your own photos and put them in `public/`.
- The testimonials on Our Clients are placeholders copied from the old site. Replace them with real ones.
- The Terms and Conditions page is a placeholder (the old site's page was empty). Add the real terms.
- The job descriptions (duties, requirements, nice to have) in `src/data/roles.ts` are written as starting text: check
  and edit them in the dashboard.
