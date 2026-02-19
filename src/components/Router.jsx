import React, { useState, useEffect } from 'react'

// Import all pages
import HomePage from '../pages/HomePage'
import AboutPage from '../pages/AboutPage'
import NewsPage from '../pages/NewsPage'
import ContactPage from '../pages/ContactPage'
import PhysicianClinic from '../pages/PhysicianClinic'
import PediatricsClinic from '../pages/PediatricsClinic'
import SurgeryClinic from '../pages/SurgeryClinic'
import OrthopedicsClinic from '../pages/OrthopedicsClinic'
import ENTClinic from '../pages/ENTClinic'
import GynecologyClinic from '../pages/GynecologyClinic'
import OncologyClinic from '../pages/OncologyClinic'
import DentalClinic from '../pages/DentalClinic'
import RadiologyClinic from '../pages/RadiologyClinic'
import LaboratoryClinic from '../pages/LaboratoryClinic'
import EmergencyClinic from '../pages/EmergencyClinic'
import PharmacyClinic from '../pages/PharmacyClinic'

// Import support components
import CustomerSupport from './CustomerSupport'
import WhatsAppWidget from './WhatsAppWidget'
import CallButton from './CallButton'

// Simple router component
export default function Router() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // Scroll to top whenever the route changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentPath])

  // Route configuration
  const routes = {
    '/': HomePage,
    '/about': AboutPage,
    '/news': NewsPage,
    '/contact': ContactPage,
    '/physician-clinic': PhysicianClinic,
    '/pediatrics-clinic': PediatricsClinic,
    '/surgery-clinic': SurgeryClinic,
    '/orthopedics-clinic': OrthopedicsClinic,
    '/ent-clinic': ENTClinic,
    '/gynecology-clinic': GynecologyClinic,
    '/oncology-clinic': OncologyClinic,
    '/dental-clinic': DentalClinic,
    '/radiology-clinic': RadiologyClinic,
    '/laboratory-clinic': LaboratoryClinic,
    '/emergency-clinic': EmergencyClinic,
    '/pharmacy-clinic': PharmacyClinic,
  }

  const Component = routes[currentPath] || HomePage

  return (
    <>
      <Component />
      <CustomerSupport />
      <WhatsAppWidget />
      <CallButton />
    </>
  )
}

// Navigation helper function
export const navigateTo = (path) => {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  // Scroll to top immediately after navigation
  window.scrollTo(0, 0)
}
