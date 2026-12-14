import React, { useEffect } from 'react'
import { Siren, Hospital, HeartPulse, Activity, Brain, Ambulance, Bed, PhoneCall, ShieldAlert } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { departments } from '../components/Departments'

export default function EmergencyClinic() {
  useEffect(() => {
    const dept = departments.find(d => d.title.toLowerCase().includes('emergency'))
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
              src="/assets/emergency-hero.jpg"
              alt="Emergency & Critical Care - 24/7 Emergency Services"
              className="w-full h-full object-cover"
              onError={(e)=>{e.currentTarget.src='/assets/emergency.png'}}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/80 via-jalaramRed/60 to-jalaramBlue/40"></div>
          </div>
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-6xl mx-auto px-6 text-white">
              <div className="max-w-3xl">
                <Siren className="w-10 h-10 mb-6 text-white" />
                <h1 className="text-5xl font-bold mb-4">Emergency & Critical Care</h1>
                <p className="text-xl leading-relaxed">
                  24/7 emergency medical services with advanced life support, critical care units, and experienced emergency physicians ready to handle any medical emergency.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Alert */}
        <section className="bg-red-600 text-white py-4">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-center gap-4 text-center">
              <Siren className="w-6 h-6 text-jalaramRed" />
              <div>
                <div className="font-bold text-lg">MEDICAL EMERGENCY?</div>
                <div className="text-sm">Call 0726100462 immediately or visit our Emergency Department</div>
              </div>
              <Siren className="w-6 h-6 text-jalaramRed" />
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Emergency Services</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Comprehensive emergency medical care available 24 hours a day, 7 days a week with state-of-the-art equipment and experienced medical staff.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <Hospital className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Emergency Department</h3>
                <p className="text-gray-600">
                  Fully equipped emergency department with triage system to prioritize critical cases.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <HeartPulse className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Critical Care Unit (ICU)</h3>
                <p className="text-gray-600">
                  Intensive care unit with advanced monitoring and life support systems for critically ill patients.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Activity className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Trauma Care</h3>
                <p className="text-gray-600">
                  Specialized trauma team for accident victims and severe injury cases with immediate intervention.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <HeartPulse className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Cardiac Emergency</h3>
                <p className="text-gray-600">
                  Rapid response for heart attacks, chest pain, and cardiac emergencies with ECG and cardiac monitoring.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Brain className="w-8 h-8 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-3">Stroke Care</h3>
                <p className="text-gray-600">
                  Fast-track stroke protocol with immediate CT scanning and neurological assessment.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <Ambulance className="w-8 h-8 mb-4 text-jalaramRed" />
                <h3 className="text-xl font-semibold mb-3">Ambulance Services</h3>
                <p className="text-gray-600">
                  Emergency ambulance services with paramedics and advanced life support equipment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* When to Visit Emergency */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">When to Visit Emergency</h2>
              <p className="text-lg text-gray-600">
                Seek immediate emergency care for these serious symptoms and conditions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-red-700">Life-Threatening Emergencies</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Chest pain or heart attack symptoms</li>
                  <li>• Difficulty breathing or shortness of breath</li>
                  <li>• Severe bleeding or trauma</li>
                  <li>• Loss of consciousness or fainting</li>
                  <li>• Stroke symptoms (face drooping, arm weakness, speech difficulty)</li>
                  <li>• Severe allergic reactions</li>
                  <li>• Poisoning or drug overdose</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-orange-700">Urgent Medical Conditions</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• High fever with severe symptoms</li>
                  <li>• Severe abdominal pain</li>
                  <li>• Head injuries or concussion</li>
                  <li>• Broken bones or dislocations</li>
                  <li>• Severe burns</li>
                  <li>• Eye injuries or sudden vision loss</li>
                  <li>• Severe dehydration or vomiting</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Critical Care Units */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Critical Care Units</h2>
              <p className="text-lg text-gray-600">
                Specialized units for different levels of critical care with advanced monitoring and treatment capabilities.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Hospital className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">ICU - Intensive Care</h3>
                <p className="text-gray-600">
                  For critically ill patients requiring constant monitoring and advanced life support.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Bed className="w-7 h-7 text-jalaramBlue" />
                </div>
                <h3 className="text-xl font-semibold mb-2">HDU - High Dependency</h3>
                <p className="text-gray-600">
                  Intermediate care for patients who need more monitoring than general wards.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Siren className="w-6 h-6 text-jalaramRed" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Casualty Department</h3>
                <p className="text-gray-600">
                  First point of contact for emergency cases with rapid assessment and treatment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Contacts */}
        <section className="py-16 bg-red-600 text-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Emergency Contacts</h2>
              <p className="text-xl opacity-90">
                Available 24/7 for all medical emergencies
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white/10 rounded-lg p-6 text-center">
                <PhoneCall className="w-9 h-9 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-2">Emergency Hotline</h3>
                <div className="text-2xl font-bold">0726100462</div>
                <p className="text-sm opacity-80 mt-2">24/7 Emergency Line</p>
              </div>

              <div className="bg-white/10 rounded-lg p-6 text-center">
                <Ambulance className="w-9 h-9 mb-4 text-jalaramRed" />
                <h3 className="text-xl font-semibold mb-2">Ambulance Service</h3>
                <div className="text-2xl font-bold">0726100462</div>
                <p className="text-sm opacity-80 mt-2">Emergency Transport</p>
              </div>

              <div className="bg-white/10 rounded-lg p-6 text-center">
                <Hospital className="w-9 h-9 mb-4 text-jalaramBlue" />
                <h3 className="text-xl font-semibold mb-2">Walk-in Emergency</h3>
                <div className="text-lg font-bold">Open 24/7</div>
                <p className="text-sm opacity-80 mt-2">No appointment needed</p>
              </div>
            </div>

            <div className="text-center mt-12">
              <div className="bg-white/20 rounded-lg p-6 max-w-2xl mx-auto">
                <h3 className="text-xl font-semibold mb-4"><ShieldAlert className="w-5 h-5 inline mr-2" />In Case of Emergency</h3>
                <p className="text-lg">
                  For life-threatening emergencies, call <strong>0726100462</strong> immediately or come directly to our Emergency Department. We are located at Jalaram Hospital, Nakuru.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
