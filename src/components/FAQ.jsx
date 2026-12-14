import React, { useState } from 'react'
import { Search } from 'lucide-react'

const faqs = [
  {
    id: 1,
    question: "What are your operating hours?",
    answer: "Our regular office hours are Monday to Saturday, 8:00 AM to 5:00 PM. However, we provide 24-hour emergency services and accept walk-ins at any time."
  },
  {
    id: 2,
    question: "Do I need an appointment for consultation?",
    answer: "While appointments are recommended for routine consultations, we also accept walk-in patients. For specialized services like endoscopy or surgery consultations, we recommend booking an appointment in advance."
  },
  {
    id: 3,
    question: "What insurance plans do you accept?",
    answer: "We work with most major insurance providers in Kenya. Please contact us at +254 726100462 or visit our reception to verify your specific insurance coverage."
  },
  {
    id: 4,
    question: "Do you provide emergency services?",
    answer: "Yes, we provide 24-hour emergency services with experienced clinicians and modern equipment. Our emergency department is always ready to handle urgent medical situations."
  },
  {
    id: 5,
    question: "What services are available for children?",
    answer: "Our Pediatrics Clinic offers comprehensive care for newborns and children including vaccinations, growth monitoring, nutrition guidance, and treatment of childhood illnesses."
  },
  {
    id: 6,
    question: "How can I book an appointment?",
    answer: "You can book an appointment by calling us at +254 726100462, emailing info@jalaram.co.ke, or visiting our hospital in person. We also accept walk-in patients."
  },
  {
    id: 7,
    question: "What laboratory services do you offer?",
    answer: "Our pathology and laboratory department offers comprehensive diagnostic tests including blood work, urine analysis, imaging services, and specialized diagnostic procedures."
  },
  {
    id: 8,
    question: "Do you have parking facilities?",
    answer: "Yes, we have adequate parking facilities available for patients and visitors at our location on Nakuru-Nairobi Highway, Hyrax."
  }
]

export default function FAQ() {
  const [openFAQ, setOpenFAQ] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id)
  }

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <section id="faq" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-jalaramBlue">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-gray-600">Find answers to common questions about our services, appointments, and facilities.</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-jalaramBlue focus:border-transparent"
            />
            <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {searchTerm && (
            <p className="text-center text-sm text-gray-500 mt-2">
              {filteredFAQs.length} result{filteredFAQs.length !== 1 ? 's' : ''} found for "{searchTerm}"
            </p>
          )}
        </div>

        <div className="space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq) => (
            <div key={faq.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={openFAQ === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
                id={`faq-question-${faq.id}`}
              >
                <h3 className="font-semibold text-jalaramBlue pr-4">{faq.question}</h3>
                <svg
                  className={`w-5 h-5 text-jalaramBlue transition-transform duration-200 ${
                    openFAQ === faq.id ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openFAQ === faq.id && (
                <div
                  className="px-6 pb-4"
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${faq.id}`}
                >
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Search className="w-10 h-10 mb-4 text-jalaramBlue" aria-hidden="true" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No FAQs found</h3>
            <p className="text-gray-500">Try searching with different keywords or browse all questions below.</p>
            <button
              onClick={() => setSearchTerm('')}
              className="mt-4 px-4 py-2 bg-jalaramBlue text-white rounded-md hover:bg-jalaramBlue/90 transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}
        </div>

        <div className="text-center mt-12 p-6 bg-white rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold text-jalaramBlue mb-4">Still have questions?</h3>
          <p className="text-gray-600 mb-6">Our friendly staff is here to help you with any additional questions or concerns.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+254726100462" 
              className="px-6 py-3 bg-jalaramRed text-white rounded-md hover:bg-jalaramRed/90 transition-colors font-medium"
            >
              Call Us: +254 726100462
            </a>
            <a 
              href="mailto:info@jalaram.co.ke" 
              className="px-6 py-3 border border-jalaramBlue text-jalaramBlue rounded-md hover:bg-jalaramBlue hover:text-white transition-colors font-medium"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
