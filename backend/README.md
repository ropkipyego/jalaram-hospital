# Jalaram Hospital Backend Setup Guide

This backend system handles appointment bookings and sends email notifications to both the hospital staff and patients.

## 🚀 Quick Setup

### 1. Upload Backend Files
Upload the entire `backend` folder to your web server:
```
your-domain.com/
├── public_html/
│   ├── backend/
│   │   ├── api/
│   │   │   └── appointments.php
│   │   ├── admin/
│   │   │   └── appointments.php
│   │   ├── config/
│   │   │   └── config.example.php
│   │   └── database/
│   │       └── appointments.sql
│   └── [your React build files]
```

### 2. Database Setup
1. **Create Database**: In cPanel → MySQL Databases, create a new database
2. **Create User**: Create a MySQL user and assign it to the database
3. **Import Schema**: In phpMyAdmin, import `backend/database/appointments.sql`

### 3. Configuration
1. Copy `backend/config/config.example.php` to `backend/config/config.php`
2. Update the configuration with your details:

```php
'database' => [
    'host' => 'localhost',
    'username' => 'your_cpanel_username_dbname',  // Usually: username_dbname
    'password' => 'your_database_password',
    'database' => 'your_cpanel_username_dbname'   // Usually: username_dbname
],

'email' => [
    'admin_email' => 'appointments@jalaramhospital.co.ke',
    'from_email' => 'noreply@jalaramhospital.co.ke',
    // ... other settings
]
```

### 4. Test the Setup
1. **Test API**: Visit `https://yourdomain.com/backend/api/appointments.php` (should show "Method not allowed")
2. **Test Admin**: Visit `https://yourdomain.com/backend/admin/appointments.php` (should show login form)

## 📧 Email Configuration

### For cPanel Hosting:
The PHP `mail()` function should work automatically. Make sure:
1. Your domain has proper MX records
2. The "from" email address exists on your domain
3. Check spam folders for test emails

### For Better Email Delivery:
Consider using SMTP instead of PHP mail():

```php
// Add to appointments.php for better email delivery
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;

// Configure SMTP settings
$mail = new PHPMailer(true);
$mail->isSMTP();
$mail->Host = 'mail.yourdomain.com';
$mail->SMTPAuth = true;
$mail->Username = 'noreply@yourdomain.com';
$mail->Password = 'your_email_password';
$mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
$mail->Port = 587;
```

## 🔐 Admin Dashboard

### Access:
- URL: `https://yourdomain.com/backend/admin/appointments.php`
- Default Password: `jalaram2024` (change this in config!)

### Features:
- ✅ View all appointments
- ✅ Filter by status, date, department
- ✅ Update appointment status
- ✅ Emergency appointment highlighting
- ✅ Direct call/email links
- ✅ Mobile responsive

### Security:
1. **Change the admin password** in `config.php`
2. **Restrict access** by IP if possible
3. **Use HTTPS** for the admin panel
4. **Regular backups** of the database

## 📱 Frontend Integration

The React component is already configured to send data to `/backend/api/appointments.php`.

### API Endpoint:
- **URL**: `POST /backend/api/appointments.php`
- **Content-Type**: `application/json`
- **CORS**: Enabled for your domain

### Request Format:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+254712345678",
  "department": "Physician Clinic",
  "preferredDate": "2024-01-15",
  "preferredTime": "10:00 AM",
  "reason": "Regular checkup",
  "isEmergency": false
}
```

### Response Format:
```json
{
  "success": true,
  "message": "Appointment request submitted successfully",
  "appointment_id": 123
}
```

## 🛠️ Troubleshooting

### Common Issues:

1. **Database Connection Failed**
   - Check database credentials in config.php
   - Ensure database user has proper permissions
   - Verify database name format (usually: username_dbname)

2. **Emails Not Sending**
   - Check spam folders
   - Verify email addresses exist on your domain
   - Test with a simple PHP mail script
   - Consider using SMTP instead of PHP mail()

3. **CORS Errors**
   - Add your domain to allowed origins in config.php
   - Check that the API endpoint is accessible
   - Verify the frontend is making requests to the correct URL

4. **Admin Panel Not Working**
   - Check file permissions (755 for directories, 644 for files)
   - Verify PHP sessions are working
   - Check error logs in cPanel

### Error Logs:
- Check cPanel → Error Logs for PHP errors
- Enable error reporting during development:
```php
ini_set('display_errors', 1);
error_reporting(E_ALL);
```

## 📊 Database Schema

### Main Tables:
- **appointments**: Stores all appointment requests
- **departments**: Available medical departments
- **time_slots**: Available appointment times
- **admin_users**: Admin panel users (optional)

### Key Fields:
- `status`: pending, confirmed, cancelled, completed
- `is_emergency`: Boolean flag for urgent appointments
- `preferred_date`: Patient's preferred appointment date
- `created_at`: When the request was submitted

## 🔄 Maintenance

### Regular Tasks:
1. **Backup Database**: Weekly database backups
2. **Clean Old Data**: Archive completed appointments older than 1 year
3. **Monitor Emails**: Check that notifications are being sent
4. **Update Passwords**: Change admin passwords regularly

### Monitoring:
- Check appointment volume trends
- Monitor emergency appointment frequency
- Review email delivery success rates
- Track popular departments and time slots

## 📞 Support

For technical support with this backend system:
1. Check the troubleshooting section above
2. Review cPanel error logs
3. Test individual components (database, email, API)
4. Contact your hosting provider for server-specific issues

---

**Security Note**: Always use HTTPS in production and keep your admin passwords secure!
