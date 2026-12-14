# Jalaram Node.js Operations API

This API is the foundation for the staff operations portal. It is separate from the public React website and does not use browser localStorage for staff or patient records.

## Current API surface

- `GET /api/health` — database-backed health check.
- `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout` — server-side MySQL sessions and bcrypt password verification.
- `POST /api/appointments` — public appointment request with validation and a reference.
- `GET /api/appointments` — authenticated appointment queue with optional department/status filters.
- `PATCH /api/appointments/:id/status` — authenticated status update with immutable history entry.
- `GET /api/news` — published news feed.
- `GET /api/jobs` and `POST /api/jobs/:id/applications` — published vacancies and private PDF CV application intake.

The API is a first implementation, not a completed HR/operations portal. Staff-side job management, article authoring endpoints, call/follow-up actions, role-permission enforcement beyond authentication, notification delivery, M-Pesa integration, and frontend portal screens still need implementation and testing before production use.

## cPanel Node.js application

Create a Node.js application in cPanel using a supported Node LTS runtime (prefer Node 20 or newer), with the repository root as the application root and startup file `server/index.js`. Install dependencies with `npm install`. Set environment variables in cPanel's application environment UI:

- `NODE_ENV=production`
- `PORT` (use the value supplied by cPanel; the application reads it automatically)
- `DB_HOST`, `DB_PORT` (usually 3306), `DB_NAME`, `DB_USER`, `DB_PASSWORD`
- `SESSION_SECRET` (generate a unique random secret of at least 32 random bytes)\n- `VITE_API_BASE_URL=https://api.jalaram.co.ke` when building the React site, so public bookings, staff portal and careers forms reach the Node API
- `CORS_ORIGINS=https://jalaram.co.ke,https://www.jalaram.co.ke,https://portal.jalaram.co.ke`
- `PRIVATE_UPLOAD_DIR` (absolute directory outside the public web root, e.g. `/home/CPANEL_USER/private/jalaram-cvs`)

Do not put secrets in Git, React/Vite variables, or chat. Do not expose the private upload directory through Apache.

## Database setup

1. Back up the target MySQL database.
2. Select the approved database in phpMyAdmin.
3. Import `server/database/operations.sql`.
4. Import `backend/database/jobs.sql` to create recruitment tables.
5. Do not import into the live database until the hospital has approved the database and backup.

The new Node appointment tables use the `ops_` prefix. They do not overwrite the legacy PHP `appointments` table.

## Create the first administrator

Temporarily set these environment variables in the cPanel app environment or a protected one-time shell session:

- `INITIAL_STAFF_NAME`
- `INITIAL_STAFF_EMAIL`
- `INITIAL_STAFF_PASSWORD` (minimum 14 characters)
- `INITIAL_STAFF_ROLE=super_admin`

Run `node server/create-staff.js` once, then immediately remove `INITIAL_STAFF_PASSWORD` from the environment. The script refuses to overwrite an existing email.

## Important deployment/security notes

- Keep the Node API behind HTTPS. Configure the cPanel reverse proxy/subdomain so the public API is reachable at the approved API hostname.
- The API uses HTTP-only session cookies and a MySQL-backed session store. Do not replace this with Express's in-memory session store.
- The current API is not yet approved for handling real patient data. Complete the remaining permission checks, CSRF protections, audit coverage, notification reliability, file malware scanning/retention policy, and end-to-end tests first.
- The legacy PHP appointment endpoint remains the website's current integration until the Node API and React client are tested together. Do not switch the public form prematurely.
- Never use the public appointment form for emergencies. Call +254 726 100 462 or attend the hospital.
