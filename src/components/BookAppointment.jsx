import React, { useState, useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'
import appointmentService, { DEPARTMENTS_LIST, DOCTORS_LIST, TIME_SLOTS } from '../services/appointmentService'
import { trackAppointmentSubmission } from '../services/gtmService'
import { useToast } from './ToastProvider'
import { AlertTriangle, MessageCircle, Printer, CalendarDays } from 'lucide-react'

export default function BookAppointment({ initialDepartment = '', initialDoctor = '' }) {
  const { notify } = useToast()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    department: initialDepartment || '',
    doctor: initialDoctor || 'First Available Specialist',
    preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Defaults to tomorrow
    preferredTime: '09:00 AM',
    reason: '',
    isEmergency: false
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState(null)
  const [submitError, setSubmitError] = useState('')
  const [bookedSlots, setBookedSlots] = useState([])

  // Load booked slots whenever date or doctor changes
  useEffect(() => {
    if (formData.preferredDate) {
      const taken = appointmentService.getBookedSlots(formData.preferredDate, formData.doctor)
      setBookedSlots(taken)
    }
  }, [formData.preferredDate, formData.doctor])

  // If initial department/doctor props change
  useEffect(() => {
    if (initialDepartment) setFormData(p => ({ ...p, department: initialDepartment }))
    if (initialDoctor) setFormData(p => ({ ...p, doctor: initialDoctor }))
  }, [initialDepartment, initialDoctor])

  // Get doctors available for the chosen department
  const filteredDoctors = formData.department 
    ? DOCTORS_LIST.filter(d => d.department.toLowerCase().includes(formData.department.toLowerCase()) || formData.department.toLowerCase().includes(d.department.toLowerCase()))
    : DOCTORS_LIST

  const validateForm = () => {
    const newErrors = {}

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    
    // Phone is mandatory; email is strictly optional!
    if (!formData.phone.trim()) {
      newErrors.phone = 'Kenyan phone number is required'
    } else {
      const cleanPhone = formData.phone.replace(/[\s-]/g, '')
      if (!/^(\+254|0)[17]\d{8}$/.test(cleanPhone)) {
        newErrors.phone = 'Please enter a valid phone number (e.g., 0722123456 or +254722123456)'
      }
    }

    // Email optional validation: only validate syntax if entered
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address or leave blank'
    }

    if (!formData.department) newErrors.department = 'Please select a clinic or department'
    if (!formData.preferredDate) newErrors.preferredDate = 'Please select your preferred date'

    const chosenDate = new Date(formData.preferredDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (chosenDate < today) {
      newErrors.preferredDate = 'Preferred date cannot be in the past'
    }

    if (!formData.preferredTime) newErrors.preferredTime = 'Please select an appointment time slot'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      setSubmitError('')
      trackAppointmentSubmission(formData)
      const confirmed = await appointmentService.bookAppointment(formData)
      setConfirmedBooking(confirmed)
      notify({ title: 'Appointment request received', message: `Reference ${confirmed.id} · Awaiting hospital confirmation.`, type: 'success', duration: 10000 })
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        department: '',
        doctor: 'First Available Specialist',
        preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        preferredTime: '09:00 AM',
        reason: '',
        isEmergency: false
      })
    } catch (err) {
      console.error('Failed to book appointment:', err)
      setSubmitError(err.message || 'We could not submit your request. Please call +254 726 100 462.')
      notify({ title: 'Appointment request not sent', message: err.message || 'Please try again or call +254 726 100 462.', type: 'error', duration: 12000 })
    } finally {
      setIsSubmitting(false)
    }
  }

  const openWhatsAppConfirmation = (booking) => {
    const text = encodeURIComponent(
      `Hello Jalaram Hospital, I have booked appointment ref *${booking.id}* for *${booking.firstName} ${booking.lastName}* in *${booking.department}* on *${booking.preferredDate}* at *${booking.preferredTime}*. Please confirm.`
    )
    window.open(`https://wa.me/254726100462?text=${text}`, '_blank')
  }

  return (
    <section id="appointment-request-form" className="py-16 bg-gradient-to-br from-blue-50/50 via-white to-red-50/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="px-3 py-1 bg-jalaramBlue/10 text-jalaramBlue text-xs font-bold rounded-full uppercase tracking-wider inline-block mb-3">
            Appointment Request
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-jalaramBlue">Book an Appointment Online</h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Tell us which service you need and your preferred date and time. Our team will contact you to confirm availability.
          </p>
        </div>

        {/* 24/7 Emergency Alert Banner */}
        <div className="mb-8 p-4 bg-red-50 border-l-4 border-jalaramRed rounded-xl shadow-sm flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-jalaramRed"><AlertTriangle size={23} aria-hidden="true" /></span>
          <div>
            <h4 className="font-bold text-jalaramRed text-base">Experiencing a Medical Emergency?</h4>
            <p className="text-xs sm:text-sm text-gray-700 mt-0.5">
              Do not wait for a scheduled slot. Call our 24-hour emergency casualty line immediately at{' '}
              <a href="tel:+254726100462" className="font-bold text-jalaramRed hover:underline text-base">
                +254 726 100 462
              </a>{' '}
              or come directly to our hospital at Hyrax, Nakuru-Nairobi Highway.
            </p>
          </div>
        </div>

        {/* Confirmation Modal */}
        {confirmedBooking && (
          <div className="mb-10 bg-white border-2 border-green-500 rounded-2xl p-6 sm:p-8 shadow-2xl animate-fadeInUp">
            <div className="flex items-center gap-3 mb-4 text-green-700">
              <span className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center"><CheckCircle2 className="w-6 h-6 text-green-700" aria-hidden="true" /></span>
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold">Appointment Request Received</h3>
                <p className="text-xs sm:text-sm text-gray-500">Your request has been sent to the hospital team. We will contact you to confirm the appointment.</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-gray-200 rounded-xl p-5 mb-6 grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs text-gray-400 uppercase font-semibold">Reference Number</span>
                <p className="font-mono font-bold text-lg text-jalaramBlue">{confirmedBooking.id}</p>
              </div>
              <div>
                <span className="text-xs text-gray-400 uppercase font-semibold">Patient Name</span>
                <p className="font-semibold text-gray-900">{confirmedBooking.firstName} {confirmedBooking.lastName}</p>
              </div>
              <div>
                <span className="text-xs text-gray-400 uppercase font-semibold">Department & Doctor</span>
                <p className="font-semibold text-gray-900">{confirmedBooking.department} • {confirmedBooking.doctor}</p>
              </div>
              <div>
                <span className="text-xs text-gray-400 uppercase font-semibold">Preferred Date & Time</span>
                <p className="font-semibold text-jalaramRed font-mono">{confirmedBooking.preferredDate} at {confirmedBooking.preferredTime}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-end items-center">
              <button
                onClick={() => openWhatsAppConfirmation(confirmedBooking)}
                className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-sm flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <><MessageCircle size={17} aria-hidden="true" /> WhatsApp Reminder & Details</>
              </button>
              <button
                onClick={() => window.print()}
                className="w-full sm:w-auto px-5 py-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg text-sm transition-all"
              >
                <><Printer size={17} aria-hidden="true" /> Print Slip</>
              </button>
              <button
                onClick={() => setConfirmedBooking(null)}
                className="w-full sm:w-auto px-5 py-3 bg-jalaramBlue text-white font-semibold rounded-lg text-sm hover:bg-jalaramBlue/90 transition-all"
              >
                Book Another Visit
              </button>
            </div>
          </div>
        )}

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 border border-gray-100">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                placeholder="e.g. John"
                value={formData.firstName}
                onChange={handleInputChange}
                className={`w-full border rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none transition-all ${
                  errors.firstName ? 'border-red-400 bg-red-50' : 'border-gray-300'
                }`}
                disabled={isSubmitting}
              />
              {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                placeholder="e.g. Kamau"
                value={formData.lastName}
                onChange={handleInputChange}
                className={`w-full border rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none transition-all ${
                  errors.lastName ? 'border-red-400 bg-red-50' : 'border-gray-300'
                }`}
                disabled={isSubmitting}
              />
              {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                Phone Number <span className="text-red-500">*</span>
                <span className="text-xs text-gray-500 font-normal ml-2">(Safaricom / Airtel)</span>
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="0722 000 000"
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full border rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none transition-all ${
                  errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-300'
                }`}
                disabled={isSubmitting}
              />
              {errors.phone ? (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              ) : (
                <p className="text-gray-400 text-xs mt-1">Our team may contact you on this number.</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                Email Address <span className="text-xs text-gray-400 font-normal">(Optional)</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="patient@example.com (optional)"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full border rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none transition-all ${
                  errors.email ? 'border-red-400 bg-red-50' : 'border-gray-300'
                }`}
                disabled={isSubmitting}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                Department / Specialty Clinic <span className="text-red-500">*</span>
              </label>
              <select
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className={`w-full border rounded-xl p-3.5 text-sm bg-white focus:ring-2 focus:ring-jalaramBlue focus:outline-none transition-all ${
                  errors.department ? 'border-red-400 bg-red-50' : 'border-gray-300'
                }`}
                disabled={isSubmitting}
              >
                <option value="">-- Choose Medical Clinic --</option>
                {DEPARTMENTS_LIST.map((dept, idx) => (
                  <option key={idx} value={dept.name}>
                    {dept.name}
                  </option>
                ))}
              </select>
              {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                Preferred Doctor / Specialist
              </label>
              <select
                name="doctor"
                value={formData.doctor}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-xl p-3.5 text-sm bg-white focus:ring-2 focus:ring-jalaramBlue focus:outline-none transition-all"
                disabled={isSubmitting}
              >
                <option value="First Available Specialist">First Available Specialist</option>
                {filteredDoctors.map((doc) => (
                  <option key={doc.id} value={doc.name}>
                    {doc.name} — {doc.specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-800 mb-1.5">
              Preferred Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={handleInputChange}
              className={`w-full sm:w-72 border rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none transition-all ${
                errors.preferredDate ? 'border-red-400 bg-red-50' : 'border-gray-300'
              }`}
              disabled={isSubmitting}
            />
            {errors.preferredDate && <p className="text-red-500 text-xs mt-1">{errors.preferredDate}</p>}
          </div>

          {/* Interactive Live Slot Picker */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-gray-800">
                Preferred Time <span className="text-red-500">*</span>
              </label>
              <span className="text-xs text-gray-500">
                Selected: <strong className="text-jalaramBlue">{formData.preferredTime}</strong>
              </span>
            </div>
            
            <p className="text-xs text-gray-500 mb-3">Choose the time that suits you best. This is a preference, not live availability; our team will confirm the slot with you.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
              {TIME_SLOTS.map((slot) => {
                const isBooked = bookedSlots.includes(slot)
                const isSelected = formData.preferredTime === slot
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isBooked || isSubmitting}
                    onClick={() => {
                      setFormData(p => ({ ...p, preferredTime: slot }))
                      if (errors.preferredTime) setErrors(e => ({ ...e, preferredTime: '' }))
                    }}
                    className={`py-2 px-1 text-xs font-semibold rounded-lg border transition-all text-center ${
                      isSelected
                        ? 'bg-jalaramBlue text-white border-jalaramBlue shadow'
                        : isBooked
                        ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed line-through'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-jalaramBlue hover:bg-blue-50'
                    }`}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>
            {errors.preferredTime && <p className="text-red-500 text-xs mt-1">{errors.preferredTime}</p>}
          </div>

          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-800 mb-1.5">
              Reason for Visit / Symptoms <span className="text-xs text-gray-400 font-normal">(Optional)</span>
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleInputChange}
              rows="3"
              placeholder="Briefly describe what brings you in or any relevant medical history..."
              className="w-full border border-gray-300 rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none transition-all"
              disabled={isSubmitting}
            />
          </div>

          {submitError && (
            <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {submitError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-jalaramBlue hover:bg-jalaramBlue/90 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-base flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>Submitting Request...</span>
            ) : (
              <span>Send Appointment Request</span>
            )}
          </button>
        </form>
      </div>
    </section>
  )
}
