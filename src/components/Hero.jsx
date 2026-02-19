import React, { useState, useEffect } from 'react'

const slides = [
  {
    id: 1,
    type: 'welcome',
    backgroundImage: '/assets/clinic.jpg',
    title: 'Expert Healthcare with Modern Technology',
    subtitle: 'Jalaram Hospital - Saint Christopher Specialized Cure Hospital',
    description: 'Comprehensive medical care from general medicine to specialized services — physician clinic, pediatrics, surgery, orthopedics, ENT, gynecology, endoscopy, pathology and more.',
    primaryButton: { text: 'Book Appointment', href: '#book-appointment' },
    secondaryButton: { text: 'Our Services', href: '#departments' },
    features: [
      { icon: '🏥', text: 'Expert Specialists' },
      { icon: '⚡', text: 'Modern Technology' },
      { icon: '❤️', text: 'Patient-Centered Care' }
    ]
  },
  {
    id: 2,
    type: 'emergency',
    backgroundImage: '/assets/surgery.jpg',
    title: '24-Hour Emergency Services',
    subtitle: 'Always Here When You Need Us Most',
    description: 'Round-the-clock emergency care with experienced clinicians, modern equipment, and immediate response. Walk-ins welcome for urgent medical situations.',
    primaryButton: { text: 'Call Emergency: 0726100462', href: 'tel:0726100462' },
    secondaryButton: { text: 'Emergency Info', href: '#contact' },
    features: [
      { icon: '🚨', text: '24/7 Emergency' },
      { icon: '🚑', text: 'Immediate Response' },
      { icon: '👨‍⚕️', text: 'Expert Emergency Team' }
    ]
  }
]

export default function Hero(){
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-advance slides
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 10000) // Change slide every 10 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false) // Stop auto-play when user manually navigates
    setTimeout(() => setIsAutoPlaying(true), 20000) // Resume auto-play after 20 seconds

  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 100000)
  }

  const current = slides[currentSlide]

  return (
    <section id="home" className="relative h-screen min-h-[500px] sm:min-h-[600px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={current.backgroundImage}
          alt={current.title}
          className="w-full h-full object-cover transition-all duration-1500 ease-in-out"
          onError={(e)=>{e.currentTarget.src='/assets/font image.jpeg'}}
        />
        <div className={`absolute inset-0 transition-all duration-1500 ${
          current.type === 'emergency'
            ? 'bg-gradient-to-r from-white/40 to-white/20'
            : 'bg-gradient-to-r from-white/40 to-white/20'
        }`}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
          <div className="max-w-4xl">
            {/* Slide Content */}
            <div className="text-Jalaramblue animate-fadeInUp">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-3 sm:mb-4">
                {current.title}
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl font-medium mb-4 sm:mb-6 opacity-90">
                {current.subtitle}
              </h2>
              <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90 max-w-3xl leading-relaxed">
                {current.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
                <a
                  href={current.primaryButton.href}
                  className={`inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
                    current.type === 'emergency'
                      ? 'bg-jalaramRed text-white hover:bg-jalaramRed/90'
                      : 'bg-white text-jalaramBlue hover:bg-gray-100'
                  }`}
                >
                  {current.type === 'emergency' && <span className="mr-2">📞</span>}
                  <span className="text-center">{current.primaryButton.text}</span>
                </a>
                <a
                  href={current.secondaryButton.href}
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 border-2 border-white text-white rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 hover:bg-white hover:text-jalaramBlue"
                >
                  {current.secondaryButton.text}
                </a>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-3 sm:gap-4 lg:gap-6">
                {current.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 sm:gap-3 bg-white/20 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2">
                    <span className="text-lg sm:text-xl lg:text-2xl">{feature.icon}</span>
                    <span className="font-medium text-sm sm:text-base">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center gap-4">
          {/* Slide Indicators */}
          <div className="flex gap-2 sm:gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-white scale-125'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Arrow Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Auto-play Indicator */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
          aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
        >
          {isAutoPlaying ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
        </button>
      </div>
    </section>
  )
}
