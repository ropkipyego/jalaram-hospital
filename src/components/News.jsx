import React from 'react'
import { navigateTo } from './Router'

const newsItems = [
 
  {
    id: 2,
    title: "Extended Pediatrics Clinic Hours",
    date: "2024-09-05",
    excerpt: "Our pediatrics clinic now offers extended hours to better serve families with young children and infants.",
    category: "Service Update",
    image: "/assets/pediatrics.jpeg"
  },
  {
    id: 3,
    title: "Cancer Screening Campaign",
    date: "2024-08-28",
    excerpt: "Join our community health screening program for early detection of Cancer and other chronic conditions.",
    category: "Community Health",
    image: "/assets/cancer.jpeg"
  },
  {
    id: 4,
    title: "New Orthopedics Specialist Joins Team",
    date: "2024-08-20",
    excerpt: "We welcome Dr. Sarah Kimani, an experienced orthopedic specialist, to our growing team of medical experts.",
    category: "Staff Update",
    image: "/assets/orthopaedic.jpeg"
  }
]

export default function News() {
  return (
    <section id="news" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-jalaramBlue">Latest News & Updates</h2>
          <p className="mt-4 text-lg text-gray-600">Stay informed about our latest services, equipment updates, and community health initiatives.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {newsItems.map((item) => (
            <article key={item.id} className="bg-gray-50 rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-48 object-cover"
                onError={(e)=>{e.currentTarget.src='/assets/placeholder-600x400.png'}}
              />
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="px-3 py-1 bg-jalaramBlue/10 text-jalaramBlue text-xs font-medium rounded-full">
                    {item.category}
                  </span>
                  <span className="text-sm text-gray-500">{new Date(item.date).toLocaleDateString()}</span>
                </div>
                <h3 className="text-xl font-semibold text-jalaramBlue mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.excerpt}</p>
                <button
                  onClick={() => navigateTo('/news')}
                  className="mt-4 text-jalaramBlue font-medium text-sm hover:text-jalaramRed transition-colors"
                >
                  Read more →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => navigateTo('/news')}
            className="px-8 py-3 bg-jalaramBlue text-white rounded-md hover:bg-jalaramBlue/90 transition-colors font-medium"
          >
            View All News
          </button>
        </div>
      </div>
    </section>
  )
}
