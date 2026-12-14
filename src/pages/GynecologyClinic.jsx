import React, { useEffect, useState } from 'react'
import { HeartPulse, PhoneCall, CheckCircle2 } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function GynecologyClinic() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('gynecology'))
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
              <HeartPulse className="w-10 h-10 mb-6 text-white" />
              <h1 className="text-4xl md:text-5xl font-bold text-jalaramBlue mb-4">Gynecology & Obstetrics</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive women's health services including prenatal care, delivery services, and gynecological treatments with compassionate care.
              </p>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-jalaramBlue mb-6">Women's Health Excellence</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Our Gynecology & Obstetrics department provides comprehensive healthcare for women at every stage of life. From routine gynecological care to pregnancy and childbirth, our experienced specialists offer compassionate, expert care in a comfortable environment.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Prenatal Care</h3>
                      <p className="text-gray-600 text-sm">Comprehensive pregnancy monitoring and support</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Delivery Services</h3>
                      <p className="text-gray-600 text-sm">Safe, comfortable birthing experience with expert care</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jalaramBlue" />
                    <div>
                      <h3 className="font-semibold text-jalaramBlue">Gynecological Care</h3>
                      <p className="text-gray-600 text-sm">Routine and specialized women's health services</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-jalaramBlue mb-6">Our Services</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Pregnancy Care</h4>
                    <p className="text-sm text-gray-600">Prenatal visits, ultrasounds, and delivery planning</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Routine Gynecology</h4>
                    <p className="text-sm text-gray-600">Annual exams, screenings, and preventive care</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Family Planning</h4>
                    <p className="text-sm text-gray-600">Contraception counseling and reproductive health</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-jalaramBlue mb-2">Women's Health Issues</h4>
                    <p className="text-sm text-gray-600">Treatment of gynecological conditions and concerns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Video Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Expert Guidance</h2>
              <p className="text-lg text-gray-600">Learn from our experienced gynecology specialists</p>
            </div>
            
            {/* Video Thumbnail */}
            <div className="flex justify-center">
              <div 
                className="w-full max-w-md cursor-pointer relative group"
                onClick={() => setIsVideoOpen(true)}
              >
                <img 
                  src="/assets/gynecology-video-poster.jpg" 
                  alt="Gynecology Specialist Video"
                  className="w-full h-40 object-cover rounded-lg shadow-md"
                  onError={(e) => {e.currentTarget.src='/assets/gyna-default.jpg'}}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 rounded-lg transition-all duration-300">
                  <div className="bg-white text-jalaramBlue rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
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
                    poster="/assets/gynecology-video-poster.jpg"
                  >
                    <source src="/assets/nganga_gyna.mp4" type="video/mp4" />
                    <source src="/assets/nganga_gyna.MOV" type="video/quicktime" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mt-6 text-center max-w-md mx-auto">
              <h3 className="text-xl font-bold text-jalaramBlue mb-2">Gynecology Specialist Insights</h3>
              <p className="text-gray-600 text-sm">Professional guidance on women's health, pregnancy care, and gynecological wellness</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-jalaramBlue to-jalaramRed">
          <div className="max-w-4xl mx-auto px-6 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Expert Women's Healthcare</h2>
            <p className="text-xl mb-8 opacity-90">
              Schedule your appointment with our experienced gynecologists and obstetricians.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#book-appointment" 
                className="inline-block px-8 py-4 bg-white text-jalaramBlue rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Book Women's Health Appointment
              </a>
              <a 
                href="tel:+254726100462" 

                className="inline-block px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-all duration-300 animate-phone-glow hover:animate-none"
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
