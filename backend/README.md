# Smart Stack Careers – API (NestJS + PostgreSQL)

Backend for the careers website in the parent folder. It stores vacancies, job applications (with CVs),
contact messages, job-alert sign-ups and editable site content, and gives recruiters a secured staff API.

## Run it locally

Needs Node 24 and Docker Desktop (or any PostgreSQL 14+).

```powershell
cd backend
npm.cmd install
Copy-Item .env.example .env      # then set JWT_SECRET to a long random value
npm.cmd run db:up                # PostgreSQL in Docker on port 5433
npm.cmd run setup                # create tables + load the starting vacancies, FAQs, testimonials
npm.cmd run create-admin -- you@company.com "A-long-password-12+" "Your Name"
npm.cmd run start:dev            # http://localhost:4000/api   docs: http://localhost:4000/docs
```

Then run the website (`npm.cmd run dev` in the parent folder). Vite forwards `/api` to port 4000.

**Staff dashboard:** open http://localhost:5180/admin and sign in with the account made by `create-admin`.
It covers the dashboard, applications (status, notes, assign, rating, CV download, CSV export, delete),
vacancies (add, edit, publish/close, copy), messages, job-alert subscribers, FAQs and staff stories,
and for admins: company details & stats, staff accounts and the audit log. The code is in `src/admin/`.

> PowerShell blocks `npm.ps1` on some machines; `npm.cmd` avoids that.

## What it does

| Area | Public (website) | Staff (Bearer token) |
| --- | --- | --- |
| Vacancies | `GET /api/vacancies`, `GET /api/vacancies/:slug` (published, not past closing date) | `GET/POST/PATCH/DELETE /api/admin/vacancies`, `POST /api/admin/vacancies/:id/duplicate` |
| Applications | `POST /api/applications` (multipart: `data` JSON + optional `cv`) | list, search & filter, status pipeline, notes & timeline, assign, rating, CV download, CSV export, GDPR delete: `/api/admin/applications` |
| Contact | `POST /api/contact` (JSON, or multipart `data` + optional `cv`) | `/api/admin/messages` (status, staff note, delete, `GET :id/cv`) |
| Job alerts | `POST /api/job-alerts`, `POST /api/job-alerts/unsubscribe` | `/api/admin/subscribers` |
| Content | `GET /api/site` (roles, FAQs, testimonials, company details, stats and the home page video in one call) | `/api/admin/faqs`, `/api/admin/testimonials`, `/api/admin/settings/company`, `/api/admin/settings/stats` |
| Home page video | `GET /api/media/:file` (uploaded video, supports Range requests) | `GET/POST/PUT/DELETE /api/admin/settings/home-video` (admins): upload an MP4/WebM (multipart `video`, max 100 MB), set a YouTube/Vimeo/MP4 link, or go back to the default |
| Staff | `POST /api/auth/login` | `GET /api/auth/me`, `POST /api/auth/change-password`, `/api/admin/staff` (admins), `/api/admin/dashboard`, `/api/admin/audit-log` (admins) |

Full request/response shapes are in Swagger at `/docs`.

Application statuses: `new → reviewing → phone_screen → interview → checks → offer → hired`, or `rejected` / `withdrawn`.
Every change is written to the application's timeline and to the audit log.

### Roles

- **admin** (shown as "Super admin" in the dashboard): everything, including staff accounts, company details/stats,
  the home page video and the audit log.
- **recruiter**: vacancies, applications, messages, subscribers, FAQs and testimonials.

## Security and privacy

- Same validation rules as the website (UK phone, postcode, allowed answers), checked again on the server.
- CVs: PDF/DOC/DOCX/RTF/TXT, max 5 MB, file signature checked, stored outside the web root in `UPLOAD_DIR/cvs`
  with random names; only signed-in staff can download them, and each download is audited.
- Deleting an application removes its CV file too (right to erasure).
- Home page videos: MP4/WebM only, file signature checked, stored in `UPLOAD_DIR/media` under random names; the old file
  is deleted when the video is replaced or reset.
- Passwords hashed with bcrypt; tokens stop working at once when a password, role or active flag changes.
- Rate limits on login and the public forms; hidden "website" field catches simple spam bots.
- Helmet headers, CORS limited to `CORS_ORIGINS`, CSV export protected against formula injection.
- The API refuses to start in production with the example `JWT_SECRET`.

## Email

Set the `SMTP_*` values to send: a confirmation to each applicant, a notification to `RECRUITMENT_INBOX` for new
applications and messages, and a job-alert welcome email with an unsubscribe link (`SITE_URL/unsubscribe?token=…`).
Without `SMTP_HOST`, emails are written to the log instead.

## Deploying

1. A PostgreSQL database: set `DATABASE_URL` (and `DB_SSL=true` for most hosted databases).
2. `npm ci && npm run build && node dist/database/migrate.js && node dist/database/seed.js` (seed only fills empty tables).
3. Start with `npm run start:prod`. Set `NODE_ENV=production`, `JWT_SECRET`, `CORS_ORIGINS` (the website's address),
   `SITE_URL`, `TRUST_PROXY=true` behind a proxy, and a persistent disk for `UPLOAD_DIR`.
4. Build the website with `VITE_API_URL=https://your-api-host/api`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run db:up` / `db:down` | start / stop PostgreSQL in Docker |
| `npm run setup` | run migrations, then load starting content |
| `npm run migration:run` / `migration:revert` | apply / undo migrations |
| `npm run migration:generate -- src/database/migrations/Name` | create a migration after changing `src/database/entities.ts` (then add it to `migrations/index.ts`) |
| `npm run create-admin -- <email> <password> [name]` | create or reset an admin account |
