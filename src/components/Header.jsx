
import React, { useEffect, useRef, useState } from 'react'
import {
  Ambulance,
  Baby,
  Bone,
  CalendarDays,
  ChevronDown,
  Ear,
  FlaskConical,
  HeartPulse,
  Menu,
  Pill,
  Phone,
  Ribbon,
  ScanLine,
  Scissors,
  Smile,
  Stethoscope,
  X,
} from 'lucide-react'

import { navigateTo } from './Router'

const clinics = [
  { name: 'Physician Clinic', path: '/physician-clinic', icon: Stethoscope },
  { name: 'Pediatrics Clinic', path: '/pediatrics-clinic', icon: Baby },
  { name: 'Surgery Clinic', path: '/surgery-clinic', icon: Scissors },
  { name: 'Orthopedics Clinic', path: '/orthopedics-clinic', icon: Bone },
  { name: 'ENT Clinic', path: '/ent-clinic', icon: Ear },
  { name: 'Gynecology & Obstetrics', path: '/gynecology-clinic', icon: HeartPulse },
  { name: 'Oncology Clinic', path: '/oncology-clinic', icon: Ribbon },
  { name: 'Dental Clinic', path: '/dental-clinic', icon: Smile },
  { name: 'Radiology & Imaging', path: '/radiology-clinic', icon: ScanLine },
  { name: 'Laboratory & Diagnostics', path: '/laboratory-clinic', icon: FlaskConical },
  { name: 'Emergency & Critical Care', path: '/emergency-clinic', icon: Ambulance },
  { name: 'Pharmacy Services', path: '/pharmacy-clinic', icon: Pill },
]

const mainLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Doctors', path: '/doctors' },
  { name: 'Insurance & SHA', path: '/insurance' },
  { name: 'News & Blog', path: '/news' },
  { name: 'Contact', path: '/contact' },
]

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showClinicsDropdown, setShowClinicsDropdown] = useState(false)

  const dropdownTimeout = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    return () => clearTimeout(dropdownTimeout.current)
  }, [])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const goTo = (path) => {
    navigateTo(path)
    closeMobileMenu()
    setShowClinicsDropdown(false)
  }

  const handleDropdownEnter = () => {
    clearTimeout(dropdownTimeout.current)
    setShowClinicsDropdown(true)
  }

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => {
      setShowClinicsDropdown(false)
    }, 250)
  }

  const bookAppointment = (event) => {
    event.preventDefault()
    goTo('/#book-appointment')
  }

  return (
    <header
      className={`
        sticky top-0 z-50 w-full
        transition-all duration-500 ease-in-out
        ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-2xl border-b border-white/50 shadow-[0_8px_30px_rgba(15,55,100,0.08)] py-1.5'

            : 'bg-white/90 backdrop-blur-xl border-b border-gray-100/70 shadow-[0_4px_20px_rgba(15,55,100,0.04)] py-2'
        }
      `}
    >
      {/* Main Header */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between gap-3">

        {/* Hospital Logo */}
        <button
          type="button"
          onClick={() => goTo('/')}
          className="flex items-center justify-center cursor-pointer group flex-shrink-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-jalaramBlue"
          aria-label="Jalaram Hospital home"
        >
          <img
            src="/assets/jalaram-logo-bqckground.png"
            alt="Jalaram Hospital"
            className={`
              w-full h-full
              sm:w-24 sm:h-24
              lg:w-28 lg:h-28
              object-contain
              transition-all duration-500
              group-hover:scale-105
              drop-shadow-[0_3px_5px_rgba(0,50,100,0.08)]
            `}
          />
        </button>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-lg font-semibold text-gray-700"
          aria-label="Main navigation"
        >
          {mainLinks.slice(0, 2).map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => goTo(link.path)}
              className="relative py-2 hover:text-jalaramBlue transition-colors duration-300
                after:absolute after:bottom-0 after:left-0 after:w-0
                after:h-0.5 after:bg-jalaramBlue after:rounded-full
                hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </button>
          ))}

          {/* Clinics Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleDropdownLeave}
          >
            <button
              type="button"
              onClick={() => setShowClinicsDropdown((open) => !open)}
              className="flex items-center gap-1.5 py-2 hover:text-jalaramBlue transition-colors duration-300"
              aria-haspopup="true"
              aria-expanded={showClinicsDropdown}
            >
              Clinics & Services

              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${
                  showClinicsDropdown
                    ? 'rotate-180 text-jalaramBlue'
                    : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {showClinicsDropdown && (
              <div
                className="
                  absolute top-full left-0 mt-3 w-80
                  bg-white/90 backdrop-blur-2xl

                  rounded-2xl
                  border border-white/100
                  shadow-[0_20px_60px_rgba(15,55,100,0.16)]
                  py-3 z-50
                  animate-in fade-in slide-in-from-top-2 duration-200
                "
              >
                {/*
                <div className="px-5 py-3 border-b border-gray-100/80">
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-jalaramBlue">
                    Our Healthcare Services
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    Comprehensive care for every stage of life.
                  </p>
                </div> */}

                <div className="max-h-[380px] overflow-y-auto py-2 px-2">
                  {clinics.map((clinic) => (
                    <button
                      key={clinic.path}
                      type="button"
                      onClick={() => goTo(clinic.path)}
                      className="
                        w-full px-3 py-3 text-left
                        rounded-xl
                        hover:bg-blue-50/80
                        transition-all duration-200
                        flex items-center gap-3 group
                      "
                    >
                      <span
                        className="
                          w-9 h-9 rounded-xl
                          bg-blue-50
                          flex items-center justify-center
                          group-hover:bg-jalaramBlue
                          transition-all duration-300
                        "
                      >
                        <clinic.icon
                          size={18}
                          className="text-jalaramBlue group-hover:text-white transition-colors"
                          aria-hidden="true"
                        />
                      </span>

                      <span className="text-sm text-gray-700 font-medium group-hover:text-jalaramBlue transition-colors">
                        {clinic.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {mainLinks.slice(2).map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => goTo(link.path)}
              className="relative py-2 hover:text-jalaramBlue transition-colors duration-300
                after:absolute after:bottom-0 after:left-0 after:w-0
                after:h-0.5 after:bg-jalaramBlue after:rounded-full
                hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 flex-shrink-0">

          {/* Emergency Contact */}
          <a
            href="tel:+254726100462"
            className="
              flex items-center gap-2
              px-6 py-4
              text-lg font-bold text-jalaramRed
              rounded-2xl
              bg-red-50/50
              hover:bg-red-50
              hover:shadow-[inset_2px_2px_5px_rgba(180,30,30,0.06)]
              transition-all duration-300
            "
            title="24/7 Emergency Line"
          >
            <Phone size={30} aria-hidden="true" />
            <span>0726 100 462</span>
          </a>

          {/* Appointment Button */}
          <a
            href="/#book-appointment"
            onClick={bookAppointment}
            className="
              flex items-center
              px-4 xl:px-5 py-3
              rounded-xl
              bg-jalaramBlue
              hover:bg-jalaramBlue/90
              text-white text-xs xl:text-sm font-bold
              shadow-[0_5px_15px_rgba(0,70,150,0.20)]
              hover:shadow-[0_8px_22px_rgba(0,70,150,0.28)]
              hover:-translate-y-0.5
              active:translate-y-0
              transition-all duration-300
            "
          >
            <CalendarDays size={16} className="mr-2" aria-hidden="true" />
            Book Appointment
          </a>

          {/* Staff Portal */}
          <button
            type="button"
            onClick={() => goTo('/admin')}
            className="
              px-3 py-2.5
              rounded-xl
              bg-white/70
              border border-gray-200/80
              text-gray-600
              hover:text-jalaramBlue
              hover:border-blue-200
              hover:bg-blue-50/70
              hover:shadow-[0_4px_12px_rgba(0,70,150,0.08)]
              text-xs font-semibold
              transition-all duration-300
            "
            title="Hospital Staff Portal"
          >
            Staff
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-2">

          <a
            href="tel:+254726100462"
            className="
              px-3 py-2
              rounded-xl
              bg-jalaramRed
              text-white text-xs font-bold
              shadow-[0_4px_12px_rgba(200,30,50,0.18)]
              hover:bg-red-700
              transition-all duration-300
              flex items-center gap-1.5
            "
          >
            <Phone size={16} aria-hidden="true" />
            <span>Emergency</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="
              p-2.5 rounded-xl
              bg-white/80
              border border-gray-200
              shadow-[3px_3px_8px_rgba(0,0,0,0.04),-3px_-3px_8px_rgba(255,255,255,0.8)]
              hover:border-jalaramBlue
              hover:text-jalaramBlue
              text-gray-700
              transition-all duration-300
            "
            aria-label={
              isMobileMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav
          className="
            lg:hidden
            bg-white/95 backdrop-blur-2xl
            border-t border-gray-100
            shadow-[0_15px_35px_rgba(15,55,100,0.10)]
            px-5 py-5
            space-y-1
            text-sm font-semibold
            animate-in fade-in slide-in-from-top-2 duration-200
          "
          aria-label="Mobile navigation"
        >
          {mainLinks.slice(0, 2).map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => goTo(link.path)}
              className="
                block w-full text-left
                py-3 px-3
                rounded-xl
                text-gray-800
                hover:text-jalaramBlue
                hover:bg-blue-50/70
                transition-all duration-200
              "
            >
              {link.name}
            </button>
          ))}

          <div className="px-3 pt-4 pb-2">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-jalaramBlue">
              Clinical Departments
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 max-h-64 overflow-y-auto px-2">
            {clinics.map((clinic) => (
              <button
                key={clinic.path}
                type="button"
                onClick={() => goTo(clinic.path)}
                className="
                  text-left py-3 px-2
                  rounded-xl
                  text-gray-600
                  hover:text-jalaramBlue
                  hover:bg-blue-50/70
                  flex items-center gap-3
                  transition-all duration-200
                "
              >
                <clinic.icon
                  size={17}
                  className="shrink-0 text-jalaramBlue"
                  aria-hidden="true"
                />

                <span>{clinic.name}</span>
              </button>
            ))}
          </div>

          {mainLinks.slice(2).map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => goTo(link.path)}
              className="
                block w-full text-left
                py-3 px-3
                rounded-xl
                text-gray-800
                hover:text-jalaramBlue
                hover:bg-blue-50/70
                transition-all duration-200
              "
            >
              {link.name}
            </button>
          ))}

          {/* Staff Portal */}
          <button
            type="button"
            onClick={() => goTo('/admin')}
            className="
              block w-full text-left
              py-3 px-3
              rounded-xl
              text-xs text-gray-500
              hover:text-jalaramBlue
              hover:bg-blue-50/70
              transition-all duration-200
            "
          >
            Staff & Content Portal
          </button>

          {/* Mobile Action Buttons */}
          <div className="pt-4 space-y-3">

            <a
              href="/#book-appointment"
              onClick={bookAppointment}
              className="
                flex items-center justify-center
                w-full py-3.5
                bg-jalaramBlue
                text-white text-center font-bold
                rounded-xl
                shadow-[0_5px_15px_rgba(0,70,150,0.18)]
                hover:bg-jalaramBlue/90
                transition-all duration-300
              "
            >
              <CalendarDays size={17} className="mr-2" />
              Book Appointment Online
            </a>

            <a
              href="tel:+254726100462"
              className="
                flex items-center justify-center
                w-full py-3.5
                bg-jalaramRed
                text-white text-center font-bold
                rounded-xl
                shadow-[0_5px_15px_rgba(200,30,50,0.18)]
                hover:bg-red-700
                transition-all duration-300
              "
            >
              <Phone size={17} className="mr-2" />
              Call 24/7 Casualty: 0726 100 462
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
