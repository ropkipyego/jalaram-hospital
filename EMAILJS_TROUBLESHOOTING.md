# EmailJS Troubleshooting Guide

## 🔍 Current Issue
EmailJS is not sending emails and no error is being shown. Let's debug this step by step.

## 📋 Your Current Configuration
- **Service ID**: `service_kjk7awh`
- **Template ID**: `template_urjtw99`
- **Public Key**: `l1A_afJiOLlKusuAw`
- **Target Email**: `brianrop36@gmail.com`

## 🛠️ Debugging Steps

### Step 1: Test EmailJS Configuration
1. **Open your website** in the browser
2. **Look for the "EmailJS Test" box** in the top-left corner
3. **Click "Test EmailJS"** button
4. **Check browser console** (F12 → Console tab) for detailed logs
5. **Check your email** (including spam folder)

### Step 2: Verify EmailJS Dashboard Setup

#### A. Service Configuration
1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/admin)
2. Click **"Email Services"**
3. Verify your service `service_kjk7awh` exists and is **connected**
4. Test the service connection

#### B. Template Configuration
1. Click **"Email Templates"**
2. Find template `template_urjtw99`
3. **Verify all variables are correctly mapped**:

**Required Template Variables:**
```
{{to_email}} - Recipient email
{{patient_name}} - Patient full name
{{patient_email}} - Patient email
{{patient_phone}} - Patient phone
{{department}} - Medical department
{{preferred_date}} - Appointment date
{{preferred_time}} - Appointment time
{{reason}} - Reason for visit
{{is_emergency}} - Emergency status
{{submission_time}} - When submitted
{{appointment_id}} - Unique ID
```

**Sample Template:**
```html
Subject: New Appointment Request - {{patient_name}}

Dear Jalaram Hospital Team,

A new appointment request has been submitted:

Patient Information:
- Name: {{patient_name}}
- Email: {{patient_email}}
- Phone: {{patient_phone}}

Appointment Details:
- Department: {{department}}
- Preferred Date: {{preferred_date}}
- Preferred Time: {{preferred_time}}
- Reason: {{reason}}
- Emergency: {{is_emergency}}

Submitted: {{submission_time}}
Reference ID: {{appointment_id}}

Please contact the patient to confirm the appointment.

Best regards,
Jalaram Hospital Website
```

#### C. Public Key Configuration
1. Go to **"Account"** → **"General"**
2. Find **"Public Key"** section
3. Verify the key matches: `l1A_afJiOLlKusuAw`
4. Check if **"Restrict to specific domains"** is enabled
5. If enabled, add your domains:
   - `localhost:5173` (for development)
   - `yourdomain.com` (for production)

### Step 3: Common Issues & Solutions

#### Issue 1: Template Variables Not Working
**Problem**: Email sends but variables show as `{{variable_name}}`
**Solution**: 
- Check variable names match exactly (case-sensitive)
- Ensure no extra spaces in variable names
- Test template with "Test" button in EmailJS dashboard

#### Issue 2: Service Not Connected
**Problem**: Service shows as disconnected
**Solution**:
- Reconnect your email service (Gmail, Outlook, etc.)
- Check email service permissions
- Verify 2FA settings if using Gmail

#### Issue 3: Domain Restrictions
**Problem**: Works on localhost but not on live site
**Solution**:
- Add your live domain to allowed domains
- Check CORS settings
- Verify HTTPS is being used

#### Issue 4: Rate Limiting
**Problem**: First email works, subsequent ones don't
**Solution**:
- Check EmailJS usage limits
- Upgrade plan if needed
- Implement proper error handling

### Step 4: Browser Console Debugging

Open browser console and look for these messages:

**Success Messages:**
```
EmailJS Config: {serviceId: "service_kjk7awh", templateId: "template_urjtw99", publicKey: "Set"}
Sending email with data: {to_email: "brianrop36@gmail.com", ...}
Email sent successfully: {status: 200, ...}
```

**Error Messages:**
```
EmailJS configuration is incomplete
Invalid template ID
Invalid service ID  
Invalid public key
Network error
```

### Step 5: Alternative Testing

If the test component doesn't work, try this in browser console:

```javascript
// Test EmailJS directly
emailjs.send('service_kjk7awh', 'template_urjtw99', {
  to_email: 'brianrop36@gmail.com',
  patient_name: 'Test Patient',
  patient_email: 'test@example.com',
  patient_phone: '+254712345678',
  department: 'General Inquiry',
  preferred_date: '2024-01-15',
  preferred_time: '10:00 AM',
  reason: 'Test',
  is_emergency: 'No',
  submission_time: new Date().toLocaleString(),
  appointment_id: 'TEST-123'
}).then(response => {
  console.log('SUCCESS!', response.status, response.text);
}).catch(error => {
  console.log('FAILED...', error);
});
```

## 🔧 Quick Fixes

### Fix 1: Recreate Template
1. Delete current template
2. Create new template with exact variable names
3. Update template ID in code

### Fix 2: Check Email Service
1. Disconnect and reconnect email service
2. Verify email service is active
3. Check service quotas

### Fix 3: Update Configuration
If you need to change any IDs:

```javascript
// In src/services/emailService.js
const EMAILJS_CONFIG = {
  serviceId: 'your_new_service_id',
  templateId: 'your_new_template_id', 
  publicKey: 'your_new_public_key'
}
```

## 📞 Still Not Working?

### Fallback Options:

1. **Use PHP Backend**: Switch to the PHP backend solution
2. **Use Google Sheets**: Switch to Google Sheets integration
3. **Use Webhook**: Use Zapier or similar service
4. **Direct Email**: Add a mailto link as backup

### Contact Support:
- EmailJS Support: [support@emailjs.com](mailto:support@emailjs.com)
- Check EmailJS Status: [status.emailjs.com](https://status.emailjs.com)

## 🎯 Next Steps

1. **Run the test** using the EmailJS Test component
2. **Check browser console** for detailed error messages
3. **Verify EmailJS dashboard** settings
4. **Test template** directly in EmailJS dashboard
5. **Check email delivery** (including spam folder)

Once you identify the specific error, we can fix it quickly!
