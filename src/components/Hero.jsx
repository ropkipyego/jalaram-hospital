
import React from 'react'
import {
  Ambulance,
  ArrowRight,
  Clock,
  Hospital,
  Phone,
  ShieldCheck,
  Stethoscope,
  Zap
} from 'lucide-react'

const features = [
  {
    icon: Clock,
    title: '24/7 Emergency',
  },
  {
    icon: Stethoscope,
    title: 'Specialized Care',
  },
  {
    icon: ShieldCheck,
    title: 'SHA & Major Insurance',
  },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white/80 backdrop-blur-[1px]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center py-12 sm:py-16 lg:py-20">

          {/* LEFT: HERO CONTENT */}
          <div className="order-2 lg:order-1 max-w-2xl">

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-600"></span>
              </span>

              <span className="text-sm font-semibold text-green-800">
                Available 24 Hours, 7 Days a Week
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08] text-slate-900 mb-6">
              Expert Healthcare.
              <span className="block text-jalaramBlue mt-2">
                Compassionate Care.
              </span>
              <span className="block text-jalaramRed">
                Better Outcomes.
              </span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-lg sm:text-xl font-semibold text-slate-700 mb-4">
              Jalaram Hospital (Saint Christopher Specialized Cure Hospital)
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
              Your health is our priority. Experience comprehensive
              medical care, specialized treatment and modern diagnostics
              delivered by a dedicated team of healthcare professionals
              in Hyrax, Nakuru.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">

              <a
                href="#book-appointment"
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-jalaramBlue text-white font-bold text-base shadow-lg shadow-blue-900/20 hover:bg-blue-900 hover:-translate-y-1 transition-all duration-300"
              >
                Book Appointment
                <ArrowRight
                  size={19}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>

              <a
                href="#departments"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border-2 border-slate-200 text-slate-800 font-bold hover:border-jalaramBlue hover:text-jalaramBlue hover:bg-blue-50 transition-all duration-300"
              >
                Explore Our Services
              </a>

            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 pt-7">

              {features.map((feature, index) => {
                const Icon = feature.icon

                return (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                      <Icon
                        size={21}
                        className="text-jalaramBlue"
                      />
                    </div>

                    <span className="text-sm font-semibold text-slate-700">
                      {feature.title}
                    </span>
                  </div>
                )
              })}

            </div>
          </div>

          {/* RIGHT: FIXED HERO IMAGE */}
          <div className="order-1 lg:order-2 relative">

            {/* Decorative Background */}
            <div className="absolute -top-5 -right-5 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-70"></div>
            <div className="absolute -bottom-5 -left-5 w-40 h-40 bg-red-100 rounded-full blur-3xl opacity-60"></div>

            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/15 border border-slate-100">

              <img
                src="/assets/surgery.jpg"
                alt="Medical professionals providing specialized surgical care at Jalaram Hospital"
                className="w-full h-[320px] sm:h-[420px] lg:h-[560px] object-cover object-center"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = '/assets/emergency-hero.jpg'
                }}
              />

              {/* Subtle Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none"></div>

              {/* Image Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">

                <div className="flex items-center gap-3 text-white">

                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                    <Hospital size={25} />
                  </div>

                  <div>
                    <p className="font-bold text-lg sm:text-xl">
                      Dedicated to Your Health
                    </p>

                    <p className="text-sm text-white/85">
                      Professional care, every step of the way.
                    </p>
                  </div>

                </div>
              </div>

            </div>

            {/* Floating Emergency Card */}
            <a
              href="tel:+254726100462"
              className="absolute -bottom-6 left-4 sm:left-8 right-4 sm:right-auto sm:max-w-xs flex items-center gap-4 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 hover:-translate-y-1 transition-transform duration-300"
            >

              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                <Phone
                  size={23}
                  className="text-jalaramRed"
                />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Emergency Helpline
                </p>

                <p className="text-lg font-extrabold text-slate-900">
                  0726 100 462
                </p>
              </div>

              <ArrowRight
                size={19}
                className="ml-auto text-jalaramRed flex-shrink-0"
              />

            </a>

          </div>

        </div>
      </div>

      {/* Bottom Brand Accent */}
      <div className="flex h-1.5 w-full">
        <div className="w-2/3 bg-jalaramBlue"></div>
        <div className="w-1/3 bg-jalaramRed"></div>
      </div>

    </section>
  )
}
