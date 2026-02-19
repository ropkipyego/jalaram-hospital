import React from 'react'
import { navigateTo } from './Router'

export default function About(){
  return (
    <section id="about" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-jalaramBlue">About Jalaram Hospital</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Saint Christopher Specialized Cure Hospital - Your trusted healthcare partner providing comprehensive medical services with modern technology and compassionate care.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-jalaramBlue mb-6">Excellence in Healthcare</h3>
            <p className="text-gray-700 mb-4">
              Jalaram Hospital was established with a vision to provide world-class healthcare services to the community of Nakuru and surrounding regions. Our team of specialized physicians, surgeons, and dedicated nursing staff work together to provide personalized, patient-centered care.
            </p>
            <p className="text-gray-700 mb-4">
              Located strategically on the Nakuru-Nairobi Highway in Hyrax, we serve the Nakuru community and surrounding areas with comprehensive healthcare services ranging from routine check-ups to specialized treatments and emergency care.
            </p>
            <p className="text-gray-700 mb-6">
              We believe in treating not just the illness, but the whole person, combining modern medical technology with compassionate care in a safe and comfortable environment.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-jalaramBlue/5 rounded-lg">
                <div className="text-2xl font-bold text-jalaramBlue">24/7</div>
                <div className="text-sm text-gray-600">Emergency Services</div>
              </div>
              <div className="text-center p-4 bg-jalaramBlue/5 rounded-lg">
                <div className="text-2xl font-bold text-jalaramBlue">9+</div>
                <div className="text-sm text-gray-600">Medical Specialties</div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigateTo('/about')}
                className="px-6 py-3 bg-jalaramBlue text-white rounded-md hover:bg-jalaramBlue/90 transition-colors font-medium"
              >
                Learn More About Us
              </button>
              <a
                href="#contact"
                className="px-6 py-3 border border-jalaramBlue text-jalaramBlue rounded-md hover:bg-jalaramBlue hover:text-white transition-colors font-medium text-center"
              >
                Contact Us
              </a>
            </div>
          </div>
          <div className="relative">
            <img
              src="/assets/hospital-building.jpg"
              alt="Jalaram Hospital Building"
              className="rounded-2xl shadow-xl w-full h-96 object-cover"
              onError={(e)=>{e.currentTarget.src='/assets/CT SCAN.jpg'}}

            />

            {/* Floating Excellence Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-jalaramBlue/10 rounded-full flex items-center justify-center">
                  <span className="text-jalaramBlue text-xl">⭐</span>
                </div>
                <div>
                  <div className="font-semibold text-jalaramBlue">Excellent Care</div>
                  <div className="text-sm text-gray-500">Trusted by thousands</div>
                </div>
              </div>
            </div>

            {/* Leadership Preview */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-jalaramBlue/10 rounded-full flex items-center justify-center">
                  <span className="text-jalaramBlue text-sm">👨‍⚕️</span>
                </div>
                <div>
                  <div className="font-semibold text-jalaramBlue text-sm">Expert Team</div>
                  <div className="text-xs text-gray-500">Qualified Specialists</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-jalaramBlue text-center mb-8">Why Choose Jalaram Hospital</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-white rounded-xl shadow text-center hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">👨‍⚕️</div>
              <h4 className="font-semibold text-jalaramBlue mb-2">Expert Specialists</h4>
              <p className="text-sm text-gray-600">Qualified medical professionals with years of experience in their respective fields.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow text-center hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">⚡</div>
              <h4 className="font-semibold text-jalaramBlue mb-2">Modern Technology</h4>
              <p className="text-sm text-gray-600">State-of-the-art medical equipment and diagnostic tools for accurate treatment.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow text-center hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">❤️</div>
              <h4 className="font-semibold text-jalaramBlue mb-2">Patient-Centered Care</h4>
              <p className="text-sm text-gray-600">Comprehensive care focused on patient needs, comfort, and satisfaction.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow text-center hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🚨</div>
              <h4 className="font-semibold text-jalaramBlue mb-2">24-Hour Emergency</h4>
              <p className="text-sm text-gray-600">Round-the-clock emergency services with immediate response capabilities.</p>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-gradient-to-br from-jalaramBlue/5 to-jalaramBlue/10 rounded-xl">
            <h3 className="font-semibold text-xl text-jalaramBlue mb-4">Our Mission</h3>
            <p className="text-gray-700">
              To provide exceptional healthcare services with compassion, integrity, and excellence, ensuring every patient receives personalized care in a safe and comfortable environment.
            </p>
          </div>
          <div className="p-8 bg-gradient-to-br from-jalaramRed/5 to-jalaramRed/10 rounded-xl">
            <h3 className="font-semibold text-xl text-jalaramBlue mb-4">Our Vision</h3>
            <p className="text-gray-700">
              To be the leading healthcare provider in the region, recognized for our commitment to quality care, medical excellence, and community health improvement.
            </p>
          </div>
          <div className="p-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl">
            <h3 className="font-semibold text-xl text-jalaramBlue mb-4">Our Values</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• <strong>Compassionate Care</strong></li>
              <li>• <strong>Medical Excellence</strong></li>
              <li>• <strong>Patient Safety</strong></li>
              <li>• <strong>Integrity & Ethics</strong></li>
              <li>• <strong>Community Service</strong></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
