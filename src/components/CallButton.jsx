import React, { useState } from 'react'
import { trackPhoneCall } from '../services/gtmService'

export default function CallButton() {
  const [isHovered, setIsHovered] = useState(false)
  const phoneNumber = '0726100462' // Jalaram Hospital phone number

  const handleCall = () => {
    // Track the call button click in GTM/GA4
    trackPhoneCall({
      page_location: window.location.href,
      page_title: document.title
    })
    
    window.location.href = `tel:+254726100462`
  }

  return (
    <div className="fixed bottom-6 right-24 z-50">
      <button
        onClick={handleCall}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="bg-jalaramRed hover:bg-red-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 group relative"
        title="Call Jalaram Hospital"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        
        {/* Pulse animation */}
        <div className="absolute inset-0 rounded-full bg-jalaramRed animate-ping opacity-20"></div>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="font-semibold">Call Now</div>
          <div className="text-xs">{phoneNumber}</div>
        </span>
      </button>
    </div>
  )
}
