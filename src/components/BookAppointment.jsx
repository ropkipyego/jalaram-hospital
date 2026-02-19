import React, { useState } from 'react'
import { sendAppointmentEmail, sendToGoogleSheets, sendToWebhook } from '../services/emailService'
import { trackAppointmentSubmission } from '../services/gtmService'

const departments = [
  'General Inquiry',
  'Physician Clinic (General Medicine/Internal Medicine)',
  'Pediatrics & Child Health',
  'Obstetrics & Gynecology (Maternity)',
  'Surgery (General & Specialized)',
  'Orthopedics & Trauma',
  'ENT (Ear, Nose & Throat)',
  'Dental Clinic',
  'Physiotherapy & Rehabilitation',
  'Radiology & Imaging (X-ray, Ultrasound, CT, MRI)',
  'Laboratory & Diagnostics',
  'Pharmacy',
  'Emergency & Critical Care (Casualty, ICU, HDU)'
]

const timeSlots = [
  '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'
]

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    preferredDate: '',
    preferredTime: '',
    reason: '',
    isEmergency: false
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success', 'error', null

  const validateForm = () => {
    const newErrors = {}

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^(\+254|0)[17]\d{8}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid Kenyan phone number'
    }
    if (!formData.department) newErrors.department = 'Please select a department'
    if (!formData.preferredDate) newErrors.preferredDate = 'Please select a preferred date'

    // Check if date is not in the past
    if (formData.preferredDate && new Date(formData.preferredDate) < new Date().setHours(0,0,0,0)) {
      newErrors.preferredDate = 'Please select a future date'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Track appointment form submission in GTM/GA4
      trackAppointmentSubmission(formData)

      // Option 1: PHP Backend (recommended for full functionality)
      //const result = await submitToPhpBackend(formData)

      // Option 2: EmailJS (uncomment to use instead)
      const result = await sendAppointmentEmail(formData)

      // Option 3: Google Sheets (uncomment to use instead)
      // const result = await sendToGoogleSheets(formData)

      // Option 4: Webhook service (uncomment to use instead)
      // const result = await sendToWebhook(formData)

      console.log('Appointment submitted successfully:', result)
      setSubmitStatus('success')

      // Reset form after successful submission
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        department: '',
        preferredDate: '',
        preferredTime: '',
        reason: '',
        isEmergency: false
      })
    } catch (error) {
      console.error('Error submitting appointment:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  // PHP Backend submission
  const submitToPhpBackend = async (data) => {
    const response = await fetch('/backend/api/appointments.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    })

    const result = await response.json()

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Failed to submit appointment')
    }

    return result
  }

  return (
    <section id="book-appointment" className="py-12 sm:py-16 bg-gradient-to-br from-jalaramBlue/5 to-jalaramRed/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-jalaramBlue">Book an Appointment</h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600">Schedule your visit with our expert medical team. We'll confirm your appointment within 24 hours.</p>
        </div>

        {/* Emergency Notice */}
        <div className="mb-6 sm:mb-8 p-3 sm:p-4 bg-jalaramRed/10 border border-jalaramRed/20 rounded-xl">
          <div className="flex items-start sm:items-center gap-3">
            <span className="text-xl sm:text-2xl">🚨</span>
            <div>
              <h3 className="font-semibold text-jalaramRed">Medical Emergency?</h3>
              <p className="text-sm text-gray-700">For urgent medical situations, call us immediately at <a href="tel:0726100462" className="font-semibold text-jalaramRed hover:underline">0726100462</a> or visit our 24-hour emergency department.</p>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {submitStatus === 'success' && (
          <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <h3 className="font-semibold text-green-800">Appointment Request Submitted!</h3>
                <p className="text-sm text-green-700">Thank you! We will contact you shortly to confirm your appointment.</p>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {submitStatus === 'error' && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">❌</span>
              <div>
                <h3 className="font-semibold text-red-800">Submission Failed</h3>
                <p className="text-sm text-red-700">Sorry, there was an error submitting your request. Please try again or call us directly.</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className={`w-full border rounded-md p-2 sm:p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent ${
                  errors.firstName ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your first name"
                disabled={isSubmitting}
              />
              {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className={`w-full border rounded-md p-2 sm:p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent ${
                  errors.lastName ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your last name"
                disabled={isSubmitting}
              />
              {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full border rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent ${
                  errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="your.email@example.com"
                disabled={isSubmitting}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full border rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent ${
                  errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="+254 7XX XXX XXX"
                disabled={isSubmitting}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Department/Service *</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              className={`w-full border rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent transition-all duration-200 ${
                errors.department ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
              disabled={isSubmitting}
              style={{ minHeight: '48px' }}
            >
              <option value="">Select a department</option>
              {departments.map((dept, index) => (
                <option key={index} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
              <input
                type="date"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleInputChange}
                className={`w-full border rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent ${
                  errors.preferredDate ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                min={new Date().toISOString().split('T')[0]}
                disabled={isSubmitting}
              />
              {errors.preferredDate && <p className="text-red-500 text-xs mt-1">{errors.preferredDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
              <select
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent"
                disabled={isSubmitting}
              >
                <option value="">Select preferred time</option>
                {timeSlots.map((time, index) => (
                  <option key={index} value={time}>{time}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Visit</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent"
              rows="4"
              placeholder="Please describe your symptoms or reason for the appointment..."
            ></textarea>
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="isEmergency"
                checked={formData.isEmergency}
                onChange={handleInputChange}
                className="w-4 h-4 text-jalaramRed border-gray-300 rounded focus:ring-jalaramRed"
              />
              <span className="text-sm text-gray-700">This is an urgent/emergency appointment request</span>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex-1 px-8 py-3 rounded-md font-medium transition-colors flex items-center justify-center gap-2 ${
                isSubmitting
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-jalaramBlue text-white hover:bg-jalaramBlue/90'
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                'Book Appointment'
              )}
            </button>
            <a
              href="tel:0726100462"
              className="flex-1 px-8 py-3 bg-jalaramRed text-white rounded-md hover:bg-jalaramRed/90 transition-colors font-medium text-center"
            >
              Call to Book: 0726100462
            </a>
          </div>

          <p className="text-xs text-gray-500 mt-4 text-center">
            * Required fields. We will contact you within 24 hours to confirm your appointment.
          </p>
        </form>
      </div>
    </section>
  )
}
