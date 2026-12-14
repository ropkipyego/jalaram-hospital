import React, { useEffect } from 'react'
import { Ear, PhoneCall, CheckCircle2 } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function ENTClinic() {
  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('ent'))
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
              <div className="w-16 h-16 mb-6 rounded-2xl bg-white/15 flex items-center justify-center"><Ear className="w-9 h-9" /></div>
              <h1 className="text-4xl md:text-5xl font-bold text-jalaramBlue mb-4">ENT (Ear, Nose & Throat)</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive ENT services for ear, nose, throat, and related head and neck conditions with expert specialists.
              </p>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-jalaramBlue mb-6">Expert ENT Care</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Our ENT specialists provide comprehensive care for conditions affecting the ear, nose, throat, and related structures of the head and neck. We use advanced diagnostic techniques and treatment methods to help patients with hearing, breathing, swallowing, and voice problems.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Advanced Diagnostics</h3>
                      <p className="text-gray-600 text-sm">State-of-the-art equipment for accurate diagnosis</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Comprehensive Treatment</h3>
                      <p className="text-gray-600 text-sm">Medical and surgical treatment options</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Specialized Care</h3>
                      <p className="text-gray-600 text-sm">Expert treatment for complex ENT conditions</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-jalaramBlue mb-6">Conditions We Treat</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Hearing Problems</h4>
                    <p className="text-sm text-gray-600">Hearing loss, ear infections, tinnitus, and balance disorders</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Sinus & Nasal Issues</h4>
                    <p className="text-sm text-gray-600">Sinusitis, nasal congestion, allergies, and breathing problems</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Throat Conditions</h4>
                    <p className="text-sm text-gray-600">Sore throat, voice problems, swallowing difficulties</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Head & Neck Problems</h4>
                    <p className="text-sm text-gray-600">Neck masses, thyroid conditions, and facial disorders</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-jalaramBlue to-jalaramRed">
          <div className="max-w-4xl mx-auto px-6 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Expert ENT Care Available</h2>
            <p className="text-xl mb-8 opacity-90">
              Get specialized treatment for your ear, nose, and throat conditions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#book-appointment" 
                className="inline-block px-8 py-4 bg-white text-jalaramBlue rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Book ENT Consultation
              </a>
              <a 
                href="tel:+254726100462" 
                className="inline-block px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-all duration-500 hover:shadow-2xl hover:shadow-white/30 animate-pulse hover:animate-none hover:scale-105"
              >

                <PhoneCall className="w-4 h-4 inline mr-2" aria-hidden="true" />Call Now: +254 726100462
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
