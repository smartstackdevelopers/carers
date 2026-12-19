# Smart Care – Social Care Recruitment website

A simple website for Smart Care, a social care recruitment agency.
The API (NestJS + PostgreSQL) lives in [`backend/`](backend/README.md). It stores the messages sent through the website's
forms (with an optional CV), job alert sign-ups and vacancies, and runs the staff dashboard at `/admin`.

## Run it

Start the API first (see [backend/README.md](backend/README.md)), then:

```powershell
npm install
npm run dev        # http://localhost:5180  (/api is forwarded to http://localhost:4000)
npm run build      # production build in dist/ (.env.production points it at the live API on the VPS)
npm run typecheck
```

On start-up the site loads live vacancies and the home page video from `GET /api/site` (`src/api.ts`). If the API cannot
be reached it uses the built-in roles in `src/data/roles.ts` and the default video. The forms need the API to be running.

## Stack

Vite 8 · React 19 · TypeScript · React Router 7 · plain CSS (`src/site.css`).
Fonts: Raleway and Source Sans 3 from Google Fonts (`index.html`).

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: video hero, who we are, stats, WhatsApp channel, areas, roles we cover, "Tell us who you are" |
| `/professional-development` | Training: mandatory core and role-based courses, our first course, the ten CPD criteria, what CPD accreditation is, FAQs, training application form |
| `/cleaning-services` | Cleaning for care settings: where we clean, what is included, how our cleaners are checked, enquiry form, link to cleaning jobs |
| `/contact-us` | Contact numbers, WhatsApp, message form, address and hours |
| `/how-to-apply` | What we expect, requirements, application form with CV |
| `/jobs` | Job openings with search and filters (location, type of work), and the "Join Our Team" form with CV |
| `/jobs/:slug` | One job: pay, hours, duties, requirements, job summary and an apply form with CV |
| `/our-clients` | For care providers: features, Smart Care app, how it works, specialisms |
| `/sign-in`, `/create-account` | Staff sign-in (opens the dashboard) and account requests |
| `/privacy-policy`, `/modern-slavery-statement`, `/terms-and-conditions` | Legal pages |

Old addresses from the previous site (`/contact-us-3`, `/jobs-1`, `/home-1`, `/m/account`, ...) redirect to the new pages,
and `/roles/:slug` and `/apply/:slug` open the job's own page.

Every form posts to `POST /api/contact` (JSON, or multipart with `data` + `cv` when a CV is attached), so all of them show
in **Messages** in the staff dashboard, where staff can also download the CV.

## Content

- Company details, links and images: `src/data/site.ts`
- Jobs: `src/data/roles.ts` (or **Vacancies** in the staff dashboard, once the API is running). Categories are
  Care & Support, Senior & Specialist, Office & Management and Cleaning; `/jobs?area=Cleaning` shows only cleaning jobs.
- Home page video: **Super admin → Website settings** in the staff dashboard (upload an MP4/WebM up to 100 MB, or paste a
  YouTube or Vimeo link). Without one, the default Vimeo film plays.
- Logo: `public/logo-on-dark.svg` (header) and `public/favicon.svg`
- Courses: `src/data/courses.ts`. The CPD criteria, our first course and the FAQs: `src/data/cpd.ts`.
- CPD wording: the site says "Built to CPD criteria. Accreditation to follow" until the courses are really accredited.
  Then set `accredited: true` and fill in `body` and `providerNumber` in `COMPANY.cpd` (`src/data/site.ts`): the page switches
  to "CPD accredited" by itself. Never turn it on before an accreditor has approved a course.

## Before going live

- Images are loaded from the old site's host (img1.wsimg.com). The `getty` and `stock` photos are licensed to GoDaddy
  sites only: replace them with your own photos and put them in `public/`.
- The photos on the Cleaning Services and Training pages are free Pexels stock photos kept in `public/photos/` (who took
  each one is in `public/photos/CREDITS.md`). They show models, not your staff: swap in your own by saving a new file with
  the same name.
- The testimonials on Our Clients are placeholders copied from the old site. Replace them with real ones.
- The Terms and Conditions page is a placeholder (the old site's page was empty). Add the real terms.
- The job descriptions (duties, requirements, nice to have) in `src/data/roles.ts` are written as starting text: check
  and edit them in the dashboard. The two cleaning jobs (Harrow and Preston, £12.75 per hour) and the text of the Cleaning
  Services page are drafts: confirm the services, areas and pay with the business.
- Course fees are not on the site (the old per-course prices belonged to the sample site). Add them once they are known.

## Deploying (live site)

- **Website:** Vercel builds every push to `main` (`vercel.json` sends every page to `index.html`). It reads
  `.env.production`, so the live site calls the API at `https://srv2246269.hstgr.cloud/api`.
- **API and database:** the VPS `srv2246269.hstgr.cloud` runs the NestJS API under PM2 (`carers-api`, port 4000) behind nginx
  with HTTPS, and PostgreSQL 16 (database `carers`). The code is in `/var/www/carers`, settings in `backend/.env` (never in git).
  The API only accepts browsers from the addresses in `CORS_ORIGINS` there, so a new website address must be added.
- **Update the server after a push:** `ssh root@187.7.18.4 "bash /var/www/carers/deploy/update.sh"`. It backs up first, pulls,
  rebuilds, applies new migrations and restarts the API. The same server also serves a copy of the website.
- **Backups:** every night at 03:30 (`/etc/cron.d/carers-backup`) the database and uploads (CVs, home video) are saved to
  `/root/backups/daily` and kept for 14 days. They hold applicants' personal data, so keep that folder private.
- **Not set up yet:** email. With no `SMTP_*` values in `backend/.env` the API only logs notifications, so new applications
  appear in the staff dashboard but nobody is emailed.
