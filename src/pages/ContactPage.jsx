import React from 'react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { PhoneCall, Siren, CalendarDays, MessageCircle, CarFront, BusFront, MapPin, Clock3, MapPinned, Mail } from 'lucide-react'

export default function ContactPage() {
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
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-jalaramBlue"><PhoneCall size={32} /></div>
              <h1 className="text-4xl md:text-5xl font-bold text-jalaramBlue mb-4">Contact Us</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Get in touch with Jalaram Hospital for appointments, inquiries, or emergency services. We're here to help 24/7.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <Contact />

        {/* Additional Contact Methods */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-jalaramBlue text-center mb-12">Multiple Ways to Reach Us</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-white p-8 rounded-2xl shadow-sm">
                <div className="mb-4 flex justify-center text-jalaramRed"><Siren size={32} /></div>
                <h3 className="text-xl font-semibold text-jalaramBlue mb-3">Emergency Services</h3>
                <p className="text-gray-600 mb-4">24/7 emergency care available</p>
                <a 
                  href="tel:+254726100462" 
                  className="inline-block px-6 py-3 bg-jalaramRed text-white rounded-lg font-semibold hover:bg-jalaramRed/90 transition-colors animate-phone-glow"
                >
                  Call Emergency: +254 726100462

                </a>
              </div>

              <div className="text-center bg-white p-8 rounded-2xl shadow-sm">
                <div className="mb-4 flex justify-center text-jalaramBlue"><CalendarDays size={32} /></div>
                <h3 className="text-xl font-semibold text-jalaramBlue mb-3">Book Appointment</h3>
                <p className="text-gray-600 mb-4">Schedule your visit online</p>
                <a 
                  href="/book-appointment" 
                  className="inline-block px-6 py-3 bg-jalaramBlue text-white rounded-lg font-semibold hover:bg-jalaramBlue/90 transition-colors"
                >
                  Book Online
                </a>
              </div>

              <div className="text-center bg-white p-8 rounded-2xl shadow-sm">
                <div className="mb-4 flex justify-center text-jalaramBlue"><MessageCircle size={32} /></div>
                <h3 className="text-xl font-semibold text-jalaramBlue mb-3">General Inquiries</h3>
                <p className="text-gray-600 mb-4">Questions about our services</p>
                <a 
                  href="mailto:info@jalaram.co.ke" 
                  className="inline-block px-6 py-3 border border-jalaramBlue text-jalaramBlue rounded-lg font-semibold hover:bg-jalaramBlue hover:text-white transition-colors"
                >
                  Send Email
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Directions & Transportation */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-jalaramBlue text-center mb-12">How to Find Us</h2>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold text-jalaramBlue mb-6">Directions</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CarFront className="text-jalaramBlue" size={22} />
                    <div>
                      <h4 className="font-semibold text-jalaramBlue">By Car</h4>
                      <p className="text-gray-600 text-sm">Located on Nakuru-Nairobi Highway, Hyrax. Ample parking available on-site.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BusFront className="text-jalaramBlue" size={22} />
                    <div>
                      <h4 className="font-semibold text-jalaramBlue">Public Transport</h4>
                      <p className="text-gray-600 text-sm">Accessible via matatu routes from Nakuru town. Ask for Hyrax stage.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CarFront className="text-jalaramBlue" size={22} />
                    <div>
                      <h4 className="font-semibold text-jalaramBlue">Taxi/Uber</h4>
                      <p className="text-gray-600 text-sm">Available from Nakuru town center. Approximately 15-minute drive.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-jalaramBlue/5 rounded-xl">
                  <h4 className="font-semibold text-jalaramBlue mb-3">Landmarks</h4>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Near Hyrax Shopping Center</li>
                    <li>• Opposite Shell Petrol Station</li>
                    <li>• 5km from Nakuru town center</li>
                    <li>• Along the main Nakuru-Nairobi Highway</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-jalaramBlue mb-6">Operating Hours</h3>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="font-medium text-gray-700">Monday - Sunday</span>
                      <span className="text-jalaramBlue font-semibold">8:00 AM - 5:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="font-medium text-gray-700">Sunday</span>
                      <span className="text-gray-500">Open (Emergency )</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="font-medium text-gray-700">Emergency Services</span>
                      <span className="text-jalaramRed font-semibold">24/7 Available</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-6 bg-jalaramRed/5 rounded-xl">
                  <h4 className="font-semibold text-jalaramRed mb-3">Emergency Contact</h4>
                  <p className="text-sm text-gray-600 mb-3">For medical emergencies, call immediately:</p>
                  <a
                    href="tel:0726100462"
                    className="inline-block px-6 py-3 bg-jalaramRed text-white rounded-lg font-semibold hover:bg-jalaramRed/90 transition-colors animate-phone-bounce"
                  >
                    0726100462
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
