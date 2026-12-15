import React, { useState, useEffect } from 'react'

// Import all pages
import HomePage from '../pages/HomePage'
import BookingPage from '../pages/BookingPage'
import AboutPage from '../pages/AboutPage'
import NewsPage from '../pages/NewsPage'
import ContactPage from '../pages/ContactPage'
import DoctorsPage from '../pages/DoctorsPage'
import InsurancePage from '../pages/InsurancePage'
import StaffPortal from '../pages/StaffPortal'
import CareersPage from '../pages/CareersPage'
import HRApplicationsPage from '../pages/HRApplicationsPage'
import StaffContentPage from '../pages/StaffContentPage'
import NewsManagementPage from '../pages/NewsManagementPage'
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
    '/book-appointment': BookingPage,
    '/about': AboutPage,
    '/news': NewsPage,
    '/careers': CareersPage,
    '/staff/hr': HRApplicationsPage,
    '/staff/content': StaffContentPage,
    '/staff/blog': NewsManagementPage,
    '/contact': ContactPage,
    '/doctors': DoctorsPage,
    '/insurance': InsurancePage,
    '/staff': StaffPortal,
    '/admin': StaffPortal,
    '/dashboard': StaffPortal,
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
  // If target has a hash e.g. /#book-appointment
  if (path.startsWith('/#')) {
    const hash = path.substring(2)
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/')
      window.dispatchEvent(new PopStateEvent('popstate'))
      setTimeout(() => {
        const el = document.getElementById(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
      return
    } else {
      const el = document.getElementById(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
  }

  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo(0, 0)
}
