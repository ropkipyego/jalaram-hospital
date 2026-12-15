import React from 'react'
import {
  Activity, Baby, Bone, BriefcaseMedical, CircleCheck, ClipboardList,
  Cross, Ear, Microscope, Pill, ScanLine, ShieldPlus, Stethoscope, Syringe
} from 'lucide-react'
import { navigateTo } from './Router'

const departmentIcons = {
  physician: Stethoscope,
  pediatrics: Baby,
  surgery: BriefcaseMedical,
  orthopedics: Bone,
  ent: Ear,
  gynecology: Cross,
  oncology: Activity,
  dental: Cross,
  radiology: ScanLine,
  laboratory: Microscope,
  emergency: ShieldPlus,
  pharmacy: Pill
}


export const departments = [
  { title: 'Physician Clinic', desc: 'Managing chronic diseases including diabetes, hypertension, infectious diseases, respiratory & gastrointestinal disorders. Routine check-ups and screenings.', icon: 'physician', link: '/physician-clinic', doctor: 'Dr. Mostafa Ali', mainKeyword: 'Best Physician Clinic in Nakuru' },
  { title: 'Pediatrics Clinic', desc: 'Newborn & infant care, vaccinations, nutrition guidance, growth & development monitoring for children.', icon: 'pediatrics', link: '/pediatrics-clinic', doctor: 'Dr. Stella Kimotho', mainKeyword: 'Best Pediatrics Clinic in Nakuru' },
  { title: 'Surgery / General Surgery', desc: 'Minor and major surgical procedures with modern sterile theatres and expert surgical specialists.', icon: 'surgery', link: '/surgery-clinic', doctor: 'Dr. Winston Makanga', mainKeyword: 'Best Surgery Services in Nakuru' },
  { title: 'Orthopedics Clinic', desc: 'Specialized care for bone, joint, and musculoskeletal conditions with modern treatment approaches.', icon: 'orthopedics', link: '/orthopedics-clinic', doctor: 'Dr. Evans', mainKeyword: 'Best Orthopedics Clinic in Nakuru' },
  { title: 'ENT (Ear, Nose & Throat)', desc: 'Comprehensive ENT services for ear, nose, throat, and related head and neck conditions.', icon: 'ent', link: '/ent-clinic', doctor: 'Dr. Rose Gathoni', mainKeyword: 'Best ENT Clinic in Nakuru' },
  { title: 'Gynecology & Obstetrics', desc: "Women's health services including prenatal care, delivery services, and gynecological treatments.", icon: 'gynecology', link: '/gynecology-clinic', doctor: "Dr. Roselinda Ng'ang'a ", mainKeyword: 'Best Gynecology & Obstetrics in Nakuru' },
  { title: 'Oncology Clinic', desc: 'Comprehensive cancer screening, specialized chemotherapy infusions, and supportive cancer care.', icon: 'oncology', link: '/oncology-clinic', doctor: 'Dr. Wanda Dulcie', mainKeyword: 'Best Oncology Clinic in Nakuru' },
  { title: 'Dental Clinic', desc: 'Modern dental check-ups, teeth cleaning, fillings, root canals, extractions, and cosmetic dentistry.', icon: 'dental', link: '/dental-clinic', doctor: 'Dr. Shahid Akhter', mainKeyword: 'Best Dental Clinic in Nakuru' },
  { title: 'Radiology & Imaging', desc: 'High-speed CT scanning, 3D/4D obstetric ultrasound, digital X-rays, and same-day reporting.', icon: 'radiology', link: '/radiology-clinic', doctor: 'Clinical Radiologist', mainKeyword: 'Best Radiology & Imaging in Nakuru' },
  { title: 'Pathology / Laboratory', desc: 'Fully automated biochemistry, haematology, microbiology, immunology, and histology services.', icon: 'laboratory', link: '/laboratory-clinic', doctor: 'Clinical Pathologist', mainKeyword: 'Best Pathology & Laboratory in Nakuru' },
  { title: 'Emergency & Critical Care', desc: 'Round-the-clock emergency casualty, resuscitation, triage, and high-dependency critical care.', icon: 'emergency', link: '/emergency-clinic', doctor: 'Emergency Medical Officers', mainKeyword: '24-Hour Emergency Care in Nakuru' },
  { title: 'Pharmacy Services', desc: 'Fully stocked inpatient and outpatient pharmacy providing genuine certified pharmaceuticals.', icon: 'pharmacy', link: '/pharmacy-clinic', doctor: 'Consultant Pharmacist', mainKeyword: 'Best Pharmacy Services in Nakuru' }
]

const hospitalHighlights = [
  { title: '24/7 Casualty & Emergency', desc: 'Always open with on-site clinicians, lab, pharmacy, and ambulance response.' },
  { title: 'SHA & Major Insurances', desc: 'Direct seamless billing for SHA, NHIF, Jubilee, Britam, CIC, AAR, and more.' },
  { title: 'Modern Diagnostics', desc: 'Multi-slice CT scans, digital X-ray, 4D ultrasound, and computerized labs.' },
  { title: 'Patient-Centered Excellence', desc: 'Compassionate, dignified care at affordable and transparent rates in Nakuru.' }
]

export default function Departments() {
  return (
    <section id="departments" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="px-3.5 py-1 bg-jalaramBlue/10 text-jalaramBlue text-xs font-bold rounded-full uppercase tracking-wider inline-block mb-3">Specialized Medical Departments</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-jalaramBlue">Our Clinical Services</h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Jalaram Hospital (Saint Christopher Specialized Cure Hospital) offers 12 comprehensive clinics staffed by experienced consultant physicians, surgeons, and healthcare specialists.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {departments.map((dept) => {
            const Icon = departmentIcons[dept.icon] || Activity
            return (
              <div key={dept.link} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between group hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-14 h-14 flex items-center justify-center p-3 bg-blue-50 text-jalaramBlue rounded-xl group-hover:bg-jalaramBlue/10 group-hover:scale-105 transition-all">
                      <Icon className="w-7 h-7" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-gray-500 bg-gray-50 px-2.5 py-1 rounded-md">{dept.doctor}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-jalaramBlue transition-colors mb-2">{dept.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{dept.desc}</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <button onClick={() => navigateTo(dept.link)} className="text-xs font-bold text-jalaramBlue hover:text-jalaramRed transition-colors flex items-center gap-1">
                    Clinic Details <span aria-hidden="true">→</span>
                  </button>
                  <a href="/#book-appointment" className="text-xs font-semibold px-3 py-1.5 bg-blue-50 text-jalaramBlue hover:bg-jalaramBlue hover:text-white rounded-lg transition-colors">Book Slot</a>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-white p-8 rounded-3xl shadow-md border border-gray-100">
          {hospitalHighlights.map((feat) => (
            <div key={feat.title} className="flex flex-col items-start">
              <CircleCheck className="w-6 h-6 text-emerald-600 mb-2" strokeWidth={1.8} aria-hidden="true" />
              <h4 className="font-bold text-gray-900 text-base mb-1">{feat.title}</h4>
              <p className="text-gray-500 text-xs leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
