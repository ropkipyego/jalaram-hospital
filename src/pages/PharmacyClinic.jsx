import React, { useEffect } from 'react'
import { Pill, ClipboardList, ShoppingBasket, Stethoscope, RefreshCw, Hospital, Siren, GraduationCap, PhoneCall, CalendarDays } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function PharmacyClinic() {
  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('pharmacy'))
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
              src="/assets/pharmacy-hero.jpg"
              alt="Pharmacy - Medication Services"
              className="w-full h-full object-cover"
              onError={(e)=>{e.currentTarget.src='/assets/doctor.jpg'}}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-jalaramBlue/80 via-jalaramBlue/60 to-jalaramRed/40"></div>
          </div>
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-6xl mx-auto px-6 text-white">
              <div className="max-w-3xl">
                <Pill className="w-10 h-10 mb-6 text-white" />
                <h1 className="text-5xl font-bold mb-4">Pharmacy Services</h1>
                <p className="text-xl leading-relaxed">
                  Full-service pharmacy with licensed pharmacists providing prescription medications, over-the-counter drugs, and comprehensive medication counseling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Pharmacy Services</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Comprehensive pharmaceutical services with licensed pharmacists ensuring safe, effective medication therapy for all patients.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <ClipboardList className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Prescription Filling</h3>
                <p className="text-gray-600">
                  Fast, accurate prescription filling with quality medications from trusted pharmaceutical companies.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <ShoppingBasket className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Over-the-Counter Medications</h3>
                <p className="text-gray-600">
                  Wide selection of OTC medications, vitamins, supplements, and health products.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Stethoscope className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Medication Counseling</h3>
                <p className="text-gray-600">
                  Professional consultation on proper medication use, side effects, and drug interactions.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <RefreshCw className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Prescription Refills</h3>
                <p className="text-gray-600">
                  Convenient prescription refill services with automatic refill reminders available.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Hospital className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Hospital Pharmacy</h3>
                <p className="text-gray-600">
                  Inpatient pharmacy services ensuring proper medication management for hospitalized patients.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Siren className="w-8 h-8 mb-4 text-jalaramRed" />
                <h3 className="text-xl font-semibold mb-3">Emergency Medications</h3>
                <p className="text-gray-600">
                  24/7 access to emergency medications and critical care pharmaceutical supplies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Medication Categories */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Medications</h2>
              <p className="text-lg text-gray-600">
                Comprehensive stock of medications for various medical conditions and treatments.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Antibiotics',
                'Pain Relievers',
                'Heart Medications',
                'Diabetes Medications',
                'Blood Pressure Drugs',
                'Respiratory Medications',
                'Mental Health Medications',
                'Cancer Medications',
                'Pediatric Medications',
                'Surgical Supplies',
                'Vitamins & Supplements',
                'First Aid Supplies',
                'Medical Devices',
                'Wound Care Products',
                'Diabetic Supplies',
                'Contraceptives'
              ].map((category, index) => (
                <div key={index} className="bg-jalaramBlue/5 rounded-lg p-4 text-center">
                  <div className="text-jalaramBlue font-semibold">{category}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pharmacy Team */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Pharmacy Team</h2>
              <p className="text-lg text-gray-600">
                Licensed pharmacists and pharmacy technicians committed to your health and safety.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Stethoscope className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Licensed Pharmacists</h3>
                <p className="text-gray-600">
                  Experienced pharmacists providing medication therapy management and clinical consultation.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Stethoscope className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Pharmacy Technicians</h3>
                <p className="text-gray-600">
                  Certified technicians assisting with prescription processing and inventory management.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-jalaramBlue/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Clinical Pharmacists</h3>
                <p className="text-gray-600">
                  Specialized pharmacists working with medical teams to optimize patient medication therapy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pharmacy Hours & Services */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Pharmacy Information</h2>
              <p className="text-lg text-gray-600">
                Important information about our pharmacy services and operating hours.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-jalaramBlue">Operating Hours</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Monday - Friday:</strong> 8:00 AM - 8:00 PM</li>
                  <li>• <strong>Saturday:</strong> 8:00 AM - 6:00 PM</li>
                  <li>• <strong>Sunday:</strong> 10:00 AM - 4:00 PM</li>
                  <li>• <strong>Emergency:</strong> 24/7 for inpatients</li>
                  <li>• <strong>Public Holidays:</strong> Limited hours</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-green-700">Services Available</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Prescription filling and refills</li>
                  <li>• Medication counseling and education</li>
                  <li>• Drug interaction screening</li>
                  <li>• Insurance claim processing</li>
                  <li>• Medication synchronization</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-jalaramBlue text-white">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Visit Our Pharmacy</h2>
            <p className="text-xl mb-8 opacity-90">
              Professional pharmaceutical care with personalized service. Visit us or call for prescription inquiries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+254726100462"
                className="bg-white text-jalaramBlue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <PhoneCall className="w-4 h-4 inline mr-2" />Call Pharmacy: 0726100462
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
                <CalendarDays className="w-4 h-4 inline mr-2" />Schedule Consultation
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
