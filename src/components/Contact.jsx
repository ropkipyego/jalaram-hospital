import React, { useState } from 'react'
import { CarFront, BusFront, Ambulance } from 'lucide-react'
import { PhoneCall, Mail, MapPin, Map, Clock3, CheckCircle2, CircleX, LoaderCircle, Send } from 'lucide-react'

export default function Contact(){
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      console.log('Contact form data:', contactForm)
      setSubmitStatus('success')
      setContactForm({ name: '', phone: '', email: '', service: '', message: '' })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleContactChange = (e) => {
    setContactForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }
  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-jalaramBlue">Contact Us</h2>
          <p className="mt-4 text-lg text-gray-600">Get in touch for appointments, enquiries, or emergency services.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="font-semibold text-jalaramBlue mb-4 flex items-center gap-2">
                <PhoneCall className="w-5 h-5" aria-hidden="true" /> Phone & Emergency
              </h3>
              <p className="text-sm text-gray-600 mb-2">24-Hour Emergency Line:</p>
              <p className="text-lg font-semibold text-jalaramRed mb-3">
                <a href="tel:0726100462" className="hover:underline">0726100462</a>
              </p>
              <p className="text-xs text-gray-500">Available 24/7 for emergencies and walk-ins</p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="font-semibold text-jalaramBlue mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5" aria-hidden="true" /> Email
              </h3>
              <p className="text-sm text-gray-600 mb-2">General Inquiries:</p>
              <p className="text-lg">
                <a href="mailto:info@jalaram.co.ke" className="text-jalaramBlue hover:underline">info@jalaram.co.ke</a>
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="font-semibold text-jalaramBlue mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" aria-hidden="true" /> Location
              </h3>
              <p className="text-sm text-gray-600 mb-2">Address:</p>
              <p className="text-sm font-medium">Nakuru-Nairobi Highway</p>
              <p className="text-sm font-medium">Hyrax, Nakuru</p>
              <p className="text-sm font-medium">Kenya</p>
              <div className="mt-4">
                <a
                  href="https://maps.google.com/?q=Nakuru-Nairobi+Highway,+Hyrax,+Nakuru,+Kenya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-jalaramBlue hover:text-jalaramRed transition-colors text-sm"
                >
                  <Map className="w-4 h-4" aria-hidden="true" /> View on Google Maps
                </a>
              </div>
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="font-semibold text-jalaramBlue mb-4 flex items-center gap-2">
                <Clock3 className="w-5 h-5" aria-hidden="true" /> Office Hours
              </h3>
              <p className="text-sm text-gray-600 mb-2">Regular Hours:</p>
              <p className="text-sm font-medium">Monday - Saturday</p>
              <p className="text-sm font-medium">8:00 AM - 5:00 PM</p>
              <p className="text-xs text-gray-500 mt-2">Emergency services available 24/7</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="p-8 bg-white rounded-xl shadow">
              <h3 className="text-xl font-semibold text-jalaramBlue mb-6">Send us a Message</h3>

              {/* Success Message */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-7 h-7 text-green-600 shrink-0" aria-hidden="true" />
                    <div>
                      <h4 className="font-semibold text-green-800">Message Sent!</h4>
                      <p className="text-sm text-green-700">Thank you for contacting us. We'll get back to you soon.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <CircleX className="w-7 h-7 text-red-600 shrink-0" aria-hidden="true" />
                    <div>
                      <h4 className="font-semibold text-red-800">Message Failed</h4>
                      <p className="text-sm text-red-700">Sorry, there was an error. Please try again or call us directly.</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleContactChange}
                      className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent"
                      placeholder="Your full name"
                      disabled={isSubmitting}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={contactForm.phone}
                      onChange={handleContactChange}
                      className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent"
                      placeholder="+254 7XX XXX XXX"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent"
                    placeholder="your.email@example.com"
                    disabled={isSubmitting}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Needed</label>
                  <select
                    name="service"
                    value={contactForm.service}
                    onChange={handleContactChange}
                    className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent"
                    disabled={isSubmitting}
                  >
                    <option value="">Select a service</option>
                    <option value="appointment">Book Appointment</option>
                    <option value="emergency">Emergency</option>
                    <option value="physician">Physician Clinic</option>
                    <option value="pediatrics">Pediatrics</option>
                    <option value="surgery">Surgery</option>
                    <option value="orthopedics">Orthopedics</option>
                    <option value="ent">ENT</option>
                    <option value="gynecology">Gynecology & Obstetrics</option>
                    <option value="endoscopy">Endoscopy</option>
                    <option value="laboratory">Laboratory</option>
                    <option value="physiotherapy">Physiotherapy</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-jalaramBlue focus:border-transparent"
                    rows="5"
                    placeholder="Please describe your inquiry or appointment request..."
                    disabled={isSubmitting}
                    required
                  ></textarea>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-8 py-3 rounded-md font-medium transition-colors flex items-center gap-2 ${
                      isSubmitting
                        ? 'bg-gray-400 text-white cursor-not-allowed'
                        : 'bg-jalaramBlue text-white hover:bg-jalaramBlue/90'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle className="animate-spin h-4 w-4" aria-hidden="true" />{/*
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>*/}
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                  <a
                    href="tel:0726100462"
                    className="px-8 py-3 bg-jalaramRed text-white rounded-md hover:bg-jalaramRed/90 transition-colors font-medium"
                  >
                    Call Now
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Google Maps Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-jalaramBlue">Find Us</h3>
            <p className="text-gray-600 mt-2">Located on Nakuru-Nairobi Highway for easy access</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="aspect-w-16 aspect-h-9 h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.234567890123!2d36.0661!3d-0.3031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMTgnMTEuMiJTIDM2wrAwMycxNy45IkU!5e0!3m2!1sen!2ske!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Jalaram Hospital Location"
                className="w-full h-full"
              ></iframe>
            </div>
            <div className="p-6 bg-gray-50">
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div>
                  <h4 className="font-semibold text-jalaramBlue mb-2"><CarFront className="w-4 h-4 inline mr-2" aria-hidden="true" />By Car</h4>
                  <p className="text-sm text-gray-600">Easy access from Nakuru-Nairobi Highway with ample parking</p>
                </div>
                <div>
                  <h4 className="font-semibold text-jalaramBlue mb-2"><BusFront className="w-4 h-4 inline mr-2" aria-hidden="true" />Public Transport</h4>
                  <p className="text-sm text-gray-600">Accessible by matatu and bus services along the highway</p>
                </div>
                <div>
                  <h4 className="font-semibold text-jalaramBlue mb-2"><Ambulance className="w-4 h-4 inline mr-2" aria-hidden="true" />Emergency Access</h4>
                  <p className="text-sm text-gray-600">24/7 emergency vehicle access with dedicated entrance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
