import React, { useState, useEffect } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Wanjiku',
    location: 'Nakuru',
    service: 'Pediatrics',
    text: 'The pediatric team at Jalaram Hospital provided exceptional care for my daughter. The doctors were patient, thorough, and made her feel comfortable throughout the treatment.',
    rating: 5,
    date: '2024-01-15'
  },
  {
    id: 2,
    name: 'John Kamau',
    location: 'Naivasha',
    service: 'Surgery',
    text: 'I had my appendix surgery here and the experience was outstanding. The surgical team was professional, and the recovery process was smooth thanks to their excellent post-operative care.',
    rating: 5,
    date: '2024-01-20'
  },
  {
    id: 3,
    name: 'Mary Njeri',
    location: 'Nakuru',
    service: 'Gynecology',
    text: 'The gynecology department provided compassionate care during my pregnancy. The doctors were knowledgeable and supportive throughout my journey to motherhood.',
    rating: 5,
    date: '2024-02-01'
  },
  {
    id: 4,
    name: 'David Kiprop',
    location: 'Eldoret',
    service: 'Orthopedics',
    text: 'After my sports injury, the orthopedic team helped me get back on my feet. Their treatment plan was comprehensive and the physiotherapy support was excellent.',
    rating: 4,
    date: '2024-02-10'
  },
  {
    id: 5,
    name: 'Grace Akinyi',
    location: 'Nakuru',
    service: 'Physician Clinic',
    text: 'Managing my diabetes has become much easier with the support from Jalaram Hospital. The doctors provide personalized care and regular monitoring.',
    rating: 5,
    date: '2024-02-15'
  },
  {
    id: 6,
    name: 'Peter Mwangi',
    location: 'Narok',
    service: 'ENT',
    text: 'The ENT specialist resolved my chronic sinus issues effectively. The treatment was professional and the follow-up care was thorough.',
    rating: 4,
    date: '2024-02-20'
  }
]

const StarRating = ({ rating }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialsSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-advance slides
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(testimonials.length / 2))
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(testimonials.length / 2))
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(testimonials.length / 2)) % Math.ceil(testimonials.length / 2))
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const testimonialsPerSlide = 2
  const totalSlides = Math.ceil(testimonials.length / testimonialsPerSlide)
  const startIndex = currentSlide * testimonialsPerSlide
  const currentTestimonials = testimonials.slice(startIndex, startIndex + testimonialsPerSlide)

  return (
    <section className="py-16 bg-gradient-to-r from-jalaramBlue/5 to-jalaramRed/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-jalaramBlue">What Our Patients Say</h2>
          <p className="mt-4 text-lg text-gray-600">Real experiences from patients who trust us with their healthcare needs.</p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative">
          <div className="grid md:grid-cols-2 gap-8 min-h-[300px]">
            {currentTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-jalaramBlue">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                    <p className="text-xs text-jalaramRed font-medium">{testimonial.service}</p>
                  </div>
                  <StarRating rating={testimonial.rating} />
                </div>
                
                <blockquote className="text-gray-700 italic mb-4 leading-relaxed">
                  "{testimonial.text}"
                </blockquote>
                
                <div className="text-xs text-gray-400">
                  {new Date(testimonial.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white/90 hover:bg-white text-jalaramBlue p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="Previous testimonials"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white/90 hover:bg-white text-jalaramBlue p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="Next testimonials"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Slide Indicators */}
        {totalSlides > 1 && (
          <div className="flex justify-center mt-8 gap-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-jalaramBlue scale-125' 
                    : 'bg-gray-300 hover:bg-jalaramBlue/50'
                }`}
                aria-label={`Go to testimonial slide ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Auto-play Control */}
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-sm text-gray-500 hover:text-jalaramBlue transition-colors flex items-center gap-2"
            aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
          >
            {isAutoPlaying ? (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                </svg>
                Auto-playing
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                Paused
              </>
            )}
          </button>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Ready to experience exceptional healthcare?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#book-appointment" 
              className="inline-block px-8 py-3 bg-jalaramBlue text-white rounded-lg font-semibold hover:bg-jalaramBlue/90 transition-colors"
            >
              Book Your Appointment
            </a>
            <a 
              href="#contact" 
              className="inline-block px-8 py-3 border border-jalaramBlue text-jalaramBlue rounded-lg font-semibold hover:bg-jalaramBlue hover:text-white transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
