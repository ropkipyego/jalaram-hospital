import React, { useEffect } from 'react'
import { Stethoscope, PhoneCall, CheckCircle2, ClipboardList, Microscope, Pill } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function PhysicianClinic() {
  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('physician'))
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
              src="/assets/physician-clinic-hero.jpg"
              alt="Physician Clinic - Internal Medicine"
              className="w-full h-full object-cover"
              onError={(e)=>{e.currentTarget.src='/assets/physician.jpeg'}}

            />
            <div className="absolute inset-0 bg-gradient-to-r from-jalaramBlue/80 via-jalaramBlue/60 to-jalaramRed/40"></div>
          </div>
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-6xl mx-auto px-6 text-white">
              <div className="max-w-3xl">
                <div className="w-16 h-16 mb-6 rounded-2xl bg-white/15 flex items-center justify-center"><Stethoscope className="w-9 h-9" /></div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Physician Clinic</h1>
                <p className="text-xl mb-8 opacity-90">
                  Comprehensive internal medicine care for chronic diseases, routine check-ups, and preventive healthcare services.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#book-appointment"
                    className="inline-block px-8 py-3 bg-white text-jalaramBlue rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Book Consultation
                  </a>
                  <a
                    href="tel:+254726100462"
                    className="inline-block px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 inline mr-2" />Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-jalaramBlue mb-6">Expert Internal Medicine Care</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Our Physician Clinic provides comprehensive internal medicine services with experienced doctors who specialize in managing chronic diseases and providing preventive care. We focus on building long-term relationships with our patients to ensure optimal health outcomes.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Chronic Disease Management</h3>
                      <p className="text-gray-600 text-sm">Specialized care for diabetes, hypertension, and other long-term conditions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Preventive Healthcare</h3>
                      <p className="text-gray-600 text-sm">Regular screenings and health assessments to prevent illness</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Expert Consultation</h3>
                      <p className="text-gray-600 text-sm">Experienced physicians providing personalized treatment plans</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-jalaramBlue mb-6">Conditions We Treat</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Diabetes Management</h4>
                    <p className="text-sm text-gray-600">Type 1 & Type 2 diabetes care, blood sugar monitoring, lifestyle counseling</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Hypertension Control</h4>
                    <p className="text-sm text-gray-600">Blood pressure management, medication optimization, lifestyle modifications</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Infectious Diseases</h4>
                    <p className="text-sm text-gray-600">Treatment of bacterial, viral, and other infectious conditions</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Respiratory Disorders</h4>
                    <p className="text-sm text-gray-600">Asthma, COPD, respiratory infections, and breathing difficulties</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Gastrointestinal Issues</h4>
                    <p className="text-sm text-gray-600">Digestive problems, stomach disorders, and GI health management</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Specialists 

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-jalaramBlue text-center mb-12">Meet Our Physician Specialists</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-gray-50 rounded-2xl p-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-jalaramBlue/10">
                  <img
                    src="/assets/doctor-physician-1.jpg"
                    alt="Dr. Sarah Wanjiku - Internal Medicine Specialist"
                    className="w-full h-full object-cover"
                    onError={(e)=>{e.currentTarget.src='/assets/mostafa.png'}}
                  />
                </div>
                <h3 className="text-xl font-semibold text-jalaramBlue mb-2">Dr. Mostafa Ali</h3>
                <p className="text-jalaramRed font-medium mb-2">Internal Medicine Specialist</p>
                <p className="text-sm text-gray-600 mb-3">15+ years experience in diabetes and hypertension management</p>
                <div className="text-xs text-gray-500">
                  <p>• MBChB, University of Egypt </p>
                  <p>• Bachelor of Surgery (MBBCH) </p>

                  <p>• MBBCH,Esicm,MRCP IIr</p>
                </div>
              </div>

              <div className="text-center bg-gray-50 rounded-2xl p-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-jalaramBlue/10">
                  <img
                    src="/assets/doctor-physician-2.jpg"
                    alt="Dr. John Kamau - General Physician"
                    className="w-full h-full object-cover"
                    onError={(e)=>{e.currentTarget.src='/assets/doctor-placeholder.jpg'}}
                  />
                </div>
                <h3 className="text-xl font-semibold text-jalaramBlue mb-2"> Dr. Sagwa</h3>
                <p className="text-jalaramRed font-medium mb-2">General Physician</p>
                <p className="text-sm text-gray-600 mb-3">12+ years in family medicine and preventive care</p>
                <div className="text-xs text-gray-500">
                  <p>• MBChB, Moi University</p>
                  <p>• Family Medicine Residency</p>
                  <p>• Preventive Medicine Certified</p>
                </div>
              </div>

              <div className="text-center bg-gray-50 rounded-2xl p-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-jalaramBlue/10">
                  <img
                    src="/assets/doctor-physician-3.jpg"
                    alt="Dr. Mary Njeri - Infectious Disease Specialist"
                    className="w-full h-full object-cover"
                    onError={(e)=>{e.currentTarget.src='/assets/doctor-placeholder.jpg'}}
                  />
                </div>
                <h3 className="text-xl font-semibold text-jalaramBlue mb-2">Dr. Wanjiku</h3>
                <p className="text-jalaramRed font-medium mb-2">Infectious Disease Specialist</p>
                <p className="text-sm text-gray-600 mb-3">10+ years in infectious disease management</p>
                <div className="text-xs text-gray-500">
                  <p>• MBChB, University of Nairobi</p>
                  <p>• MSc Infectious Diseases</p>
                  <p>• WHO Certified</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        */}

        {/* What to Expect */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-jalaramBlue text-center mb-12">What to Expect During Your Visit</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ClipboardList className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Initial Assessment</h3>
                <p className="text-gray-600 text-sm">Comprehensive medical history review and physical examination</p>
              </div>
              <div className="text-center">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Microscope className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Diagnostic Testing</h3>
                <p className="text-gray-600 text-sm">Laboratory tests and screenings as needed for accurate diagnosis</p>
              </div>
              <div className="text-center">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Pill className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Treatment Plan</h3>
                <p className="text-gray-600 text-sm">Personalized treatment and follow-up care recommendations</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-jalaramBlue to-jalaramRed">
          <div className="max-w-4xl mx-auto px-6 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Schedule Your Appointment?</h2>
            <p className="text-xl mb-8 opacity-90">
              Our experienced physicians are here to provide you with comprehensive healthcare services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#book-appointment" 
                className="inline-block px-8 py-4 bg-white text-jalaramBlue rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Book Appointment Online
              </a>
              <a 
                href="tel:+254726100462" 
                className="inline-block px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-colors animate-pulse"
              >
                <PhoneCall className="w-4 h-4 inline mr-2" />Call Now: +254 726100462

              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
