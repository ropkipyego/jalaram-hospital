import React, { useEffect } from 'react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import AppointmentBookingLauncher from '../components/AppointmentBookingLauncher'
import Footer from '../components/Footer'

export default function BookingPage() {
  const searchParams = new URLSearchParams(window.location.search)
  const initialDepartment = searchParams.get('department') || ''
  const initialDoctor = searchParams.get('doctor') || ''

  useEffect(() => {
    document.title = 'Book an Appointment | Jalaram Hospital'
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <SkipNavigation />
      <div className="sticky top-0 z-50 w-full border-b border-white/50 bg-white/80 shadow-sm backdrop-blur-2xl">
        <TopBar />
        <Header />
      </div>
      <main id="main-content" className="flex-grow">
        <section className="bg-gradient-to-r from-jalaramBlue via-blue-900 to-slate-900 text-white py-14 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200 mb-3">Patient Services</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold">Request an Appointment</h1>
            <p className="mt-4 max-w-2xl mx-auto text-blue-100">
              Tell us how we can help. Our team will contact you to confirm the date and time.
            </p>
          </div>
        </section>
        <AppointmentBookingLauncher initialDepartment={initialDepartment} initialDoctor={initialDoctor} />
      </main>
      <Footer />
    </div>
  )
}
