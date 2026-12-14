import React from 'react'
import { ArrowRight, CalendarDays, Mail, MapPin, Phone } from 'lucide-react'
import { navigateTo } from './Router'

export default function ContactBrief() {
  return (
    <section id="contact" className="relative py-12 sm:py-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/hospital-reception.jpg"
          alt="Hospital Reception - Get In Touch"
          className="w-full h-full object-cover"
          onError={(e)=>{e.currentTarget.src='/assets/self.jpg'}}

        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-jalaramBlue/75 to-white/80"></div>

      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center text-white mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Get in Touch</h2>
          <p className="text-lg sm:text-xl opacity-90 max-w-2xl mx-auto">
            Ready to experience exceptional healthcare? Contact us today for appointments or inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Quick Contact */}
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6">
            <div className="w-16 h-16 mx-auto mb-3 sm:mb-4 rounded-2xl border border-white/25 bg-white/15 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
              <Phone className="w-8 h-8 text-white" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Call Us</h3>
            <p className="text-white/80 mb-3 sm:mb-4 text-xs sm:text-sm">24/7 Emergency & Appointments</p>
            <a
              href="tel:0726100462"
              className="inline-block px-4 sm:px-6 py-2 sm:py-3 bg-white text-jalaramBlue rounded-lg font-semibold hover:bg-gray-100 transition-colors animate-phone-glow text-sm sm:text-base"
            >
              0726100462
            </a>
          </div>

          {/* Location */}
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6">
            <div className="w-16 h-16 mx-auto mb-3 sm:mb-4 rounded-2xl border border-white/25 bg-white/15 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
              <MapPin className="w-8 h-8 text-white" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Visit Us</h3>
            <p className="text-white/80 mb-3 sm:mb-4 text-xs sm:text-sm">Nakuru-Nairobi Highway, Hyrax</p>
            <button
              onClick={() => navigateTo('/contact')}
              className="inline-block px-4 sm:px-6 py-2 sm:py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-colors text-sm sm:text-base"
            >
              Get Directions
            </button>
          </div>

          {/* Email */}
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6">
            <div className="w-16 h-16 mx-auto mb-3 sm:mb-4 rounded-2xl border border-white/25 bg-white/15 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
              <Mail className="w-8 h-8 text-white" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Email Us</h3>
            <p className="text-white/80 mb-3 sm:mb-4 text-xs sm:text-sm">General inquiries & information</p>
            <a
              href="mailto:info@jalaram.co.ke"
              className="inline-block px-4 sm:px-6 py-2 sm:py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-colors text-sm sm:text-base"
            >
              info@jalaram.co.ke
            </a>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="text-center mt-12">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#book-appointment" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-jalaramBlue rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg"
            >
              <CalendarDays className="w-5 h-5" aria-hidden="true" />
              Book Appointment Online
            </a>
            <button 
              onClick={() => navigateTo('/contact')}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-colors text-lg"
            >
              Full Contact Information
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        

        {/* Call to Action */}
        <div className="text-center mt-8 sm:mt-12">
          <a
            href="#book-appointment"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-jalaramRed text-white rounded-lg font-semibold hover:bg-jalaramRed/90 transition-colors text-base sm:text-lg shadow-lg"
          >
            <CalendarDays className="w-5 h-5" aria-hidden="true" />
            Book Your Appointment Now
          </a>
        </div>
      </div>
    </section>
  )
}
