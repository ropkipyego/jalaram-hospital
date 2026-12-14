import React, { useState } from 'react'
import { GraduationCap, CalendarDays, CalendarCheck, Siren, PhoneCall } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
{/*import TopBar from '../components/TopBar'*/}

import Header from '../components/Header'
import Footer from '../components/Footer'
import { navigateTo } from '../components/Router'
import { DOCTORS_LIST } from '../services/appointmentService'

export default function DoctorsPage() {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')

  const specialties = ['All', 'Oncology & Cancer Care', 'Pediatrics & Child Health', 'Obstetrics & Gynecology', 'Orthopedic & Trauma Surgery', 'Radiology & Imaging', 'Internal Medicine / Consultant Physician', 'ENT (Ear, Nose & Throat Surgery)', 'Dental Surgeon & Oral Health', 'General & Laparoscopic Surgery']

  const filteredDoctors = selectedSpecialty === 'All'
    ? DOCTORS_LIST
    : DOCTORS_LIST.filter(d => d.specialty === selectedSpecialty || d.department.includes(selectedSpecialty))

  const handleBookWithDoctor = (doc) => {
    // Navigate to homepage book appointment section with prefill
    navigateTo(`/#book-appointment`)
    setTimeout(() => {
      const element = document.getElementById('book-appointment')
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <SkipNavigation />
     {/* <TopBar />*/}
      <Header />

      <main id="main-content" className="flex-grow">
        {/* Hero */}
        <section className="bg-gradient-to-r from-jalaramBlue via-blue-900 to-slate-900 text-white py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <span className="px-3.5 py-1 bg-white/20 text-yellow-300 text-xs font-bold rounded-full uppercase tracking-wider inline-block mb-3">
              Medical Leadership & Specialist Care
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
              Meet Our Specialist Doctors
            </h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto">
              Highly credentialed medical consultants, surgeons, and healthcare specialists dedicated to compassionate, personalized care at Jalaram Hospital, Nakuru.
            </p>
          </div>
        </section>

        {/* Directory Section */}
        <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6">
          {/* Specialty Filter */}
          <div className="mb-10 overflow-x-auto pb-2">
            <div className="flex gap-2 min-w-max">
              {['All', 'Pediatrics', 'Oncology', 'Gynecology', 'Surgery', 'Orthopedics', 'Radiology', 'Physician', 'ENT', 'Dental'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedSpecialty(cat === 'All' ? 'All' : cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    (selectedSpecialty === 'All' && cat === 'All') || (selectedSpecialty.includes(cat) && cat !== 'All')
                      ? 'bg-jalaramBlue text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat === 'All' ? 'All Specialists' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Doctors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doc) => (
              <div 
                key={doc.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-64 overflow-hidden bg-slate-100">
                    <img 
                      src={doc.image} 
                      alt={`${doc.name} - ${doc.specialty}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e)=>{e.currentTarget.src='/assets/doctor.jpg'}}
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-jalaramBlue text-xs font-bold rounded-full shadow">
                        {doc.department}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-jalaramBlue transition-colors">
                      {doc.name}
                    </h3>
                    <p className="text-sm font-semibold text-jalaramRed mb-3">
                      {doc.specialty}
                    </p>
                    <p className="text-xs text-gray-500 mb-4 bg-gray-50 p-2.5 rounded-lg border border-gray-100 font-mono">
                      <GraduationCap className="w-4 h-4 inline mr-1" aria-hidden="true" />{doc.qualifications}
                    </p>
                    <div className="text-xs text-gray-600 mb-2">
                      <strong className="text-gray-900 block mb-0.5"><CalendarDays className="w-4 h-4 inline mr-1" aria-hidden="true" />Clinic Days & Hours:</strong>
                      {doc.clinicDays}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => handleBookWithDoctor(doc)}
                    className="w-full py-3 bg-jalaramBlue hover:bg-jalaramBlue/90 text-white font-semibold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <span><CalendarCheck className="w-4 h-4 inline mr-1" aria-hidden="true" />Book with {doc.name.split(' ')[1] || doc.name}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Need emergency care banner */}
          <div className="mt-16 bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Siren className="w-9 h-9 text-jalaramRed" aria-hidden="true" />
              <div>
                <h4 className="text-xl font-bold text-jalaramRed">Looking for Immediate Medical Attention?</h4>
                <p className="text-sm text-gray-600 mt-1">Our emergency department is staffed 24/7 with emergency physicians and trauma specialists.</p>
              </div>
            </div>
            <a
              href="tel:+254726100462"
              className="px-6 py-3.5 bg-jalaramRed hover:bg-red-700 text-white font-bold rounded-xl text-sm shadow-md whitespace-nowrap transition-all"
            >
              <PhoneCall className="w-4 h-4 inline mr-2" aria-hidden="true" />Call Casualty: 0726 100 462
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
