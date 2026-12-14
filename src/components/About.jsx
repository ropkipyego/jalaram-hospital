import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { navigateTo } from './Router'

export default function About(){
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="px-3.5 py-1 bg-jalaramBlue/10 text-jalaramBlue text-xs font-bold rounded-full uppercase tracking-wider inline-block mb-3">
            About Our Medical Institution
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-jalaramBlue">About Jalaram Hospital</h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Operating as <strong>Jalaram Hospital</strong> and registered as <strong>Jalaram St. Christopher Hospital</strong> — providing compassionate, advanced medical care on the Nakuru-Nairobi Highway, Hyrax.

          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-5">Excellence in Healthcare for Nakuru & The Rift Valley</h3>
            <p className="text-gray-700 mb-4 leading-relaxed text-sm sm:text-base">
              Jalaram St. Christopher Hospital was established with a clear commitment: to provide accessible, patient-centered, and specialized healthcare to families throughout Nakuru and the wider region.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed text-sm sm:text-base">
              Strategically situated along the Nakuru-Nairobi Highway in Hyrax, our modern medical facility features fully equipped surgical theatres, an advanced diagnostic imaging center (CT Scan, Ultrasound, Digital X-ray), 24/7 casualty trauma care, intensive care units, and a dedicated day-care oncology infusion suite.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed text-sm sm:text-base">
              Whether you need a routine health check-up, maternity care, specialized orthopedic surgery, or round-the-clock emergency assistance, our team of dedicated medical specialists treats every patient with clinical precision and heartfelt compassion.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-4 bg-blue-50/70 rounded-xl border border-blue-100">
                <div className="text-2xl font-extrabold text-jalaramBlue">24/7</div>
                <div className="text-xs text-gray-600 font-medium mt-1">Emergency Casualty</div>
              </div>
              <div className="text-center p-4 bg-blue-50/70 rounded-xl border border-blue-100">
                <div className="text-2xl font-extrabold text-jalaramBlue">12+</div>
                <div className="text-xs text-gray-600 font-medium mt-1">Specialized Clinics</div>
              </div>
              <div className="text-center p-4 bg-blue-50/70 rounded-xl border border-blue-100">
                <div className="text-2xl font-extrabold text-jalaramBlue">SHA</div>
                <div className="text-xs text-gray-600 font-medium mt-1">Accredited Center</div>
              </div>
              <div className="text-center p-4 bg-blue-50/70 rounded-xl border border-blue-100">
                <div className="text-2xl font-extrabold text-jalaramBlue">100%</div>
                <div className="text-xs text-gray-600 font-medium mt-1">Dedicated Doctors</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigateTo('/about')}
                className="px-6 py-3.5 bg-jalaramRed text-white rounded-xl hover:bg-jalaramBlue/90 transition-all font-semibold text-sm shadow-md text-center"
              >
                Learn More About Our Facility
              </button>
              <button
                onClick={() => navigateTo('/doctors')}
                className="px-6 py-3.5 border-2 border-jalaramBlue text-jalaramBlue rounded-xl hover:bg-blue-50 transition-all font-semibold text-sm text-center"
              >
                Meet Our Specialists
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="/assets/main.jpeg"
                alt="Jalaram St. Christopher Hospital Building in Nakuru"
                className="w-full h-96 sm:h-[460px] object-cover"
                onError={(e)=>{e.currentTarget.src='/assets/main.jpeg'}}
              />
            </div>

            {/* Floating Excellence Card */}
            <div className="absolute -bottom-6 -left-4 sm:left-6 bg-white p-5 rounded-2xl shadow-xl border border-gray-100 max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 text-xl font-bold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">Registered & Accredited</div>
                  <div className="text-xs text-gray-500">Ministry of Health & SHA Kenya</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
