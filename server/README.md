# Jalaram Node.js Operations API

The API and React interfaces are the first implementation of the hospital operations platform. They are kept separate from the legacy PHP booking endpoint until the new flow has been configured and tested.

## Implemented API routes

- `GET /api/health` — database-backed health check.
- `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout` — bcrypt password verification and MySQL-backed HTTP-only sessions.
- `POST /api/appointments` — public appointment request intake; persists the selected department, preferred specialist, requested date/time, reason and emergency flag. A request remains `new` until hospital staff review it.
- `GET /api/appointments`, `PATCH /api/appointments/:id/status` — role-restricted queue and status workflow.
- `GET /api/appointments/:id/history`, `POST /api/appointments/:id/activity` — appointment timeline, call notes and follow-up scheduling.
- `GET /api/news`, `GET /api/news/:slug` — published articles.
- `GET /api/manage/news`, `POST /api/news`, `PATCH /api/news/:id` — role-restricted news CMS API, including draft/review/publish and featured articles.
- `GET /api/jobs`, `GET /api/manage/jobs`, `POST /api/jobs`, `PATCH /api/jobs/:id` — public vacancies and role-restricted HR vacancy management.
- `POST /api/jobs/:id/applications` — public application intake; name, phone, email and consent are required, a short message is optional, and a PDF CV can be attached optionally to private disk storage.
- `GET /api/hr/applications`, `PATCH /api/hr/applications/:id/status`, `GET /api/hr/applications/:id/cv` — HR application review, status workflow and permission-checked CV retrieval.

## Implemented React routes

- `/staff` — staff sign-in and appointment queue.
- `/staff/hr` — HR applications and CV review.
- `/staff/content` — HR-only vacancy management.
- `/staff/blog` — authenticated news/blog management for super admins, admins, and editors, using the news CMS API.
- `/careers` — public vacancies and a short application form with an optional CV upload. The homepage also previews up to three current vacancies.
- `/news` — reads published articles from the Node API when `VITE_API_BASE_URL` is configured; otherwise it retains the legacy browser-side fallback.

The public appointment form also switches to the Node API when `VITE_API_BASE_URL` is configured. Without it, the existing PHP endpoint remains the fallback.

## cPanel Node.js application

Create a Node.js application in cPanel using a supported Node LTS runtime (Node 20.19+ or a supported newer LTS). Set the application root to the repository and startup file to `server/index.js`. Run `npm install`.

Set these server-side environment variables in cPanel:

- `NODE_ENV=production`
- `PORT` — use the value supplied by cPanel.
- `DB_HOST`, `DB_PORT` (usually 3306), `DB_NAME`, `DB_USER`, `DB_PASSWORD`.
- `SESSION_SECRET` — unique random secret of at least 32 bytes.
- `CORS_ORIGINS=https://jalaram.co.ke,https://www.jalaram.co.ke,https://portal.jalaram.co.ke` (adjust only to the actual approved front-end origins).
- `PRIVATE_UPLOAD_DIR` — absolute path outside the public web root, for example `/home/CPANEL_USER/private/jalaram-cvs`. This variable is required; the API will not start without it.

Set the following build-time variable when building the React frontend (it is a public API URL, not a secret):

- `VITE_API_BASE_URL=https://api.jalaram.co.ke`

Do not put database passwords, session secrets or other credentials in Git, React/Vite variables, or chat. Never expose the CV storage directory through Apache.

## Database setup

1. Back up the approved MySQL database.
2. Select that database in phpMyAdmin.
3. Import `server/database/operations.sql`.
4. Import `backend/database/jobs.sql` for a new recruitment schema. For an existing recruitment table, back it up and run `backend/database/jobs-optional-cv-migration.sql` once to allow applications without CV attachments.
5. Do not import these schemas into production until the hospital approves the target database and backup.

The new Node appointment tables use the `ops_` prefix and do not overwrite the legacy PHP `appointments` table. The two booking systems are not automatically synchronised.

## Create the first administrator

Temporarily set these variables in a protected one-time shell session or cPanel application environment:

- `INITIAL_STAFF_NAME`
- `INITIAL_STAFF_EMAIL`
- `INITIAL_STAFF_PASSWORD` (minimum 14 characters)
- `INITIAL_STAFF_ROLE=super_admin`

Run `node server/create-staff.js` once, then remove `INITIAL_STAFF_PASSWORD` from the environment. The script refuses to overwrite an existing email.

## Production readiness — not yet approved

Do not use this implementation for live patient or recruitment records yet. Remaining work includes end-to-end tests against a disposable database, full audit coverage, reliable email/SMS and reminder delivery, M-Pesa payment handling, CV malware scanning and retention automation, content image uploads, and final privacy/security review. The appointment activity API exists, but the staff interface does not yet expose every call/follow-up action.

The legacy PHP booking endpoint remains active unless the frontend is built with `VITE_API_BASE_URL` and the Node database is prepared. Do not switch production traffic until the API hostname, CORS, database, sessions, private CV storage and rollback path have been tested.

Never use the public appointment form for emergencies. Call +254 726 100 462 or attend the hospital.


### Appointment schema compatibility

Fresh databases should import the updated `server/database/operations.sql`, which includes the `doctor` and `is_emergency` columns on `ops_appointments`. If an operations schema was imported before those two columns were added, back up the database and run `server/database/appointment-booking-fields-migration.sql` exactly once before starting the updated API. Do not run that migration against a fresh schema.
