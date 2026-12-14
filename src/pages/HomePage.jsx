
import React, { useEffect } from 'react'
import SkipNavigation from '../components/SkipNavigation'
{/*import TopBar from '../components/TopBar'*/}

import Header from '../components/Header'
import MedicalBackground from '../components/MedicalBackground'

import Hero from '../components/Hero'
import About from '../components/About'
import Departments from '../components/Departments'
import AppointmentBookingLauncher from '../components/AppointmentBookingLauncher'
import GoogleReviews from '../components/GoogleReviews'
import News from '../components/News'
import CareersPreview from '../components/CareersPreview'
import FAQ from '../components/FAQ'
import ContactBrief from '../components/ContactBrief'
import Footer from '../components/Footer'

export default function HomePage() {
  // Keep the browser title and search description aligned with the hospital homepage.
  useEffect(() => {
    document.title = 'Jalaram Hospital — Expert Healthcare in Nakuru'

    let meta = document.querySelector('meta[name="description"]')

    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }

    meta.content =
      'Jalaram Hospital in Nakuru offers comprehensive medical services including emergency care, specialist clinics, and modern diagnostics.'
  }, [])

  return (
    <MedicalBackground>
      <div className="min-h-screen flex flex-col">
        <SkipNavigation />

        {/* One sticky glass surface keeps contact links and primary navigation together. */}
        <div className="sticky top-0 z-50 w-full border-b border-white/50 bg-white/75 shadow-[0_8px_30px_rgba(15,55,100,0.08)] backdrop-blur-2xl supports-[backdrop-filter]:bg-white/65">
          {/*<TopBar />*/}
          <Header />
        </div>

        {/* Main landmark contains the homepage sections in their reading order. */}
        <main id="main-content" className="flex-grow">
          <Hero />
          <About />
          <Departments />
          <AppointmentBookingLauncher />
          <GoogleReviews />
          <News />
          <CareersPreview />
          <FAQ />
          <ContactBrief />
        </main>

        {/* Shared footer closes the page after all primary content. */}
        <Footer />
      </div>
    </MedicalBackground>
  )
}
