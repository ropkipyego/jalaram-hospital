import React, { useEffect } from 'react'
import { FlaskConical, Droplet, Bug, Dna, Microscope, TestTube, Zap, CheckCircle2, Award, PhoneCall, CalendarDays } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function LaboratoryClinic() {
  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('pathology') || d.title.toLowerCase().includes('laboratory'))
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
              src="/assets/laboratory-hero.jpg"
              alt="Laboratory & Diagnostics - Medical Testing Services"
              className="w-full h-full object-cover"
              onError={(e)=>{e.currentTarget.src='/assets/xrayreport.jpg'}}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-jalaramBlue/80 via-jalaramBlue/60 to-jalaramRed/40"></div>
          </div>
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-6xl mx-auto px-6 text-white">
              <div className="max-w-3xl">
                <FlaskConical className="w-10 h-10 mb-6 text-white" />
                <h1 className="text-5xl font-bold mb-4">Laboratory & Diagnostics</h1>
                <p className="text-xl leading-relaxed">
                  Comprehensive laboratory testing services with advanced equipment and certified technologists for accurate, timely diagnostic results.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Laboratory Services</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Complete diagnostic testing services with state-of-the-art laboratory equipment and experienced medical technologists.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <Droplet className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Blood Tests</h3>
                <p className="text-gray-600">
                  Complete blood count, blood chemistry panels, lipid profiles, and specialized blood analyses.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Bug className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Microbiology</h3>
                <p className="text-gray-600">
                  Bacterial cultures, sensitivity testing, and identification of infectious organisms.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Dna className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Molecular Diagnostics</h3>
                <p className="text-gray-600">
                  DNA/RNA testing, genetic analysis, and advanced molecular diagnostic procedures.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Microscope className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Pathology</h3>
                <p className="text-gray-600">
                  Tissue analysis, biopsy examination, and histopathological diagnostic services.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Droplet className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Urine Analysis</h3>
                <p className="text-gray-600">
                  Complete urinalysis, kidney function tests, and urinary tract infection screening.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Zap className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Emergency Labs</h3>
                <p className="text-gray-600">
                  Stat laboratory services for urgent diagnostic needs with rapid turnaround times.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Common Tests */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Common Laboratory Tests</h2>
              <p className="text-lg text-gray-600">
                Comprehensive range of diagnostic tests for various medical conditions and health screenings.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Complete Blood Count',
                'Blood Sugar Tests',
                'Cholesterol Panel',
                'Liver Function Tests',
                'Kidney Function Tests',
                'Thyroid Function',
                'Cardiac Markers',
                'Pregnancy Tests',
                'HIV Testing',
                'Hepatitis Panel',
                'Tumor Markers',
                'Hormone Tests',
                'Vitamin Levels',
                'Electrolyte Panel',
                'Coagulation Studies',
                'Drug Screening'
              ].map((test, index) => (
                <div key={index} className="bg-jalaramBlue/5 rounded-lg p-4 text-center">
                  <div className="text-jalaramBlue font-semibold">{test}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quality & Accuracy */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Quality & Accuracy</h2>
              <p className="text-lg text-gray-600">
                Committed to providing accurate, reliable laboratory results with the highest quality standards.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Quality Control</h3>
                <p className="text-gray-600">
                  Rigorous quality control measures and regular calibration of all laboratory equipment.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Award className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Certified Lab</h3>
                <p className="text-gray-600">
                  Accredited laboratory with certified medical technologists and pathologists.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">⏰</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Results</h3>
                <p className="text-gray-600">
                  Quick turnaround times with most routine tests available within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Collection */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Sample Collection Guidelines</h2>
              <p className="text-lg text-gray-600">
                Important instructions for proper sample collection and test preparation.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-jalaramBlue">Before Your Test</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Follow fasting instructions (8-12 hours for some tests)</li>
                  <li>• Inform us of all medications you're taking</li>
                  <li>• Stay hydrated unless instructed otherwise</li>
                  <li>• Avoid alcohol 24 hours before certain tests</li>
                  <li>• Bring a valid ID and insurance information</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-green-700">Collection Process</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Experienced phlebotomists for blood draws</li>
                  <li>• Sterile collection techniques</li>
                  <li>• Comfortable collection environment</li>
                  <li>• Proper sample labeling and handling</li>
                  <li>• Clear instructions for home collections</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-jalaramBlue text-white">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Schedule Your Laboratory Tests</h2>
            <p className="text-xl mb-8 opacity-90">
              Accurate diagnostic testing with fast results. Book your appointment or walk-in for most tests.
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
