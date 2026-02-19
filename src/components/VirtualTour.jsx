import React, { useState } from 'react'

export default function VirtualTour({ isOpen, onClose }) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-jalaramBlue">Virtual Hospital Tour</h2>
            <p className="text-gray-600 mt-1">Explore Jalaram Hospital from the comfort of your home</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Video Content */}
        <div className="p-6">
          <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-6">
            {!isVideoLoaded ? (
              <div className="text-center">
                <div className="text-6xl mb-4">🎥</div>
                <h3 className="text-xl font-semibold text-jalaramBlue mb-2">Interactive Video Tour</h3>
                <p className="text-gray-600 mb-4">
                  Experience a 360° virtual walkthrough of our modern facilities
                </p>
                <button
                  onClick={() => setIsVideoLoaded(true)}
                  className="px-6 py-3 bg-jalaramBlue text-white rounded-lg hover:bg-jalaramBlue/90 transition-colors"
                >
                  Start Virtual Tour
                </button>
              </div>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-jalaramBlue/10 to-jalaramRed/10 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin w-12 h-12 border-4 border-jalaramBlue border-t-transparent rounded-full mb-4 mx-auto"></div>
                  <p className="text-jalaramBlue font-medium">Loading Interactive Tour...</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Interactive 360° video will be integrated here
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Tour Features */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">🏥</div>
              <h4 className="font-semibold text-jalaramBlue mb-1">Modern Facilities</h4>
              <p className="text-sm text-gray-600">State-of-the-art medical equipment and comfortable patient areas</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">🔄</div>
              <h4 className="font-semibold text-jalaramBlue mb-1">360° Experience</h4>
              <p className="text-sm text-gray-600">Interactive walkthrough of all departments and clinics</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">📱</div>
              <h4 className="font-semibold text-jalaramBlue mb-1">Mobile Friendly</h4>
              <p className="text-sm text-gray-600">Optimized for all devices including smartphones and tablets</p>
            </div>
          </div>

          {/* Tour Sections */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-jalaramBlue mb-4">Tour Highlights</h3>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg">
                <div className="text-xl">🏥</div>
                <div>
                  <p className="font-medium text-gray-800">Reception & Waiting Areas</p>
                  <p className="text-sm text-gray-600">Comfortable and welcoming entrance</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg">
                <div className="text-xl">🩺</div>
                <div>
                  <p className="font-medium text-gray-800">Consultation Rooms</p>
                  <p className="text-sm text-gray-600">Private and well-equipped examination rooms</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg">
                <div className="text-xl">🏥</div>
                <div>
                  <p className="font-medium text-gray-800">Operating Theatres</p>
                  <p className="text-sm text-gray-600">Modern sterile surgical facilities</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg">
                <div className="text-xl">🧪</div>
                <div>
                  <p className="font-medium text-gray-800">Laboratory & Imaging</p>
                  <p className="text-sm text-gray-600">Advanced diagnostic equipment</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg">
                <div className="text-xl">👶</div>
                <div>
                  <p className="font-medium text-gray-800">Pediatrics Ward</p>
                  <p className="text-sm text-gray-600">Child-friendly treatment areas</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg">
                <div className="text-xl">🚨</div>
                <div>
                  <p className="font-medium text-gray-800">Emergency Department</p>
                  <p className="text-sm text-gray-600">24/7 emergency care facilities</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center pt-4 border-t border-gray-200">
            <p className="text-gray-600 mb-4">Ready to experience our quality healthcare in person?</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#book-appointment"
                className="px-6 py-3 bg-jalaramBlue text-white rounded-lg hover:bg-jalaramBlue/90 transition-colors"
                onClick={onClose}
              >
                Book Your Appointment
              </a>
              <a
                href="tel:0726100462"
                className="px-6 py-3 border border-jalaramBlue text-jalaramBlue rounded-lg hover:bg-jalaramBlue hover:text-white transition-colors"
              >
                📞 Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
