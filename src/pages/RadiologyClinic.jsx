import React, { useEffect } from 'react'
import { Microscope, Bone, HeartPulse, Brain, ScanLine, Toothbrush, Monitor, Zap, Stethoscope, PhoneCall, CalendarDays } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function RadiologyClinic() {
  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('radiology'))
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
              src="/assets/radiology-hero.jpg"
              alt="Radiology & Imaging - Advanced Diagnostic Services"
              className="w-full h-full object-cover"
              onError={(e)=>{e.currentTarget.src='/assets/xray.jpeg'}}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-jalaramBlue/80 via-jalaramBlue/60 to-jalaramRed/40"></div>
          </div>
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-6xl mx-auto px-6 text-white">
              <div className="max-w-3xl">
                <Microscope className="w-10 h-10 mb-6 text-white" />
                <h1 className="text-5xl font-bold mb-4">Radiology & Imaging</h1>
                <p className="text-xl leading-relaxed">
                  Advanced diagnostic imaging services with state-of-the-art equipment and expert radiologists for accurate diagnosis and treatment planning.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Imaging Services</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Comprehensive diagnostic imaging with the latest technology to provide clear, detailed images for accurate medical diagnosis.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <Bone className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">X-Ray Imaging</h3>
                <p className="text-gray-600">
                  Digital X-rays for bone fractures, chest imaging, and general diagnostic purposes with minimal radiation exposure.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <HeartPulse className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Ultrasound</h3>
                <p className="text-gray-600">
                  Non-invasive ultrasound imaging for pregnancy monitoring, abdominal scans, and cardiac evaluations.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Brain className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">CT Scan</h3>
                <p className="text-gray-600">
                  High-resolution computed tomography for detailed cross-sectional images of internal organs and structures.
                </p>
              </div>

            
            

              <div className="bg-white rounded-lg shadow-md p-6">
                <ScanLine className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Mammography</h3>
                <p className="text-gray-600">
                  Specialized breast imaging for early detection of breast cancer and routine screening.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Toothbrush className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Dental X-Rays</h3>
                <p className="text-gray-600">
                  Specialized dental imaging including panoramic and bitewing X-rays for oral health assessment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Imaging Types */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Specialized Imaging Studies</h2>
              <p className="text-lg text-gray-600">
                Comprehensive range of diagnostic imaging studies for various medical conditions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Chest X-Ray',
                'Abdominal CT',
  
                'Cardiac Echo',
                'Pelvic Ultrasound',
                'Bone Density Scan',
                'Contrast Studies',
                'Fluoroscopy',
                'Joint X-Rays',
                'Spine Imaging',
                'Kidney Ultrasound',
                'Liver Scan'
              ].map((study, index) => (
                <div key={index} className="bg-jalaramBlue/5 rounded-lg p-4 text-center">
                  <div className="text-jalaramBlue font-semibold">{study}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology & Equipment */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Advanced Imaging Technology</h2>
              <p className="text-lg text-gray-600">
                State-of-the-art equipment operated by certified radiologic technologists and interpreted by expert radiologists.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Monitor className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Digital Imaging</h3>
                <p className="text-gray-600">
                  Fully digital systems for immediate image availability and enhanced image quality.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Zap className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Results</h3>
                <p className="text-gray-600">
                  Quick turnaround times with preliminary results available within hours of examination.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Stethoscope className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert Radiologists</h3>
                <p className="text-gray-600">
                  Board-certified radiologists providing accurate interpretations and detailed reports.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Preparation Guidelines */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Exam Preparation</h2>
              <p className="text-lg text-gray-600">
                Important preparation instructions for different types of imaging studies.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-jalaramBlue">Before Your Scan</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Follow fasting instructions if required</li>
                  <li>• Inform us of any allergies or medications</li>
                  <li>• Remove jewelry and metal objects</li>
                  <li>• Wear comfortable, loose-fitting clothing</li>
                  <li>• Arrive 15 minutes before your appointment</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-green-700">What to Expect</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Professional, caring staff</li>
                  <li>• Comfortable examination rooms</li>
                  <li>• Clear instructions throughout the process</li>
                  <li>• Results shared with your doctor promptly</li>
                  <li>• Follow-up care coordination</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-jalaramBlue text-white">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Schedule Your Imaging Study</h2>
            <p className="text-xl mb-8 opacity-90">
              Fast, accurate diagnostic imaging with expert interpretation. Book your appointment today.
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
