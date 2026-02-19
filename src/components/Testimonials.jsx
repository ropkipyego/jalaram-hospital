import React, { useState, useEffect } from 'react'

const testimonials = [
  {
    id: 1,
    name: "Mary Wanjiku",
    location: "Nakuru",
    service: "Pediatrics Clinic",
    rating: 5,
    text: "The pediatrics team at Jalaram Hospital provided excellent care for my newborn. The staff was professional, caring, and took time to explain everything. Highly recommended for families.",
    date: "2024-08-15"
  },
  {
    id: 2,
    name: "John Kamau",
    location: "Hyrax",
    service: "Emergency Services",
    rating: 5,
    text: "I had a medical emergency late at night and the 24-hour emergency service was outstanding. The doctors were quick to respond and provided excellent care. Thank you Jalaram Hospital!",
    date: "2024-08-28"
  },
  {
    id: 3,
    name: "Grace Achieng",
    location: "Nakuru",
    service: "Physician Clinic",
    rating: 5,
    text: "Dr. at the physician clinic helped me manage my diabetes effectively. The follow-up care and guidance on lifestyle changes have made a significant difference in my health.",
    date: "2024-09-02"
  },
  {
    id: 4,
    name: "Peter Mwangi",
    location: "Naivasha",
    service: "Orthopedics",
    rating: 5,
    text: "After my sports injury, the orthopedics team provided excellent treatment and physiotherapy guidance. I'm back to playing football thanks to their professional care.",
    date: "2024-08-20"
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

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-jalaramBlue">What Our Patients Say</h2>
          <p className="mt-4 text-lg text-gray-600">Real experiences from patients who trust us with their healthcare needs.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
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

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 p-6 bg-jalaramBlue/5 rounded-xl">
            <div className="text-3xl">⭐</div>
            <div>
              <p className="font-semibold text-jalaramBlue">Excellent Patient Care</p>
              <p className="text-sm text-gray-600">Join hundreds of satisfied patients who trust Jalaram Hospital</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
