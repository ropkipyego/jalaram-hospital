import React from 'react'
import { ArrowRight, Clock, Hospital, Phone, ShieldCheck, Stethoscope } from 'lucide-react'

const features = [
  { icon: Clock, title: '24/7 Emergency' },
  { icon: Stethoscope, title: 'Specialized Care' },
  { icon: ShieldCheck, title: 'SHA & Major Insurance' },
]

export default function Hero() {
  return (
    <section id="home" className="relative isolate w-full overflow-hidden bg-white/75" aria-labelledby="home-heading">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-stretch lg:min-h-[680px] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="order-1 flex items-center px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16 2xl:px-20">
          <div className="mx-auto w-full max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50/90 px-4 py-2 shadow-sm">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
              </span>
              <span className="text-xs font-bold tracking-wide text-emerald-800 sm:text-sm">AVAILABLE 24 HOURS · 7 DAYS A WEEK</span>
            </div>
            <h1 id="home-heading" className="mb-6 text-[2.55rem] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[3.45rem] xl:text-[4rem]">
              Expert Healthcare.
              <span className="mt-2 block text-jalaramBlue">Compassionate Care.</span>
              <span className="mt-2 block text-jalaramRed">Better Outcomes.</span>
            </h1>
            <h2 className="mb-4 text-lg font-bold text-slate-700 sm:text-xl">Jalaram Saint Christopher Specialized Cure Hospital</h2>
            <p className="mb-8 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Your health is our priority. Experience comprehensive medical care, specialized treatment and modern diagnostics delivered by a dedicated team of healthcare professionals in Hyrax, Nakuru.
            </p>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#book-appointment" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-jalaramBlue px-7 py-4 text-base font-bold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-900 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jalaramBlue focus-visible:ring-offset-2">
                Book Appointment <ArrowRight size={19} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a href="#departments" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-7 py-4 text-base font-bold text-slate-800 transition-all duration-300 hover:-translate-y-1 hover:border-jalaramBlue hover:bg-blue-50 hover:text-jalaramBlue">
                Explore Our Services
              </a>
            </div>
            <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-7 sm:grid-cols-3 sm:gap-3">
              {features.map(({ icon: Icon, title }) => (
                <div key={title} className="flex items-center gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50">
                    <Icon size={21} className="text-jalaramBlue" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold leading-snug text-slate-700">{title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="relative order-2 min-h-[390px] overflow-hidden bg-slate-200 sm:min-h-[500px] lg:min-h-full">
          <img src="/assets/surgery.jpg" alt="Medical professionals providing specialized surgical care at Jalaram Hospital" className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/assets/emergency-hero.jpg' }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-transparent" />
          <div className="absolute bottom-24 left-5 right-5 flex items-center gap-3 text-white sm:bottom-28 sm:left-8 sm:right-8 lg:left-10">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/15 backdrop-blur-md"><Hospital size={25} aria-hidden="true" /></span>
            <span>
              <span className="block text-lg font-bold sm:text-xl">Dedicated to Your Health</span>
              <span className="mt-1 block text-sm text-white/85">Professional care, every step of the way.</span>
            </span>
          </div>
          <a href="tel:+254726100462" className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 sm:bottom-7 sm:left-8 sm:right-auto sm:w-[min(360px,calc(100%-4rem))]" aria-label="Call Jalaram Hospital emergency helpline on 0726 100 462">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-red-50"><Phone size={22} className="text-jalaramRed" aria-hidden="true" /></span>
            <span className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Emergency Helpline · 24/7</span>
              <span className="block text-lg font-extrabold text-slate-950">0726 100 462</span>
            </span>
            <ArrowRight size={18} className="ml-auto flex-shrink-0 text-jalaramRed" aria-hidden="true" />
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
