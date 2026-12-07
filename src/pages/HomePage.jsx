
import React, { useEffect } from 'react'
import SkipNavigation from '../components/SkipNavigation'
// import TopBar from '../components/TopBar'
import Header from '../components/Header'
import MedicalBackground from '../components/MedicalBackground'

import Hero from '../components/Hero'
import About from '../components/About'
import Departments from '../components/Departments'
import BookAppointment from '../components/BookAppointment'
import GoogleReviews from '../components/GoogleReviews'
import News from '../components/News'
import FAQ from '../components/FAQ'
import ContactBrief from '../components/ContactBrief'
import Footer from '../components/Footer'

export default function HomePage() {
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

        {/* <TopBar /> */}

        <Header />

        <main id="main-content" className="flex-grow">
          <Hero />
          <About />
          <Departments />
          <BookAppointment />
          <GoogleReviews />
          <News />
          <FAQ />
          <ContactBrief />
        </main>

        <Footer />
      </div>
    </MedicalBackground>
  )
}
