# Jalaram Hospital — Appointment Booking Setup

The website submits appointment requests to `/backend/api/appointments.php`. The server stores each request in MySQL and sends email through the dedicated `bookings@jalaram.co.ke` mailbox using SMTP over SSL/TLS. Patient requests remain **pending** until hospital staff confirm them.

## What you need from cPanel

- Access to cPanel File Manager
- Access to MySQL Databases and phpMyAdmin
- The password for `bookings@jalaram.co.ke` (enter it only in the server configuration)
- PHP with PDO MySQL enabled

## 1. Create the database

1. Sign in to cPanel.
2. Open **MySQL® Databases**.
3. Create a database, for example `jalaram_bookings`. cPanel may prepend your account name; use the full name it displays.
4. Create a dedicated database user and a strong password.
5. Add that user to the database and grant **All Privileges**.
6. Open **phpMyAdmin**, select the new database, choose **Import**, upload `backend/database/appointments.sql`, and run the import.

Do not create a second database from inside the SQL file. Select the database you created in cPanel before importing.

## 2. Configure the backend

1. In your deployed website files, open `backend/config/`.
2. Copy `config.example.php` and name the copy `config.php`.
3. Edit `config.php` and replace:
   - `CPANEL_DATABASE_NAME` with the full database name from cPanel.
   - `CPANEL_DATABASE_USER` with the full database username.
   - `CHANGE_THIS_DATABASE_PASSWORD` with the database user's password.
   - `SET_THIS_ON_THE_SERVER` with the mailbox password for `bookings@jalaram.co.ke`.
4. Keep these SMTP settings exactly as provided by the mail host:
   - Host: `mail.jalaram.co.ke`
   - Port: `465`
   - SSL/TLS: enabled (the endpoint connects using SSL)
   - Username: `bookings@jalaram.co.ke`
   - From address: `bookings@jalaram.co.ke`
5. Save the file. Ensure `config.php` is not publicly downloadable. The repository ignores this file so credentials must never be committed.

The actual mailbox password is not stored in this repository and must never be pasted into chat or source code.

## 3. Upload the website

Build the React website and upload the contents of the generated `dist/` folder to the domain's document root. Upload the complete `backend/` folder alongside the built frontend so the endpoint exists at:

`https://jalaram.co.ke/backend/api/appointments.php`

If your hosting already deploys the site from Git, use its normal deployment process. Do not upload a second copy over a live site without a backup.

## 4. Test safely

1. Open `https://jalaram.co.ke/book-appointment`.
2. Submit one test request using a staff-controlled phone number and email address.
3. Confirm the request arrives at `bookings@jalaram.co.ke`.
4. If a patient email was supplied, confirm the acknowledgement arrives there too.
5. Check that the database contains the request with status `pending`.
6. Test a missing required field and an invalid phone number; both should be rejected.

The API returns a reference number only after the configured email sends succeed. If SMTP or the database is not configured, the form displays an error and does not claim the request was received.

## Important limitations

- This is an **appointment request** workflow, not live calendar availability. The patient chooses a preferred time; the hospital confirms it manually.
- The old browser demo records are not real bookings and are not imported into the new database.
- The existing legacy staff dashboard has separate hard-coded credentials and database settings. Do not expose it as a production staff portal until it is secured and connected to this database.
- Never use the website form for medical emergencies. Call **+254 726 100 462** or attend the hospital directly.

