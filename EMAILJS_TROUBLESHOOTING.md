# Email and Contact Form Status

## Current behavior

- Appointment requests use the PHP endpoint when `VITE_API_BASE_URL` is unset. That endpoint stores the request and sends hospital notifications through SMTP configured in the server-only `backend/config/config.php`.
- When `VITE_API_BASE_URL` is set, appointment requests go to the Node operations API. The Node API currently stores requests but does not send email or SMS notifications; this is listed as production-readiness work in `server/README.md`.
- The EmailJS helper in `src/services/emailService.js` is not connected to the appointment or contact form. There is no EmailJS test panel in the website.
- The public contact form opens a prefilled email draft to `info@jalaram.co.ke`. The visitor must review and send it in their email application; the website does not claim the email was delivered.

## What this workspace can verify

The local workspace does not contain `backend/config/config.php`, and `VITE_API_BASE_URL` is not set. These are server/build-time settings and should not be committed. Therefore SMTP connectivity, mailbox delivery, EmailJS account status, and production API availability cannot be confirmed from a local build.

## Production checks

1. Confirm which appointment backend is active for the deployed site.
2. For the PHP endpoint, configure the approved SMTP mailbox and database in the server-only `backend/config/config.php`, then submit a controlled test request and verify the inbox and server logs.
3. If switching to the Node API, configure and test a trusted email delivery provider before enabling live appointment traffic.
4. Test with synthetic contact details only. Do not send real patient or applicant information as a delivery test.
5. Confirm the contact email address and mailbox ownership with the hospital administrator.
