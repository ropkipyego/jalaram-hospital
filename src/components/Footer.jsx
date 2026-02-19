import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-jalaramBlack text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">

          {/* Hospital Info */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/assets/logo.png" alt="Jalaram Hospital Logo" className="w-10 h-10 object-contain" onError={(e)=>{e.currentTarget.src='/assets/logo-placeholder.png'}}/>
              <div>
                <h4 className="font-bold text-lg">Jalaram Hospital</h4>
                <p className="text-sm text-gray-300">Saint Christopher Specialized Cure Hospital</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 mb-4 max-w-md">
              Providing comprehensive healthcare services with modern technology, expert specialists, and compassionate care. Your trusted healthcare partner in Nakuru.
            </p>
            <div className="text-sm text-gray-300">
              <p className="mb-1">📍 Nakuru-Nairobi Highway, Hyrax, Nakuru</p>
              <p className="mb-1">📞 <a href="tel:+254726100462" className="hover:text-white">+254 726100462</a></p>
              <p className="mb-1">✉️ <a href="mailto:info@jalaram.co.ke" className="hover:text-white">info@jalaram.co.ke</a></p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#departments" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="font-semibold mb-4">Our Services</h5>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Physician Clinic</li>
              <li>Pediatrics</li>
              <li>Surgery</li>
              <li>Orthopedics</li>
              <li>ENT</li>
              <li>Gynecology & Obstetrics</li>
              <li>Endoscopy</li>
              <li>Laboratory</li>
            </ul>
          </div>

          {/* Social Media & Location */}
          <div>
            <h5 className="font-semibold mb-4">Connect With Us</h5>
            <div className="space-y-3">
              {/* Social Media Links */}
              <div className="flex gap-3">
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
                  href="https://www.tiktok.com/@jalarammedical0?_t=ZM-901r3GaHed2&_r=1"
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
              </div>

              {/* Google Maps */}
              <div className="mt-4">
                <h6 className="font-medium mb-2 text-sm">Find Us</h6>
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

        {/* Emergency Banner */}
        <div className="mt-8 p-4 bg-jalaramRed rounded-lg text-center">
          <h5 className="font-semibold mb-2">24-Hour Emergency Services</h5>
          <p className="text-sm mb-2">Emergency and walk-in services available round the clock</p>
          <a href="tel:+254726000462" className="inline-block px-6 py-2 bg-white text-jalaramRed rounded-md font-semibold hover:bg-gray-100 transition-colors">
            Call Emergency: +254 726100462
          </a>
        </div>

        {/* Office Hours */}
        <div className="mt-8 pt-8 border-t border-gray-700 grid md:grid-cols-2 gap-4 items-center">
          <div>
            <h6 className="font-semibold mb-2">Office Hours</h6>
            <p className="text-sm text-gray-300">Monday - Saturday: 8:00 AM - 5:00 PM</p>
            <p className="text-sm text-gray-300">Emergency Services: 24/7</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-400">
              © 2024 Jalaram Hospital. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
