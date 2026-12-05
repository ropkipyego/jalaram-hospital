import React from 'react'
import { navigateTo } from './Router'

export const departments = [
  {
    title: 'Physician Clinic',
    desc: 'Managing chronic diseases including diabetes, hypertension, infectious diseases, respiratory & gastrointestinal disorders. Routine check-ups and screenings.',
    icon: '🩺',
    link: '/physician-clinic',
    doctor: 'Dr. Mostafa',
    mainKeyword: 'Best Physician Clinic in Nakuru'
  },
  {
    title: 'Pediatrics Clinic',
    desc: 'Newborn & infant care, vaccinations, nutrition guidance, growth & development monitoring for children.',
    icon: '👶',
    link: '/pediatrics-clinic',
    doctor: 'Dr. Stella',
    mainKeyword: 'Best Pediatrics Clinic in Nakuru'
  },
  {
    title: 'Surgery / General Surgery',
    desc: 'Minor and major surgical procedures with modern sterile theatres and expert surgical specialists.',
    icon: '🏥',
    link: '/surgery-clinic',
    doctor: 'Dr. Patrick Kipchumba',
    mainKeyword: 'Best Surgery Services in Nakuru'
  },
  {
    title: 'Orthopedics Clinic',
    desc: 'Specialized care for bone, joint, and musculoskeletal conditions with modern treatment approaches.',
    icon: '🦴',
    link: '/orthopedics-clinic',
    doctor: 'Dr. Sarah Kimani',
    mainKeyword: 'Best Orthopedics Clinic in Nakuru'
  },
  {
    title: 'ENT (Ear, Nose & Throat)',
    desc: 'Comprehensive ENT services for ear, nose, throat, and related head and neck conditions.',
    icon: '👂',
    link: '/ent-clinic',
    doctor: 'Dr. David Omondi',
    mainKeyword: 'Best ENT Clinic in Nakuru'
  },
  {
    title: 'Gynecology & Obstetrics',
    desc: "Women's health services including prenatal care, delivery services, and gynecological treatments.",
    icon: '👩‍⚕️',
    link: '/gynecology-clinic',
    doctor: "Dr. Ng'ang'a",
    mainKeyword: 'Best Gynecology & Obstetrics in Nakuru'
  },
  {
    title: 'Oncology Clinic',
    desc: 'Comprehensive cancer screening, specialized chemotherapy infusions, and supportive cancer care.',
    icon: '🎗️',
    link: '/oncology-clinic',
    doctor: 'Dr. Wanda',
    mainKeyword: 'Best Oncology Clinic in Nakuru'
  },
  {
    title: 'Dental Clinic',
    desc: 'Modern dental check-ups, teeth cleaning, fillings, root canals, extractions, and cosmetic dentistry.',
    icon: '🦷',
    link: '/dental-clinic',
    doctor: 'Dr. Faith Wambui',
    mainKeyword: 'Best Dental Clinic in Nakuru'
  },
  {
    title: 'Radiology & Imaging',
    desc: 'High-speed CT scanning, 3D/4D obstetric ultrasound, digital X-rays, and same-day reporting.',
    icon: '🔬',
    link: '/radiology-clinic',
    doctor: 'Dr. Joseph Mwangi',
    mainKeyword: 'Best Radiology & Imaging in Nakuru'
  },
  {
    title: 'Pathology / Laboratory',
    desc: 'Fully automated biochemistry, haematology, microbiology, immunology, and histology services.',
    icon: '🧪',
    link: '/laboratory-clinic',
    doctor: 'Clinical Pathologist',
    mainKeyword: 'Best Pathology & Laboratory in Nakuru'
  },
  {
    title: 'Emergency & Critical Care',
    desc: 'Round-the-clock emergency casualty, resuscitation, triage, and high-dependency critical care.',
    icon: '🚨',
    link: '/emergency-clinic',
    doctor: 'Emergency Medical Officers',
    mainKeyword: '24-Hour Emergency Care in Nakuru'
  },
  {
    title: 'Pharmacy Services',
    desc: 'Fully stocked inpatient and outpatient pharmacy providing genuine certified pharmaceuticals.',
    icon: '💊',
    link: '/pharmacy-clinic',
    doctor: 'Consultant Pharmacist',
    mainKeyword: 'Best Pharmacy Services in Nakuru'
  }
]

const hospitalHighlights = [
  { title: '24/7 Casualty & Emergency', desc: 'Always open with on-site clinicians, lab, pharmacy, and ambulance response.' },
  { title: 'SHA & Major Insurances', desc: 'Direct seamless billing for SHA, NHIF, Jubilee, Britam, CIC, AAR, and more.' },
  { title: 'Modern Diagnostics', desc: 'Multi-slice CT scans, digital X-ray, 4D ultrasound, and computerized labs.' },
  { title: 'Patient-Centered Excellence', desc: 'Compassionate, dignified care at affordable and transparent rates in Nakuru.' }
]

export default function Departments(){
  return (
    <section id="departments" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="px-3.5 py-1 bg-jalaramBlue/10 text-jalaramBlue text-xs font-bold rounded-full uppercase tracking-wider inline-block mb-3">
            Specialized Medical Departments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-jalaramBlue">Our Clinical Services</h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Jalaram Hospital (Saint Christopher Specialized Cure Hospital) offers 12 comprehensive clinics staffed by experienced consultant physicians, surgeons, and healthcare specialists.
          </p>
        </div>

        {/* 12 Departments Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {departments.map((dept, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl p-3 bg-blue-50 rounded-xl group-hover:bg-jalaramBlue/10 transition-colors">
                    {dept.icon}
                  </span>
                  <span className="text-xs font-medium text-gray-500 bg-gray-50 px-2.5 py-1 rounded-md">
                    {dept.doctor}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-jalaramBlue transition-colors mb-2">
                  {dept.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {dept.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <button
                  onClick={() => navigateTo(dept.link)}
                  className="text-xs font-bold text-jalaramBlue hover:text-jalaramRed transition-colors flex items-center gap-1"
                >
                  Clinic Details <span>→</span>
                </button>
                <a
                  href="#book-appointment"
                  className="text-xs font-semibold px-3 py-1.5 bg-blue-50 text-jalaramBlue hover:bg-jalaramBlue hover:text-white rounded-lg transition-colors"
                >
                  Book Slot
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Highlights Banner */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-white p-8 rounded-3xl shadow-md border border-gray-100">
          {hospitalHighlights.map((feat, index) => (
            <div key={index} className="flex flex-col items-start">
              <span className="text-2xl mb-2">✓</span>
              <h4 className="font-bold text-gray-900 text-base mb-1">{feat.title}</h4>
              <p className="text-gray-500 text-xs leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
