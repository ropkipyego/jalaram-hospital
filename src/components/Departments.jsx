import React from 'react'
import { navigateTo } from './Router'

const departments = [
  {
    title: 'Physician Clinic',
    desc: 'Managing chronic diseases including diabetes, hypertension, infectious diseases, respiratory & gastrointestinal disorders. Routine check-ups and screenings.',
    icon: '🩺',
    link: '/physician-clinic',
    mainKeyword: 'Best Physician Clinic in Nakuru'
  },
  {
    title: 'Pediatrics Clinic',
    desc: 'Newborn & infant care, vaccinations, nutrition guidance, growth & development monitoring for children.',
    icon: '👶',
    link: '/pediatrics-clinic',
    mainKeyword: 'Best Pediatrics Clinic in Nakuru'
  },
  {
    title: 'Surgery / General Surgery',
    desc: 'Minor and major surgical procedures with modern sterile theatres and expert surgical specialists.',
    icon: '🏥',
    link: '/surgery-clinic',
    mainKeyword: 'Best Surgery Services in Nakuru'
  },
  {
    title: 'Orthopedics Clinic',
    desc: 'Specialized care for bone, joint, and musculoskeletal conditions with modern treatment approaches.',
    icon: '🦴',
    link: '/orthopedics-clinic',
    mainKeyword: 'Best Orthopedics Clinic in Nakuru'
  },
  {
    title: 'ENT (Ear, Nose & Throat)',
    desc: 'Comprehensive ENT services for ear, nose, throat, and related head and neck conditions.',
    icon: '👂',
    link: '/ent-clinic',
    mainKeyword: 'Best ENT Clinic in Nakuru'
  },
  {
    title: 'Gynecology & Obstetrics',
    desc: 'Women\'s health services including prenatal care, delivery services, and gynecological treatments.',
    icon: '👩‍⚕️',
    link: '/gynecology-clinic',
    mainKeyword: 'Best Gynecology & Obstetrics in Nakuru'
  },
  {
    title: 'Endoscopy Clinic',
    desc: 'Advanced diagnostic endoscopy services for digestive system conditions and screening procedures.',
    icon: '🔬',
    link: '#contact',
    mainKeyword: 'Best Endoscopy Services in Nakuru'
  },
  {
    title: 'Pathology / Laboratory',
    desc: 'Comprehensive laboratory analysis and pathology services with modern diagnostic equipment.',
    icon: '🧪',
    link: '#contact',
    mainKeyword: 'Best Pathology & Laboratory in Nakuru'
  },
  {
    title: 'Physiotherapy & Chiropractic',
    desc: 'Rehabilitation services and chiropractic care for musculoskeletal conditions and recovery.',
    icon: '💪',
    link: '#contact',
    mainKeyword: 'Best Physiotherapy & Chiropractic in Nakuru'
  }
]

const features = [
  { title: '24-Hour Emergency', desc: 'Round-the-clock emergency services with experienced clinicians' },
  { title: 'Modern Equipment', desc: 'State-of-the-art medical technology and diagnostic equipment' },
  { title: 'Expert Specialists', desc: 'Qualified specialists across multiple medical disciplines' },
  { title: 'Patient-Centered Care', desc: 'Comprehensive care focused on patient needs and comfort' }
]

export default function Departments(){
  return (
    <section id="departments" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-jalaramBlue">Our Medical Services</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Comprehensive healthcare services with expert specialists, modern technology, and patient-centered approach.</p>
        </div>

        {/* Why Choose Us Features */}
        <div className="mb-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="text-center p-6 bg-white rounded-xl shadow-sm">
              <h3 className="font-semibold text-jalaramBlue mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Departments Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl shadow hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
              <div className="text-3xl mb-4">{dept.icon}</div>
              <h3 className="font-semibold text-lg text-jalaramBlue mb-3">{dept.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{dept.desc}</p>
              <button
                onClick={() => {
                  if (dept.link.startsWith('/')) {
                    navigateTo(dept.link)
                  } else {
                    // For anchor links, scroll to section
                    const element = document.querySelector(dept.link)
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }
                }}
                className="mt-4 inline-block text-jalaramBlue text-sm font-medium hover:text-jalaramRed transition-colors hover:underline cursor-pointer"
              >
                Learn more →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Export departments array for use in pages and scripts
export { departments }
