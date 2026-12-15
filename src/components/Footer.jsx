import React from 'react'
import { Ambulance, Mail, MapPin, Phone } from 'lucide-react'
import { navigateTo } from './Router'

export default function Footer(){
  return (
    <footer className="bg-white text-jalaramBlack dark:bg-slate-900 dark:text-gray-300">

      <div className="max-w-9xl mx-auto px-8 py-12">
        <div className="grid md:grid-cols-4 gap-10">

          {/* Hospital Info */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/assets/Logo-Final.png" alt="Jalaram Hospital Logo" className="w-12 h-12 object-contain" onError={(e)=>{e.currentTarget.src='/assets/Logo-Final.png'}}/>
              <div>
                <h4 className="font-bold text-lg">Jalaram</h4>
                <p className="text-xs text-black-300">Saint Christopher Hospital</p>

              </div>
            </div>
            <p className="text-sm text-black-300 mb-4 max-w-md">
              Providing comprehensive healthcare services with modern technology, expert specialists, and compassionate care. Operating as Jalaram Hospital Hospital — your trusted healthcare partner in Nakuru.
            </p>
            <div className="text-sm text-black
          -300">
              <p className="mb-1 flex items-center gap-2"><MapPin size={15} aria-hidden="true" /> Nakuru-Nairobi Highway, Hyrax, Nakuru, Kenya</p>
              <p className="mb-1 flex items-center gap-2"><Phone size={15} aria-hidden="true" /><a href="tel:+254726100462" className="hover:text-white font-medium">+254 726 100 462</a></p>
              <p className="mb-1 flex items-center gap-2"><Mail size={15} aria-hidden="true" /><a href="mailto:info@jalaram.co.ke" className="hover:text-white">info@jalaram.co.ke</a></p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-semibold mb-4 text-jalaramBlue">Quick Links</h5>
            <ul className="space-y-2 text-sm text-black-300">
              <li><button onClick={() => navigateTo('/')} className="hover:text-jalaramRed transition-colors text-left">Home</button></li>
              <li><button onClick={() => navigateTo('/about')} className="hover:text-jalaramRed transition-colors text-left">About Us</button></li>
              <li><button onClick={() => navigateTo('/doctors')} className="hover:text-jalaramRed transition-colors text-left text-yellow-400 font-medium">Meet Our Doctors</button></li>
              <li><button onClick={() => navigateTo('/insurance')} className="hover:text-jalaramRed transition-colors text-left text-emerald-400 font-medium">Insurance & SHA</button></li>
              <li><button onClick={() => navigateTo('/news')} className="hover:text-jalaramRed transition-colors text-left">News & Health Blog</button></li>
              <li><button onClick={() => navigateTo('/careers')} className="hover:text-jalaramRed transition-colors text-left">Careers</button></li>
              <li><button onClick={() => navigateTo('/contact')} className="hover:text-jalaramRed transition-colors text-left">Contact Us</button></li>
            </ul>
          </div>

        {/* Services */}
          <div>
            <h5 className="font-semibold mb-4">Our Services</h5>
            <ul className="space-y-2 text-sm text-black-300">
              <li><button onClick={() => navigateTo('/physician-clinic')} className="hover:text-jalaramRed transition-colors text-left">Physician Clinic</button></li>
              <li><button onClick={() => navigateTo('/pediatrics-clinic')} className="hover:text-jalaramRed transition-colors text-left">Pediatrics</button></li>
              <li><button onClick={() => navigateTo('/surgery-clinic')} className="hover:text-jalaramRed transition-colors text-left">Surgery</button></li>
              <li><button onClick={() => navigateTo('/orthopedics-clinic')} className="hover:text-jalaramRed transition-colors text-left">Orthopedics</button></li>
              <li><button onClick={() => navigateTo('/ent-clinic')} className="hover:text-jalaramRed transition-colors text-left">ENT</button></li>
              <li><button onClick={() => navigateTo('/gynecology-clinic')} className="hover:text-jalaramRed transition-colors text-left">Gynecology & Obstetrics</button></li>
              <li><button onClick={() => navigateTo('/radiology-clinic')} className="hover:text-jalaramRed transition-colors text-left">Radiology & Imaging</button></li>
              <li><button onClick={() => navigateTo('/laboratory-clinic')} className="hover:text-jalaramRed transition-colors text-left">Laboratory</button></li>
              <li><button onClick={() => navigateTo('/emergency-clinic')} className="hover:text-jalaramRed transition-colors text-left">Emergency & Critical Care</button></li>
              <li><button onClick={() => navigateTo('/pharmacy-clinic')} className="hover:text-jalaramRed transition-colors text-left">Pharmacy</button></li>
            </ul>
          </div>
          

          
            {/* Office Hours */}

        <div className="md:col-span-1">
          <div>
            <h6 className="font-semibold mb-2">Office Hours</h6>
            <p className="text-sm text-gray-300">Monday - Saturday: 8:00 AM - 5:00 PM</p>
            <p className="text-sm text-gray-300">Emergency Services: 24/7</p>
          </div>
          




          {/* Social Media & Location */}
          <div>
            <h5 className="font-semibold mb-4">Connect With Us</h5>
            <div className="space-y-3">
              {/* Social Media Links */}
              <div className="flex gap-5">
                <a
                  href="https://www.facebook.com/Jalaram.kenya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                  aria-label="Follow us on Facebook"
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@jalaram_st.christopher?_r=1&_t=ZS-91MTiD4qEp2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                  aria-label="Follow us on TikTok"
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
                <a
                                  href="https://www.linkedin.com/company/jalaram-st-christopher-specialized-cure/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors"
                  aria-label="Connect with us on LinkedIn"
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@Jalaram_St.christopher"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                  aria-label="Subscribe to us on YouTube"
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 25 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/jalaram_st.christopher?igsh=ZmRhenZramx4dTkw&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors"
                  aria-label="Follow us on Instagram"
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

              </div>

              {/* Google Maps */}
              <div className="mt-4">
                <h6 className="font-medium mb-2 text-sm">Find Us On Google Maps</h6>
                <div className="rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7689000989135!2d36.10060214996339!3d-0.2851766494162691!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1829932ca9ba401f%3A0xe28bff3b81c93921!2sJalaram%20St.%20Christopher%20Specialized%20Cure%20Hospital!5e0!3m2!1sen!2ske!4v1758829871022!5m2!1sen!2ske"
                    width="100%"
                    height="150"
                    style={{border:0}}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Jalaram Hospital Location"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-slate-700 mt-10 pt-6 text-center">
        <p className="text-sm text-black-400">
          © {new Date().getFullYear()} Jalaram Hospital Saint Christopher Hospital. All rights reserved.
        </p>
        <p className="text-xs text-black-400 mt-1">
          Registered Hospital in Nakuru, Kenya • Emergency: <a href="tel:+254726100462" className="text-jalaramRed hover:underline">+254 726 100 462</a>
        </p>
      </div>
      </div>
    </footer>
  )
}
