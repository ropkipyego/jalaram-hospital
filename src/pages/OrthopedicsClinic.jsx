import React, { useEffect } from 'react'
import { Bone, Search, Pill, Wrench, PhoneCall, CheckCircle2 } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function OrthopedicsClinic() {
  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('orthopedics'))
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
        <section className="bg-gradient-to-r from-jalaramBlue/10 to-jalaramRed/5 py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center">
              <Bone className="w-10 h-10 mb-6 text-white" />
              <h1 className="text-4xl md:text-5xl font-bold text-jalaramBlue mb-4">Orthopedics Clinic</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Specialized care for bone, joint, and musculoskeletal conditions with modern treatment approaches and rehabilitation services.
              </p>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-jalaramBlue mb-6">Expert Musculoskeletal Care</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Our Orthopedics Clinic specializes in diagnosing and treating conditions affecting bones, joints, muscles, ligaments, and tendons. Our experienced orthopedic specialists use the latest techniques and technologies to help patients regain mobility and live pain-free lives.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Comprehensive Diagnosis</h3>
                      <p className="text-gray-600 text-sm">Advanced imaging and diagnostic techniques for accurate assessment</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Non-Surgical Treatments</h3>
                      <p className="text-gray-600 text-sm">Conservative treatment options including therapy and medication</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Surgical Excellence</h3>
                      <p className="text-gray-600 text-sm">Advanced surgical procedures when conservative treatment isn't sufficient</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-jalaramBlue mb-6">Conditions We Treat</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Joint Pain & Arthritis</h4>
                    <p className="text-sm text-gray-600">Treatment for knee, hip, shoulder, and other joint conditions</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Sports Injuries</h4>
                    <p className="text-sm text-gray-600">ACL tears, meniscus injuries, fractures, and athletic rehabilitation</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Back & Spine Problems</h4>
                    <p className="text-sm text-gray-600">Lower back pain, disc problems, and spinal conditions</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Fractures & Trauma</h4>
                    <p className="text-sm text-gray-600">Bone fractures, dislocations, and traumatic injuries</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Muscle & Tendon Issues</h4>
                    <p className="text-sm text-gray-600">Tendonitis, muscle strains, and soft tissue injuries</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Approaches */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-jalaramBlue text-center mb-12">Our Treatment Approach</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Accurate Diagnosis</h3>
                <p className="text-gray-600 text-sm">Comprehensive examination, X-rays, MRI, and other diagnostic tools</p>
              </div>
              <div className="text-center bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Pill className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Conservative Care</h3>
                <p className="text-gray-600 text-sm">Physical therapy, medications, injections, and lifestyle modifications</p>
              </div>
              <div className="text-center bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Surgical Solutions</h3>
                <p className="text-gray-600 text-sm">Minimally invasive and traditional surgical procedures when needed</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-jalaramBlue to-jalaramRed">
          <div className="max-w-4xl mx-auto px-6 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Get Back to What You Love</h2>
            <p className="text-xl mb-8 opacity-90">
              Don't let pain limit your activities. Our orthopedic specialists are here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#book-appointment" 
                className="inline-block px-8 py-4 bg-white text-jalaramBlue rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Schedule Orthopedic Consultation
              </a>
              <a 
                href="tel:+254726100462" 
                className="inline-block px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 animate-pulse hover:animate-none"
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
