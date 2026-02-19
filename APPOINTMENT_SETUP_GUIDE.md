# 📅 Jalaram Hospital Appointment System Setup Guide

This guide explains how to set up the appointment booking system with real backend integration and email notifications.

## 🎯 Choose Your Backend Solution

### Option 1: PHP Backend (Recommended) ⭐
**Best for**: Full control, database storage, admin dashboard
**Requirements**: cPanel hosting with PHP and MySQL

### Option 2: EmailJS (Easiest) 🚀
**Best for**: Quick setup, no backend required
**Requirements**: EmailJS account (free tier available)

### Option 3: Google Sheets 📊
**Best for**: Simple data collection, easy viewing
**Requirements**: Google account

### Option 4: Webhook Services 🔗
**Best for**: Integration with existing tools
**Requirements**: Zapier, Make.com, or similar service

---

## 🏥 Option 1: PHP Backend Setup (Recommended)

### Step 1: Upload Backend Files
1. Upload the `backend/` folder to your web server
2. Structure should be:
```
yourdomain.com/
├── public_html/
│   ├── backend/
│   │   ├── api/appointments.php
│   │   ├── admin/appointments.php
│   │   ├── config/config.example.php
│   │   └── database/appointments.sql
│   └── [your React build files]
```

### Step 2: Database Setup
1. **cPanel → MySQL Databases**
2. Create database: `jalaram_appointments`
3. Create user and assign to database
4. **phpMyAdmin**: Import `backend/database/appointments.sql`

### Step 3: Configuration
1. Copy `backend/config/config.example.php` to `backend/config/config.php`
2. Update with your details:
```php
'database' => [
    'host' => 'localhost',
    'username' => 'cpanel_user_dbname',
    'password' => 'your_db_password',
    'database' => 'cpanel_user_dbname'
],
'email' => [
    'admin_email' => 'appointments@jalaramhospital.co.ke',
    'from_email' => 'noreply@jalaramhospital.co.ke'
]
```

### Step 4: Test & Access
- **API Test**: `https://yourdomain.com/backend/api/appointments.php`
- **Admin Panel**: `https://yourdomain.com/backend/admin/appointments.php`
- **Default Password**: `jalaram2024` (change this!)

---

## 📧 Option 2: EmailJS Setup (Easiest)

### Step 1: EmailJS Account
1. Sign up at [EmailJS.com](https://www.emailjs.com/)
2. Create email service (Gmail/Outlook)
3. Create email template

### Step 2: Email Template
Create template with these variables:
```
Subject: New Appointment - {{patient_name}}

Patient: {{patient_name}}
Email: {{patient_email}}
Phone: {{patient_phone}}
Department: {{department}}
Date: {{preferred_date}}
Time: {{preferred_time}}
Emergency: {{is_emergency}}
Reason: {{reason}}
Submitted: {{submission_time}}
ID: {{appointment_id}}
```

### Step 3: Update Code
1. Install EmailJS: `npm install @emailjs/browser`
2. Update `src/services/emailService.js` with your keys:
```javascript
const EMAILJS_CONFIG = {
  serviceId: 'your_service_id',
  templateId: 'your_template_id', 
  publicKey: 'your_public_key'
}
```
3. In `BookAppointment.jsx`, uncomment EmailJS line:
```javascript
// const result = await sendAppointmentEmail(formData)
```

---

## 📊 Option 3: Google Sheets Setup

### Step 1: Create Spreadsheet
1. Create new Google Sheet: "Jalaram Appointments"
2. Add headers: First Name, Last Name, Email, Phone, Department, Date, Time, Reason, Emergency, Timestamp, ID

### Step 2: Apps Script
1. **Extensions → Apps Script**
2. Replace code with:
```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.firstName, data.lastName, data.email, data.phone,
      data.department, data.preferredDate, data.preferredTime,
      data.reason, data.isEmergency, data.timestamp, data.appointment_id
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({success: true}));
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({success: false}));
  }
}
```
3. **Deploy → New Deployment → Web App**
4. Set access to "Anyone"
5. Copy web app URL

### Step 3: Update Code
1. Update `GOOGLE_SCRIPT_URL` in `emailService.js`
2. Uncomment Google Sheets line in `BookAppointment.jsx`

---

## 🔗 Option 4: Webhook Setup

### Step 1: Choose Service
- **Zapier**: Create "Catch Hook" trigger
- **Make.com**: Create webhook module
- **n8n**: Create webhook node

### Step 2: Configure Actions
Set up actions to:
- Send email to hospital
- Add to spreadsheet
- Create calendar event
- Send SMS notification

### Step 3: Update Code
1. Get webhook URL from your service
2. Update `WEBHOOK_URL` in `emailService.js`
3. Uncomment webhook line in `BookAppointment.jsx`

---

## 🚀 Deployment

### Build and Deploy
```bash
# Build the React app
npm run build

# Deploy using existing FTP setup
npm run deploy
```

### File Structure After Deployment
```
yourdomain.com/public_html/
├── index.html
├── assets/
├── backend/          # Only for PHP backend option
│   ├── api/
│   ├── admin/
│   └── config/
└── [other build files]
```

---

## 📱 How It Works

### Patient Experience:
1. **Fills Form**: Patient completes appointment form
2. **Validation**: Form validates required fields
3. **Submission**: Data sent to chosen backend
4. **Confirmation**: Success message shown
5. **Email**: Patient receives confirmation email (PHP backend only)

### Hospital Staff Experience:
1. **Notification**: Receive email with appointment details
2. **Admin Panel**: View/manage appointments (PHP backend only)
3. **Contact**: Call or email patient to confirm
4. **Update**: Mark appointment as confirmed/cancelled

---

## 🔧 Troubleshooting

### Common Issues:

**CORS Errors**
- Add your domain to allowed origins
- Check API endpoint accessibility

**Email Not Sending**
- Verify email addresses exist
- Check spam folders
- Test with simple mail script

**Database Connection Failed**
- Check credentials format: `username_dbname`
- Verify user permissions
- Test connection in phpMyAdmin

**Form Not Submitting**
- Check browser console for errors
- Verify API endpoint URL
- Test with simple POST request

---

## 📊 Monitoring Appointments

### PHP Backend:
- **Admin Panel**: `yourdomain.com/backend/admin/appointments.php`
- **Database**: Direct access via phpMyAdmin
- **Email**: Check admin email inbox

### EmailJS:
- **Dashboard**: View sent emails in EmailJS dashboard
- **Email**: Check hospital email inbox

### Google Sheets:
- **Spreadsheet**: View real-time data in Google Sheets
- **Notifications**: Set up Google Sheets notifications

### Webhooks:
- **Service Dashboard**: Monitor webhook executions
- **Logs**: Check service logs for errors

---

## 🔐 Security Considerations

1. **Change default passwords**
2. **Use HTTPS** for all endpoints
3. **Validate all inputs** on backend
4. **Rate limit** API endpoints
5. **Regular backups** of appointment data
6. **Monitor** for suspicious activity

---

## 📞 Next Steps

1. **Choose your backend option**
2. **Follow the setup guide** for your chosen option
3. **Test thoroughly** with sample appointments
4. **Train staff** on the admin panel (if using PHP backend)
5. **Monitor** appointment submissions
6. **Backup** appointment data regularly

**Need Help?** Check the troubleshooting section or contact your hosting provider for server-specific issues.
