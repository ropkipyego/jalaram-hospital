import React from 'react'
import { Hospital, PhoneCall, IdCard, CreditCard, ClipboardList, CalendarDays, CheckCircle2 } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
{/*import TopBar from '../components/TopBar'*/}

import Header from '../components/Header'
import Footer from '../components/Footer'
import { navigateTo } from '../components/Router'

const insurancePartners = [
  { id: 'sha', name: 'Social Health Authority (SHA)', logo: '/assets/insurance/sha.svg', status: 'Primary Accredited', tier: 'National' },
  { id: 'nhif', name: 'National Hospital Insurance Fund (NHIF)', logo: '/assets/insurance/nhif.svg', status: 'Active Transition', tier: 'National' },
  { id: 'jubilee', name: 'Jubilee Insurance Kenya', logo: '/assets/insurance/jubilee.svg', status: 'Direct Billing', tier: 'Private' },
  { id: 'britam', name: 'Britam General Insurance', logo: '/assets/insurance/britam.svg', status: 'Direct Billing', tier: 'Private' },
  { id: 'cic', name: 'CIC Insurance Group', logo: '/assets/insurance/cic.svg', status: 'Direct Billing', tier: 'Private' },
  { id: 'aar', name: 'AAR Insurance', logo: '/assets/insurance/aar.svg', status: 'Direct Billing', tier: 'Private' },
  { id: 'apa', name: 'APA Insurance', logo: '/assets/insurance/apa.svg', status: 'Direct Billing', tier: 'Private' },
  { id: 'madison', name: 'Madison Insurance', logo: '/assets/insurance/madison.svg', status: 'Direct Billing', tier: 'Private' },
  { id: 'firstassurance', name: 'First Assurance', logo: '/assets/insurance/firstassurance.svg', status: 'Direct Billing', tier: 'Private' },
  { id: 'oldmutual', name: 'Old Mutual Kenya', logo: '/assets/insurance/oldmutual.svg', status: 'Direct Billing', tier: 'Private' },
  { id: 'minet', name: 'Minet Kenya (Teachers / Corporate)', logo: '/assets/insurance/minet.svg', status: 'Direct Billing', tier: 'Corporate' },
  { id: 'ga', name: 'GA Insurance', logo: '/assets/insurance/ga.svg', status: 'Direct Billing', tier: 'Private' }
]

export default function InsurancePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <SkipNavigation />
      {/*<TopBar />*/}
      <Header />

      <main id="main-content" className="flex-grow">
        {/* Hero */}
        <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <span className="px-3.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded-full uppercase tracking-wider inline-block mb-3 border border-emerald-500/30">
              SHA & Private Insurance Coverage
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
              Major Insurance Providers coming soon
            </h1>
            <p className="text-base sm:text-lg text-emerald-100 max-w-2xl mx-auto">
              Jalaram Saint Christopher Hospital is currently in the process of credentialing and onboarding with major insurance providers 
              .While we finalize these patnerships, we are pleased to offer transparent self-pay rates and  can provide intemized receipts for you to submit to your insurance company.
            </p>
          </div>
        </section>

        {/* SHA Spotlight Card */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-emerald-500/30 grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold rounded-md uppercase tracking-wider inline-block mb-2">
                Kenya Social Health Authority (SHA)
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
                Seamless Care for All SHA Beneficiaries
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                Whether you need outpatient doctor visits, maternity delivery, pediatric vaccinations, diagnostic laboratory tests, or emergency hospitalization, your SHA cover is recognized at Jalaram Hospital. Our biometric verification desk is open 24/7.
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-gray-700">
                <span className="bg-gray-100 px-3 py-1.5 rounded-lg"><CheckCircle2 className="w-4 h-4 inline mr-1 text-emerald-600" />Primary Healthcare Fund</span>
                <span className="bg-gray-100 px-3 py-1.5 rounded-lg"><CheckCircle2 className="w-4 h-4 inline mr-1 text-emerald-600" />SHIF Inpatient Cover</span>
                <span className="bg-gray-100 px-3 py-1.5 rounded-lg"><CheckCircle2 className="w-4 h-4 inline mr-1 text-emerald-600" />Emergency Trauma Fund</span>
              </div>
            </div>
            <div className="bg-emerald-50 p-6 rounded-2xl text-center border border-emerald-100">
              <Hospital className="w-8 h-8 mb-2 text-jalaramBlue" />
              <h3 className="font-bold text-emerald-900 text-base mb-1">Insurance Desk Hotline</h3>
              <p className="text-xs text-gray-600 mb-4">Verify your benefit entitlement before or during your hospital visit.</p>
              <a
                href="tel:+254726100462"
                className="inline-block w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all"
              >
                <PhoneCall className="w-4 h-4 inline mr-2" />Call: 0726 100 462
              </a>
            </div>
          </div>
        </section>

        {/* Insurance Partners Logo Grid */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Recognized Insurance Schemes & Corporate Covers</h2>
            <p className="text-sm text-gray-600 mt-2">Direct cashless billing available at reception and discharge</p>
          </div>

          {/*}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {insurancePartners.map((insurer) => (
              <div
                key={insurer.id}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col items-center text-center justify-between"
              >
                <div className="w-full flex items-center justify-center p-2 mb-3">
                  <img
                    src={insurer.logo}
                    alt={insurer.name}
                    className="max-h-16 max-w-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-xs sm:text-sm mb-1">{insurer.name}</h4>
                  <span className="inline-block px-2.5 py-0.5 bg-green-50 text-emerald-700 text-[11px] font-semibold rounded-full">
                    {insurer.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Patient Checklist */}
          <div className="mt-16 bg-white rounded-3xl p-8 sm:p-10 shadow-md border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Patient Insurance Checklist</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm text-gray-700">
              <div className="p-4 bg-slate-50 rounded-xl">
                <IdCard className="w-7 h-7 mb-2 text-jalaramBlue" />
                <h4 className="font-bold text-gray-900 mb-1">1. Valid Identification</h4>
                <p className="text-xs text-gray-600">Original Kenyan National ID card or passport. For children and minors, carry birth certificates.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <CreditCard className="w-7 h-7 mb-2 text-jalaramBlue" />
                <h4 className="font-bold text-gray-900 mb-1">2. Membership / SHA Details</h4>
                <p className="text-xs text-gray-600">Physical insurance smartcard or digital membership number / SHA registration SMS confirmation.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <ClipboardList className="w-7 h-7 mb-2 text-jalaramBlue" />
                <h4 className="font-bold text-gray-900 mb-1">3. Pre-Authorization & Letters</h4>
                <p className="text-xs text-gray-600">For planned elective surgery or specialized scans, our team assists with insurance pre-approval.</p>
              </div>
            </div>
          </div>

          {/* Book slot banner */}
          <div className="mt-12 text-center">
            <button
              onClick={() => navigateTo('/#book-appointment')}
              className="px-8 py-4 bg-jalaramBlue hover:bg-jalaramBlue/90 text-white font-extrabold rounded-xl shadow-lg transition-all text-sm"
            >
              <CalendarDays className="w-4 h-4 inline mr-2" />Book Appointment Using Your Insurance
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
