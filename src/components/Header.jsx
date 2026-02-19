import React, { useState, useEffect } from 'react'
import { navigateTo } from './Router'
import VirtualTour from './VirtualTour'

export default function Header(){
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showClinicsDropdown, setShowClinicsDropdown] = useState(false)
  const [showVirtualTour, setShowVirtualTour] = useState(false)
  const [dropdownTimeout, setDropdownTimeout] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const handleDropdownEnter = () => {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout)
      setDropdownTimeout(null)
    }
    setShowClinicsDropdown(true)
  }

  const handleDropdownLeave = () => {
    const timeout = setTimeout(() => {
      setShowClinicsDropdown(false)
    }, 300) // 300ms delay before closing
    setDropdownTimeout(timeout)
  }

  const clinics = [
    { name: 'Physician Clinic', path: '/physician-clinic', icon: '🩺' },
    { name: 'Pediatrics Clinic', path: '/pediatrics-clinic', icon: '👶' },
    { name: 'Surgery Clinic', path: '/surgery-clinic', icon: '🏥' },
    { name: 'Orthopedics Clinic', path: '/orthopedics-clinic', icon: '🦴' },
    { name: 'ENT Clinic', path: '/ent-clinic', icon: '👂' },
    { name: 'Gynecology & Obstetrics', path: '/gynecology-clinic', icon: '👩‍⚕️' },
    { name: 'Oncology Clinic', path: '/oncology-clinic', icon: '🎗️' },
    { name: 'Dental Clinic', path: '/dental-clinic', icon: '🦷' },
    { name: 'Radiology & Imaging', path: '/radiology-clinic', icon: '🔬' },
    { name: 'Laboratory & Diagnostics', path: '/laboratory-clinic', icon: '🧪' },
    { name: 'Emergency & Critical Care', path: '/emergency-clinic', icon: '🚨' },
    { name: 'Pharmacy Services', path: '/pharmacy-clinic', icon: '�' },
  ]

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/30 backdrop-blur-md shadow-lg py-2'
          : 'bg-white shadow-md py-4'
      }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          
          <img src="/assets/Logo-Final.png" alt="Jalaram Hospital Logo" className="w-16 h-16 sm:w-12 sm:h-12 lg:w-20 lg:h-20 object-contain" onError={(e)=>{e.currentTarget.src='/assets/Logo-Final.png'}}/>



          <div>
            <h1 className="text-lg sm:text-xl lg:text-3xl font-bold text-black">Jalaram Hospital</h1>
            <h1 className="text-lg lg:text-lg lg:text-lg font-normal text-jalaramBlue">Healing Hands, Caring hearts</h1>

          </div>
        </div>

        {/* Desktop Navigation */}
          <nav className="hidden lg:flex gap-6 items-center text-sm">
            <button onClick={() => navigateTo('/')} className="hover:text-jalaramBlue transition-colors">Home</button>
            <button onClick={() => navigateTo('/about')} className="hover:text-jalaramBlue transition-colors">About</button>

            {/* Clinics Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleDropdownLeave}
          >
            <button className="flex items-center gap-1 hover:text-jalaramBlue transition-colors">
              Our Clinics
              <svg className={`w-4 h-4 transition-transform ${showClinicsDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showClinicsDropdown && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {clinics.map((clinic) => (
                  <button
                    key={clinic.path}
                    onClick={() => {
                      navigateTo(clinic.path)
                      setShowClinicsDropdown(false)
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3"
                    >
                    <span className="text-lg">{clinic.icon}</span>
                    <span className="text-sm text-gray-700 hover:text-jalaramBlue">{clinic.name}</span>
                    </button>
                  ))}
                  </div>
                )}
                </div>

                <button onClick={() => navigateTo('/news')} className="hover:text-jalaramBlue transition-colors">News</button>
       
              
                <button onClick={() => navigateTo('/contact')} className="hover:text-jalaramBlue transition-colors">Contact</button>
                <a href="#book-appointment" className="px-4 py-2 rounded-md bg-jalaramBlue text-white text-sm hover:bg-jalaramBlue/90 transition-colors">Book Appointment</a>
               {/* <button

                onClick={() => setShowVirtualTour(true)}
                className="px-4 py-2 rounded-md bg-jalaramRed text-white text-sm hover:bg-jalaramRed/90 transition-colors"
                >
                🎥 Virtual Tour
                </button> 
                */}
        </nav>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-1 sm:gap-2">
          <a href="tel:0726100462" className="px-2 py-1 sm:px-3 sm:py-2 rounded-md bg-jalaramRed text-white text-xs hover:bg-jalaramRed/90 transition-colors">
            Call
          </a>
          <button
            onClick={toggleMobileMenu}
            className="p-2 rounded-md border border-gray-300 hover:border-jalaramBlue transition-colors"
            aria-label="Toggle mobile menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="px-4 sm:px-6 py-4 space-y-3">
            <button onClick={() => { navigateTo('/'); closeMobileMenu(); }} className="block py-3 text-gray-700 hover:text-jalaramBlue transition-colors w-full text-left font-medium">Home</button>
            <button onClick={() => { navigateTo('/about'); closeMobileMenu(); }} className="block py-3 text-gray-700 hover:text-jalaramBlue transition-colors w-full text-left font-medium">About</button>

            {/* Mobile Clinics Section */}
            <div className="py-2">
              <p className="text-sm text-gray-500 mb-2">Our Clinics:</p>
              <div className="grid grid-cols-1 gap-2 ml-4 max-h-64 overflow-y-auto">
                {clinics.map((clinic) => (
                  <button
                    key={clinic.path}
                    onClick={() => { navigateTo(clinic.path); closeMobileMenu(); }}
                    className="text-left py-2 text-sm text-gray-600 hover:text-jalaramBlue transition-colors flex items-center gap-2"
                  >
                    <span>{clinic.icon}</span>
                    <span>{clinic.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <a href="#departments" onClick={closeMobileMenu} className="block py-3 text-gray-700 hover:text-jalaramBlue transition-colors font-medium">All Services</a>
           {/*
            <a href="#book-appointment" onClick={closeMobileMenu} className="block py-3 bg-jalaramBlue text-white rounded-md text-center font-medium hover:bg-jalaramBlue/90 transition-colors">Book Appointment</a>
            <button
              onClick={() => { setShowVirtualTour(true); closeMobileMenu(); }}
              className="block w-full py-3 bg-jalaramRed text-white rounded-md text-center font-medium hover:bg-jalaramRed/90 transition-colors"
            >
              🎥 Virtual Tour
            </button>
*/}
            <button onClick={() => { navigateTo('/news'); closeMobileMenu(); }} className="block py-3 text-gray-700 hover:text-jalaramBlue transition-colors w-full text-left font-medium">News</button>
            <a href="#faq" onClick={closeMobileMenu} className="block py-3 text-gray-700 hover:text-jalaramBlue transition-colors font-medium">FAQ</a>
            <a href="#contact" onClick={closeMobileMenu} className="block py-3 text-gray-700 hover:text-jalaramBlue transition-colors font-medium">Contact</a>

            <div className="pt-3 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-2">Emergency Contact:</p>
              <a href="tel:0726100462" className="block w-full px-4 py-3 bg-jalaramRed text-white rounded-md text-center font-medium hover:bg-jalaramRed/90 transition-colors animate-phone-glow">
                📞 0726100462
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>

    {/* Virtual Tour Modal */}
    <VirtualTour
      isOpen={showVirtualTour}
      onClose={() => setShowVirtualTour(false)}
    />
  </>
  )
}
