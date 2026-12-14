import React, { useEffect, useState } from 'react'
import { Ribbon, Microscope, Pill, Zap, Dna, Target, Handshake, Stethoscope, PhoneCall, CalendarDays } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function OncologyClinic() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('oncology'))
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
              src="#"

              alt="Oncology Clinic - Cancer Care"
              className="w-full h-full object-cover"
              onError={(e)=>{e.currentTarget.src='#'}}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-jalaramBlue/80 via-jalaramBlue/60 to-white/40"></div>
          </div>
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-6xl mx-auto px-6 text-white">
              <div className="max-w-3xl">
                <Ribbon className="w-10 h-10 mb-6 text-white" />
                <h1 className="text-5xl font-bold mb-4">Oncology Clinic</h1>
                <p className="text-xl leading-relaxed">
                  Comprehensive cancer care with advanced treatment options, compassionate support, and personalized treatment plans for every patient's journey.
                </p>
                
              </div>
              <div>
              <h3 className="text-2xl items-center font-semibold">By Dr. Dulcie Wanda</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Oncology Services</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                State-of-the-art cancer treatment with a multidisciplinary approach to provide the best possible outcomes for our patients.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <Microscope className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Cancer Diagnosis</h3>
                <p className="text-gray-600">
                  Advanced diagnostic imaging, biopsies, and laboratory tests for accurate cancer detection and staging.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Pill className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Chemotherapy</h3>
                <p className="text-gray-600">
                  Modern chemotherapy treatments administered by experienced oncology nurses in comfortable infusion suites.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Zap className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Radiation Therapy</h3>
                <p className="text-gray-600">
                  Precise radiation treatments using advanced technology to target cancer cells while protecting healthy tissue.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Dna className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Immunotherapy</h3>
                <p className="text-gray-600">
                  Cutting-edge immunotherapy treatments that harness the body's immune system to fight cancer.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Target className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Targeted Therapy</h3>
                <p className="text-gray-600">
                  Personalized treatments that target specific cancer cell characteristics for more effective results.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Handshake className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Supportive Care</h3>
                <p className="text-gray-600">
                  Comprehensive support services including pain management, nutrition counseling, and psychological support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Video Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Expert Insights</h2>
              <p className="text-lg text-gray-600">Hear from our specialist doctors about advanced cancer care</p>
            </div>
            
            {/* Video Thumbnail */}
            <div className="flex justify-center">
              <div 
                className="w-full max-w-md cursor-pointer relative group"
                onClick={() => setIsVideoOpen(true)}
              >
                <img 
                  src="/assets/oncology-video-poster.jpg" 
                  alt="Dr. Wanda Oncology Video"
                  className="w-full h-40 object-cover rounded-lg shadow-md"
                  onError={(e) => {e.currentTarget.src='/assets/oncology.png'}}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 rounded-lg transition-all duration-300">
                  <div className="bg-white text-jalaramRed rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Modal */}
            {isVideoOpen && (
              <div 
                className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                onClick={() => setIsVideoOpen(false)}
              >
                <div 
                  className="relative w-full max-w-4xl bg-black rounded-lg overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button 
                    onClick={() => setIsVideoOpen(false)}
                    className="absolute top-4 right-4 z-10 bg-white text-black rounded-full p-2 hover:bg-gray-200 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <video 
                    controls 
                    autoPlay
                    className="w-full h-auto max-h-[70vh]"
                    poster="/assets/oncology-video-poster.jpg"
                  >
                    <source src="/assets/dr_wanda_cancer.MOV" type="video/quicktime" />
                    <source src="/assets/dr_wanda_cancer.MOV" type="video/mp4" />

                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mt-6 text-center max-w-md mx-auto">
              <h3 className="text-xl font-bold text-jalaramBlue mb-2">Dr. Dulcie Wanda - Oncology Specialist</h3>
              <p className="text-gray-600 text-sm">Expert insights on advanced cancer treatment options and patient care approaches</p>
            </div>
          </div>
        </section>

        {/* Cancer Types We Treat */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Cancer Types We Treat</h2>
              <p className="text-lg text-gray-600">
                Our experienced oncology team treats a wide range of cancer types with personalized care plans.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Breast Cancer',
                'Lung Cancer', 
                'Colorectal Cancer',
                'Prostate Cancer',
                'Lymphoma',
                'Leukemia',
                'Liver Cancer',
                'Cervical Cancer',
                'Ovarian Cancer',
                'Skin Cancer',
                'Brain Tumors',
                'Bone Cancer'
              ].map((cancer, index) => (
                <div key={index} className="bg-jalaramBlue/5 rounded-lg p-4 text-center">
                  <div className="text-jalaramBlue font-semibold">{cancer}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

          {/* 
    
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Oncology Team</h2>
              <p className="text-lg text-gray-600">
                Experienced specialists dedicated to providing compassionate cancer care.
              </p>
            </div>

            
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-center mb-8 text-jalaramBlue">Our Lead Specialists</h3>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-8 text-center border-t-4 border-jalaramBlue">
                  <div className="w-32 h-32 bg-gradient-to-br from-jalaramBlue/20 to-jalaramRed/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Stethoscope className="w-9 h-9 text-jalaramBlue" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">Dr. Dulcie Wanda </h4>
                  <p className="text-jalaramBlue font-semibold mb-3">Lead Medical Oncologist</p>
                  <p className="text-gray-600 mb-4">
                    MD, Oncology • 15+ years experience<br/>
                    Specializes in breast cancer, lung cancer, and immunotherapy treatments
                  </p>
                  <div className="text-sm text-gray-500">
                    <p>• Board Certified Medical Oncologist</p>
                    <p>• Fellowship in Hematology-Oncology</p>
                    <p>• Research focus on personalized cancer therapy</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8 text-center border-t-4 border-jalaramRed">
                  <div className="w-32 h-32 bg-gradient-to-br from-jalaramRed/20 to-jalaramBlue/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Stethoscope className="w-9 h-9 text-jalaramBlue" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">Dr. Linda, RN</h4>
                  <p className="text-jalaramRed font-semibold mb-3"> Oncology Clinician</p>
                  <p className="text-gray-600 mb-4">
                    BSN, OCN • 12+ years oncology nursing experience<br/>
                    Certified in chemotherapy administration and patient care coordination
                  </p>
                  <div className="text-sm text-gray-500">
                    <p>• Oncology Certified Nurse (OCN)</p>
                    <p>• Chemotherapy & Biotherapy Certified</p>
                    <p>• Patient advocacy and support specialist</p>
                  </div>
                </div>
              </div>
            </div>

            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Stethoscope className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Medical Oncologists</h3>
                <p className="text-gray-600">
                  Specialists in cancer treatment using chemotherapy, immunotherapy, and targeted therapies.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Stethoscope className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Radiation Oncologists</h3>
                <p className="text-gray-600">
                  Experts in radiation therapy planning and delivery for precise cancer treatment.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Stethoscope className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Surgical Oncologists</h3>
                <p className="text-gray-600">
                  Skilled surgeons specializing in cancer surgery and tumor removal procedures.
                </p>
              </div>
            </div>
          </div>
        </section>
        */}


        {/* Contact Section */}
        <section className="py-16 bg-jalaramBlue text-white">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Schedule Your Oncology Consultation</h2>
            <p className="text-xl mb-8 opacity-90">
              Early detection and treatment are crucial. Don't wait - contact our oncology team today.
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
