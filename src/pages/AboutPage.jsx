import React from 'react'
import { Target, Eye, Gem, Stethoscope, Zap, HeartHandshake, Siren, PhoneCall } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function AboutPage() {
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
              src="/assets/hospital-about-hero.jpg" 
              alt="Jalaram Hospital - About Us" 
              className="w-full h-full object-cover"
              onError={(e)=>{e.currentTarget.src='/assets/main.jpeg'}}
            
            />
            <div className="absolute inset-0 bg-gradient-to-r from-jalaramBlue/80 via-jalaramBlue/60 to-jalaramRed/40"></div>
          </div>
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-6xl mx-auto px-6 text-white">
              <div className="max-w-3xl">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">About Jalaram Hospital</h1>
                <p className="text-xl mb-8 opacity-90">
                  Jalaram St. Christopher Hospital - Providing exceptional healthcare services with modern technology and compassionate care since our establishment.

                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-jalaramBlue mb-6">Our Story</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Jalaram St. Christopher Hospital was established with a vision to provide world-class healthcare services to the community of Nakuru and surrounding regions. Located strategically on the Nakuru-Nairobi Highway in Hyrax, we have been serving patients with dedication and excellence.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Our hospital combines modern medical technology with compassionate care, ensuring that every patient receives personalized treatment in a comfortable and safe environment. We believe in treating not just the illness, but the whole person.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-jalaramBlue/5 rounded-lg">
                    <div className="text-2xl font-bold text-jalaramBlue">24/7</div>
                    <div className="text-sm text-gray-600">Emergency Services</div>
                  </div>
                  <div className="text-center p-4 bg-jalaramBlue/5 rounded-lg">
                    <div className="text-2xl font-bold text-jalaramBlue">12+</div>
                    <div className="text-sm text-gray-600">Specialized Clinics</div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8">
                <img 
                  src="/assets/main.jpeg" 
                  alt="Jalaram Hospital Building" 
                  className="w-full h-64 object-cover rounded-lg mb-6"
                  onError={(e)=>{e.currentTarget.src='/assets/main.jpeg'}}
                />
                <h3 className="text-xl font-semibold text-jalaramBlue mb-3">Modern Healthcare Facility</h3>
                <p className="text-gray-600 text-sm">
                  Our state-of-the-art facility is equipped with modern diagnostic imaging, surgical theatres, and comfortable wards designed to provide healing and dignity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-jalaramBlue">Our Mission, Vision & Values</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-white p-8 rounded-2xl shadow-sm">
                <Target className="w-9 h-9 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold text-jalaramBlue mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide exceptional healthcare services with compassion, integrity, and excellence, ensuring every patient receives personalized care in a safe and comfortable environment.
                </p>
              </div>

              <div className="text-center bg-white p-8 rounded-2xl shadow-sm">
                <Eye className="w-9 h-9 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold text-jalaramBlue mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be the leading healthcare provider in the region, recognized for our commitment to quality care, medical excellence, and community health improvement.
                </p>
              </div>

              <div className="text-center bg-white p-8 rounded-2xl shadow-sm">
                <Gem className="w-9 h-9 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold text-jalaramBlue mb-4">Our Values</h3>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li>• Compassionate Care</li>
                  <li>• Medical Excellence</li>
                  <li>• Patient Safety</li>
                  <li>• Integrity & Ethics</li>
                  <li>• Community Service</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-jalaramBlue text-center mb-12">Why Choose Jalaram Hospital</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <Stethoscope className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="font-semibold text-jalaramBlue mb-2">Expert Specialists</h3>
                <p className="text-sm text-gray-600">Qualified medical professionals with years of experience in their respective fields.</p>
              </div>

              <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <Zap className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="font-semibold text-jalaramBlue mb-2">Modern Technology</h3>
                <p className="text-sm text-gray-600">State-of-the-art medical equipment and diagnostic tools for accurate treatment.</p>
              </div>

              <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <HeartHandshake className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="font-semibold text-jalaramBlue mb-2">Patient-Centered Care</h3>
                <p className="text-sm text-gray-600">Comprehensive care focused on patient needs, comfort, and satisfaction.</p>
              </div>

              <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <Siren className="w-8 h-8 mb-4 text-jalaramRed" />
                <h3 className="font-semibold text-jalaramBlue mb-2">24-Hour Emergency</h3>
                <p className="text-sm text-gray-600">Round-the-clock emergency services with immediate response capabilities.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-jalaramBlue text-center mb-12">Our Hospital Leadership</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-jalaramBlue/10 border-2 border-jalaramBlue/20">
                  <img 
                    src="/assets/ceo-director.jpg" 
                    alt="Hospital Medical Director" 
                    className="w-full h-full object-cover"
                    onError={(e)=>{e.currentTarget.src='/assets/doctor-placeholder.jpg'}}
                  />
                </div>
                <h3 className="text-xl font-bold text-jalaramBlue mb-1">Dr. Mostafa Ali</h3>
                <p className="text-jalaramRed font-semibold text-sm mb-2">Medical Director</p>
                <p className="text-sm text-gray-600">Leading our multidisciplinary clinical team with extensive healthcare management experience.</p>
              </div>

              <div className="text-center bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-jalaramBlue/10 border-2 border-jalaramBlue/20">
                  <img 
                    src="/assets/chief-nurse.jpg" 
                    alt="Chief Nursing Officer" 
                    className="w-full h-full object-cover"
                    onError={(e)=>{e.currentTarget.src='/assets/doctor-placeholder.jpg'}}
                  />
                </div>
                <h3 className="text-xl font-bold text-jalaramBlue mb-1">Nurse Grace Wanjiku</h3>
                <p className="text-jalaramRed font-semibold text-sm mb-2">Chief Nursing Officer</p>
                <p className="text-sm text-gray-600">Championing clinical nursing excellence, infection control, and patient comfort.</p>
              </div>

              <div className="text-center bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-jalaramBlue/10 border-2 border-jalaramBlue/20">
                  <img 
                    src="/assets/admin-manager.jpg" 
                    alt="Hospital Administrator" 
                    className="w-full h-full object-cover"
                    onError={(e)=>{e.currentTarget.src='/assets/doctor-placeholder.jpg'}}
                  />
                </div>
                <h3 className="text-xl font-bold text-jalaramBlue mb-1">Mrs. Lamya Abdullah</h3>
                <p className="text-jalaramRed font-semibold text-sm mb-2">Hospital Administrator</p>
                <p className="text-sm text-gray-600">Overseeing patient operations, SHA insurance coordination, and community relations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-jalaramBlue to-jalaramRed">
          <div className="max-w-4xl mx-auto px-6 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Experience Quality Healthcare</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of patients who trust Jalaram Hospital for their healthcare needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#book-appointment" 
                className="inline-block px-8 py-4 bg-white text-jalaramBlue rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Book Your Appointment
              </a>
              <a
                href="tel:0726100462"
                className="inline-block px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-jalaramBlue transition-colors animate-phone-glow"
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
