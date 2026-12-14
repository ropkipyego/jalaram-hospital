import React, { useEffect } from 'react'
import { Hospital, ClipboardList, Bed, CalendarDays, Sparkles, Stethoscope, Zap, PhoneCall, CheckCircle2 } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function SurgeryClinic() {
  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('surgery'))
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
              <Hospital className="w-10 h-10 mb-6 text-white" />
              <h1 className="text-4xl md:text-5xl font-bold text-jalaramBlue mb-4">Surgery & General Surgery</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Advanced surgical procedures with modern sterile theatres and expert surgical specialists for optimal patient outcomes.
              </p>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-jalaramBlue mb-6">Expert Surgical Care</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Our Surgery Department is equipped with state-of-the-art operating theatres and staffed by experienced surgical specialists. We provide both minor and major surgical procedures with the highest standards of safety and care, ensuring optimal outcomes for our patients.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Modern Operating Theatres</h3>
                      <p className="text-gray-600 text-sm">Fully equipped sterile environments with advanced surgical technology</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Expert Surgical Team</h3>
                      <p className="text-gray-600 text-sm">Experienced surgeons, anesthesiologists, and surgical nurses</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Comprehensive Care</h3>
                      <p className="text-gray-600 text-sm">Pre-operative assessment through post-operative recovery</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-jalaramBlue mb-6">Surgical Procedures</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">General Surgery</h4>
                    <p className="text-sm text-gray-600">Appendectomy, hernia repair, gallbladder surgery, and abdominal procedures</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Minor Surgical Procedures</h4>
                    <p className="text-sm text-gray-600">Wound repair, cyst removal, skin lesion excision, and outpatient procedures</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Emergency Surgery</h4>
                    <p className="text-sm text-gray-600">24/7 emergency surgical services for urgent conditions</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Laparoscopic Surgery</h4>
                    <p className="text-sm text-gray-600">Minimally invasive procedures with faster recovery times</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Post-Operative Care</h4>
                    <p className="text-sm text-gray-600">Comprehensive recovery support and follow-up care</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Surgical Process */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-jalaramBlue text-center mb-12">Your Surgical Journey</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ClipboardList className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Pre-Operative Assessment</h3>
                <p className="text-gray-600 text-sm">Comprehensive evaluation, medical clearance, and surgical planning</p>
              </div>
              <div className="text-center bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Hospital className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Surgery Day</h3>
                <p className="text-gray-600 text-sm">Expert surgical care in our modern, sterile operating theatres</p>
              </div>
              <div className="text-center bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bed className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Recovery</h3>
                <p className="text-gray-600 text-sm">Post-operative monitoring and pain management in comfortable rooms</p>
              </div>
              <div className="text-center bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-jalaramBlue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CalendarDays className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="font-semibold text-jalaramBlue mb-3">Follow-Up Care</h3>
                <p className="text-gray-600 text-sm">Regular check-ups to ensure proper healing and recovery</p>
              </div>
            </div>
          </div>
        </section>

        {/* Safety Standards */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-jalaramBlue mb-4">Our Commitment to Safety</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We maintain the highest standards of surgical safety and infection control to ensure the best outcomes for our patients.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <Sparkles className="w-9 h-9 mb-4 text-jalaramBlue" />
                <h3 className="font-semibold text-jalaramBlue mb-3">Sterile Environment</h3>
                <p className="text-gray-600 text-sm">Strict infection control protocols and sterile operating conditions</p>
              </div>
              <div className="text-center">
                <Stethoscope className="w-9 h-9 mb-4 text-jalaramBlue" />
                <h3 className="font-semibold text-jalaramBlue mb-3">Expert Team</h3>
                <p className="text-gray-600 text-sm">Highly trained surgeons and medical professionals</p>
              </div>
              <div className="text-center">
                <Zap className="w-9 h-9 mb-4 text-jalaramBlue" />
                <h3 className="font-semibold text-jalaramBlue mb-3">Modern Equipment</h3>
                <p className="text-gray-600 text-sm">State-of-the-art surgical instruments and monitoring systems</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-jalaramBlue to-jalaramRed">
          <div className="max-w-4xl mx-auto px-6 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Need Surgical Consultation?</h2>
            <p className="text-xl mb-8 opacity-90">
              Our expert surgical team is ready to provide you with the highest quality care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#book-appointment" 
                className="inline-block px-8 py-4 bg-white text-jalaramBlue rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Schedule Consultation
              </a>
              <a 
                href="tel:+254726100462" 
                className="inline-block px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-all animate-pulse hover:animate-none hover:shadow-lg"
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
