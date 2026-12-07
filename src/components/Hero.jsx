import React from 'react'
import {
  ArrowRight,
  Clock,
  Hospital,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'

// Trust signals shown beneath the primary calls to action.
const features = [
  { icon: Clock, title: '24/7 Emergency' },
  { icon: Stethoscope, title: 'Specialized Care' },
  { icon: ShieldCheck, title: 'SHA & Major Insurance' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-white/80 backdrop-blur-[1px]"
      aria-labelledby="home-heading"
    >
      {/* The two-column grid spans the viewport; only the text column is padded. */}
      <div className="grid w-full grid-cols-1 items-stretch lg:grid-cols-2">
        {/* Text content appears after the image on mobile and beside it on desktop. */}
        <div className="order-2 flex items-center py-12 pl-6 pr-6 sm:py-16 sm:pl-10 lg:order-1 lg:py-20 lg:pl-[max(2.5rem,calc((100vw-1440px)/2))] lg:pr-12 xl:pr-16">
          <div className="w-full max-w-2xl">
            {/* Availability badge makes the hospital's 24-hour service immediately clear. */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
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
              Jalaram Saint Christopher Hospital
            </h2>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Your health is our priority. Experience comprehensive medical care,
              specialized treatment and modern diagnostics delivered by a dedicated
              team of healthcare professionals in Hyrax, Nakuru.
            </p>

            {/* Primary actions lead to appointment booking and the departments section. */}
            <div className="mb-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#book-appointment"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-jalaramBlue px-7 py-4 text-base font-bold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-900"
              >
                Book Appointment
                <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="#departments"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 px-7 py-4 font-bold text-slate-800 transition-all duration-300 hover:border-jalaramBlue hover:bg-blue-50 hover:text-jalaramBlue"
              >
                Explore Our Services
              </a>
            </div>

            {/* Reusable trust indicators keep service assurances aligned in a grid. */}
            <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-7 sm:grid-cols-3">
              {features.map(({ icon: Icon, title }) => (
                <div key={title} className="flex items-center gap-3">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50">
                    <Icon size={21} className="text-jalaramBlue" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{title}</span>
                </div>
              ))}
            </div>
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

          {/* Gradient preserves readable contrast for the image caption. */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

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
          </div>

          {/* Emergency number remains prominent and directly callable. */}
          <a
            href="tel:+254726100462"
            className="absolute bottom-5 left-4 right-4 flex items-center gap-4 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-xs"
            aria-label="Call Jalaram Hospital emergency helpline on 0726 100 462"
          >
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-red-50">
              <Phone size={23} className="text-jalaramRed" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Emergency Helpline</p>
              <p className="text-lg font-extrabold text-slate-900">0726 100 462</p>
            </div>
            <ArrowRight size={19} className="ml-auto flex-shrink-0 text-jalaramRed" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Blue and red brand stripe finishes the full-width hero section. */}
      <div className="flex h-1.5 w-full" aria-hidden="true">
        <div className="w-2/3 bg-jalaramBlue" />
        <div className="w-1/3 bg-jalaramRed" />
      </div>
    </section>
  )
}
