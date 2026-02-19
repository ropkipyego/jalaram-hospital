// Alternative email service using EmailJS (no backend required)
// This is a simpler solution that sends emails directly from the frontend

import emailjs from '@emailjs/browser'

// EmailJS Configuration
// Sign up at https://www.emailjs.com/ and get your keys
const EMAILJS_CONFIG = {
  serviceId: 'service_kjk7awh',     // Get from EmailJS dashboard
  templateId: 'template_urjtw99',   // Get from EmailJS dashboard
  publicKey: 'l1A_afJiOLlKusuAw'      // Get from EmailJS dashboard
}


// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey)

// Test function to verify EmailJS setup
export const testEmailJS = async () => {
  try {
    console.log('Testing EmailJS configuration...')

    const testData = {
      to_email: 'brianrop36@gmail.com',
      patient_name: 'Test Patient',
      patient_email: 'test@example.com',
      patient_phone: '+254712345678',
      department: 'General Inquiry',
      preferred_date: '2024-01-15',
      preferred_time: '10:00 AM',
      reason: 'Test appointment',
      is_emergency: 'No',
      submission_time: new Date().toLocaleString(),
      appointment_id: 'TEST-123'
    }

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      testData
    )

    console.log('Test email sent successfully:', response)
    return { success: true, response }

  } catch (error) {
    console.error('Test email failed:', error)
    return { success: false, error: error.message }
  }
}

export const sendAppointmentEmail = async (appointmentData) => {
  try {
    // Debug: Log configuration
    console.log('EmailJS Config:', {
      serviceId: EMAILJS_CONFIG.serviceId,
      templateId: EMAILJS_CONFIG.templateId,
      publicKey: EMAILJS_CONFIG.publicKey ? 'Set' : 'Missing'
    })

    // Validate configuration
    if (!EMAILJS_CONFIG.serviceId || !EMAILJS_CONFIG.templateId || !EMAILJS_CONFIG.publicKey) {
      throw new Error('EmailJS configuration is incomplete. Please check your service ID, template ID, and public key.')
    }

    // Prepare email data
    const emailData = {
      to_email: 'brianrop36@gmail.com', // Hospital email
      patient_name: `${appointmentData.firstName} ${appointmentData.lastName}`,
      patient_email: appointmentData.email,
      patient_phone: appointmentData.phone,
      department: appointmentData.department,
      preferred_date: appointmentData.preferredDate,
      preferred_time: appointmentData.preferredTime || 'No preference',
      reason: appointmentData.reason || 'Not specified',
      is_emergency: appointmentData.isEmergency ? 'YES - URGENT' : 'No',
      submission_time: new Date().toLocaleString('en-KE', {
        timeZone: 'Africa/Nairobi',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      appointment_id: `APT-${Date.now()}`
    }

    // Debug: Log email data
    console.log('Sending email with data:', emailData)

    // Send email to hospital
    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      emailData
    )

    console.log('Email sent successfully:', response)

    // Check response status
    if (response.status === 200) {
      return {
        success: true,
        message: 'Appointment request sent successfully',
        appointment_id: emailData.appointment_id
      }
    } else {
      throw new Error(`EmailJS returned status: ${response.status}`)
    }

  } catch (error) {
    console.error('Email sending failed:', error)

    // More specific error messages
    if (error.message.includes('Invalid template ID')) {
      throw new Error('Email template configuration error. Please contact support.')
    } else if (error.message.includes('Invalid service ID')) {
      throw new Error('Email service configuration error. Please contact support.')
    } else if (error.message.includes('Invalid public key')) {
      throw new Error('Email authentication error. Please contact support.')
    } else if (error.message.includes('network')) {
      throw new Error('Network error. Please check your internet connection and try again.')
    } else {
      throw new Error(`Failed to send appointment request: ${error.message}. Please try again or call us directly at 0726100462.`)
    }
  }
}

// Alternative: Send to Google Sheets (using Google Apps Script)
export const sendToGoogleSheets = async (appointmentData) => {
  try {
    // You'll need to create a Google Apps Script web app
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'
    
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Required for Google Apps Script
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...appointmentData,
        timestamp: new Date().toISOString(),
        appointment_id: `APT-${Date.now()}`
      })
    })

    return {
      success: true,
      message: 'Appointment request submitted successfully',
      appointment_id: `APT-${Date.now()}`
    }

  } catch (error) {
    console.error('Google Sheets submission failed:', error)
    throw new Error('Failed to submit appointment request. Please try again.')
  }
}

// Webhook service (works with Zapier, Make.com, etc.)
export const sendToWebhook = async (appointmentData) => {
  try {
    // Replace with your webhook URL from Zapier, Make.com, or similar
    const WEBHOOK_URL = 'https://hooks.zapier.com/hooks/catch/YOUR_WEBHOOK_ID/'
    
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...appointmentData,
        timestamp: new Date().toISOString(),
        appointment_id: `APT-${Date.now()}`,
        source: 'Jalaram Hospital Website'
      })
    })

    if (!response.ok) {
      throw new Error('Webhook request failed')
    }

    return {
      success: true,
      message: 'Appointment request submitted successfully',
      appointment_id: `APT-${Date.now()}`
    }

  } catch (error) {
    console.error('Webhook submission failed:', error)
    throw new Error('Failed to submit appointment request. Please try again.')
  }
}

// Setup instructions for EmailJS
export const EMAILJS_SETUP_INSTRUCTIONS = `
EmailJS Setup Instructions:

1. Sign up at https://www.emailjs.com/
2. Create a new service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - {{to_email}}
   - {{patient_name}}
   - {{patient_email}}
   - {{patient_phone}}
   - {{department}}
   - {{preferred_date}}
   - {{preferred_time}}
   - {{reason}}
   - {{is_emergency}}
   - {{submission_time}}
   - {{appointment_id}}

4. Get your Service ID, Template ID, and Public Key
5. Update the EMAILJS_CONFIG object above
6. Install EmailJS: npm install @emailjs/browser

Email Template Example:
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
`

// Google Sheets setup instructions
export const GOOGLE_SHEETS_SETUP = `
Google Sheets Setup Instructions:

1. Create a new Google Sheet for appointments
2. Add headers: First Name, Last Name, Email, Phone, Department, Date, Time, Reason, Emergency, Timestamp, ID
3. Go to Extensions → Apps Script
4. Replace the default code with:

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.firstName,
      data.lastName,
      data.email,
      data.phone,
      data.department,
      data.preferredDate,
      data.preferredTime,
      data.reason,
      data.isEmergency,
      data.timestamp,
      data.appointment_id
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({success: true}));
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({success: false, error: error.toString()}));
  }
}

5. Deploy as web app with "Anyone" access
6. Copy the web app URL and update GOOGLE_SCRIPT_URL above
`
