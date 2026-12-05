# Codebase Index

Quick navigation guide for the Jalaram Hospital website.

## Project Overview

- Frontend: React 18, Vite, and Tailwind CSS.
- Backend: PHP appointment API and staff appointment dashboard, intended for cPanel hosting.
- Routing: lightweight client-side routing implemented in `src/components/Router.jsx`.
- Persistent data: appointment and blog services include browser `localStorage` behavior; appointments can also use the PHP API.

## Application Entry Points

- `index.html` - HTML document and mount element.
- `src/main.jsx` - mounts React and loads global CSS.
- `src/App.jsx` - application root; renders the router.
- `src/components/Router.jsx` - URL-to-page mapping, browser history handling, and global support widgets.
- `src/index.css` - global styles and Tailwind directives.
- `vite.config.jsx`, `tailwind.config.cjs`, `postcss.config.cjs` - frontend build and styling configuration.

## Pages and Routes

Routes are declared in `src/components/Router.jsx`. Unknown paths fall back to the home page.

| Route | Page |
| --- | --- |
| `/` | `src/pages/HomePage.jsx` |
| `/about` | `src/pages/AboutPage.jsx` |
| `/news` | `src/pages/NewsPage.jsx` |
| `/contact` | `src/pages/ContactPage.jsx` |
| `/doctors` | `src/pages/DoctorsPage.jsx` |
| `/insurance` | `src/pages/InsurancePage.jsx` |
| `/admin`, `/dashboard` | `src/pages/AdminDashboard.jsx` |
| `/physician-clinic` | `src/pages/PhysicianClinic.jsx` |
| `/pediatrics-clinic` | `src/pages/PediatricsClinic.jsx` |
| `/surgery-clinic` | `src/pages/SurgeryClinic.jsx` |
| `/orthopedics-clinic` | `src/pages/OrthopedicsClinic.jsx` |
| `/ent-clinic` | `src/pages/ENTClinic.jsx` |
| `/gynecology-clinic` | `src/pages/GynecologyClinic.jsx` |
| `/oncology-clinic` | `src/pages/OncologyClinic.jsx` |
| `/dental-clinic` | `src/pages/DentalClinic.jsx` |
| `/radiology-clinic` | `src/pages/RadiologyClinic.jsx` |
| `/laboratory-clinic` | `src/pages/LaboratoryClinic.jsx` |
| `/emergency-clinic` | `src/pages/EmergencyClinic.jsx` |
| `/pharmacy-clinic` | `src/pages/PharmacyClinic.jsx` |

## Shared UI

`src/components/` contains the site-wide header, footer, home-page sections, appointment form, navigation/accessibility elements, and support controls. `Router.jsx` mounts `CustomerSupport`, `WhatsAppWidget`, and `CallButton` across routes.

## Services and Backend

- `src/services/appointmentService.js` - appointment data, available doctors/departments, and appointment persistence/API integration.
- `src/services/blogService.js` - blog content and browser-side persistence.
- `src/services/emailService.js` - appointment email integrations.
- `src/services/gtmService.js` - analytics events for calls, appointments, and form interactions.
- `backend/api/appointments.php` - appointment API endpoint.
- `backend/admin/appointments.php` - staff appointment management page.
- `backend/config/config.example.php` - backend configuration template.
- `backend/database/appointments.sql` - database schema.
- `backend/README.md` - backend setup, API, and troubleshooting guide.

## Assets

- `public/assets/` - static images and other assets served from the site root.
- `public/assets/insurance/` - insurance-related assets.

## Common Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the production frontend build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run verify:build` | Run the repository's build verification script. |
| `npm run deploy:build` | Build and run the configured deployment script. |
| `npm run deploy:cpanel:build` | Build and deploy using the cPanel deployment script. |

## Project Guides

- `README.md` - project landing point.
- `DEPLOYMENT.md`, `CPANEL_DEPLOYMENT_GUIDE.md` - deployment instructions.
- `APPOINTMENT_SETUP_GUIDE.md` - appointment setup.
- `EMAILJS_TROUBLESHOOTING.md` - email integration troubleshooting.
- `verify-build.js` - production build verification script.