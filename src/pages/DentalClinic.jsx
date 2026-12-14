import React, { useEffect } from 'react'
import { Toothbrush, Sparkles, Wrench, Bone, Baby, Camera, Monitor, Zap, PhoneCall, CalendarDays } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function DentalClinic() {
  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('dental'))
    if (dept) {
      document.title = `${dept.mainKeyword} | Jalaram Hospital`
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = `${dept.desc} - ${dept.mainKeyword}`
    }
  }, [])
  return (
    <div className="min-h-screen flex flex-col">
      <SkipNavigation />
      <TopBar />
      <Header />
      
      <main id="main-content" className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-96 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/assets/dental-hero.jpg"
              alt="Dental Clinic - Oral Health Care"
              className="w-full h-full object-cover"
              onError={(e)=>{e.currentTarget.src='/assets/dental.png'}}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-jalaramBlue/80 via-jalaramBlue/60 to-jalaramRed/40"></div>
          </div>
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-6xl mx-auto px-6 text-white">
              <div className="max-w-3xl">
                <Toothbrush className="w-10 h-10 mb-6 text-white" />
                <h1 className="text-5xl font-bold mb-4">Dental Clinic</h1>
                <p className="text-xl leading-relaxed">
                  Comprehensive dental care for the whole family, from routine cleanings to advanced restorative procedures, ensuring your smile stays healthy and bright.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Dental Services</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Complete oral health care with modern equipment and experienced dental professionals committed to your comfort and care.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <Sparkles className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Preventive Care</h3>
                <p className="text-gray-600">
                  Regular cleanings, fluoride treatments, and oral health screenings to prevent dental problems.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Wrench className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Restorative Dentistry</h3>
                <p className="text-gray-600">
                  Fillings, crowns, bridges, and implants to restore damaged or missing teeth to full function.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Sparkles className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Cosmetic Dentistry</h3>
                <p className="text-gray-600">
                  Teeth whitening, veneers, and smile makeovers to enhance the appearance of your smile.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Bone className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Oral Surgery</h3>
                <p className="text-gray-600">
                  Toothbrush extractions, wisdom teeth removal, and minor oral surgical procedures.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Toothbrush className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Orthodontics</h3>
                <p className="text-gray-600">
                  Braces and clear aligners to straighten teeth and correct bite problems.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Baby className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Pediatric Dentistry</h3>
                <p className="text-gray-600">
                  Specialized dental care for children in a friendly, comfortable environment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Procedures */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Common Procedures</h2>
              <p className="text-lg text-gray-600">
                We offer a full range of dental treatments using the latest technology and techniques.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Dental Cleanings',
                'Toothbrush Fillings',
                'Root Canal Therapy',
                'Dental Crowns',
                'Toothbrush Extractions',
                'Dental Implants',
                'Teeth Whitening',
                'Dental Bridges',
                'Dentures',
                'Gum Treatment',
                'Emergency Dental Care',
                'Oral Cancer Screening'
              ].map((procedure, index) => (
                <div key={index} className="bg-jalaramBlue/5 rounded-lg p-4 text-center">
                  <div className="text-jalaramBlue font-semibold">{procedure}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology & Equipment */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Modern Dental Technology</h2>
              <p className="text-lg text-gray-600">
                State-of-the-art equipment for accurate diagnosis and comfortable treatment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Camera className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Digital X-Rays</h3>
                <p className="text-gray-600">
                  Low-radiation digital imaging for precise diagnosis and treatment planning.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Monitor className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Intraoral Cameras</h3>
                <p className="text-gray-600">
                  High-definition cameras to show you exactly what we see during examinations.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Zap className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Laser Dentistry</h3>
                <p className="text-gray-600">
                  Advanced laser technology for precise, comfortable, and minimally invasive treatments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-jalaramBlue text-white">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Schedule Your Dental Appointment</h2>
            <p className="text-xl mb-8 opacity-90">
              Don't wait for dental problems to worsen. Book your appointment today for a healthy smile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+254726100462"
                className="bg-white text-jalaramBlue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <PhoneCall className="w-4 h-4 inline mr-2" />Call: 0726100462
              </a>
              <button
                onClick={() => {
                  const appointmentSection = document.querySelector('#appointment-form');
                  if (appointmentSection) {
                    appointmentSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-jalaramRed text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                <CalendarDays className="w-4 h-4 inline mr-2" />Book Appointment
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
