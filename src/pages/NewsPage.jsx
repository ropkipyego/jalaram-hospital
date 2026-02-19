import React, { useState } from 'react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useEffect } from 'react'

const newsArticles = [
  
  {
    id: 2,
    title: "Extended Pediatrics Clinic Hours",
    date: "2024-09-05",
    excerpt: "Our pediatrics clinic now offers extended hours to better serve families with young children and infants.",
    content: `
      <p>In response to growing demand from families in our community, Jalaram Hospital is pleased to announce extended operating hours for our Pediatrics Clinic.</p>
      
      <p><strong>New Operating Hours:</strong></p>
      <ul>
        <li>Monday - Friday: 7:00 AM - 7:00 PM</li>
        <li>Saturday: 8:00 AM - 6:00 PM</li>
        <li>Sunday: Emergency services only</li>
      </ul>
      
      <p>These extended hours will make it easier for working parents to bring their children for routine check-ups, vaccinations, and medical consultations without having to take time off work.</p>
      
      <p>Our pediatric team, led by Dr. Mary Njeri, continues to provide comprehensive care for children from newborns to adolescents, including:</p>
      <ul>
        <li>Well-child check-ups and growth monitoring</li>
        <li>Vaccination programs</li>
        <li>Treatment of childhood illnesses</li>
        <li>Nutritional counseling</li>
        <li>Developmental assessments</li>
      </ul>
    `,
    category: "Service Update",
    image: "/assets/pediatrics.jpeg",
    author: "Dr. Mary Njeri",
    featured: false
  },
  {
    id: 3,
    title: "Cancer Screening Campaign",
    date: "2025-09-02",
    excerpt: "Join our community health screening program for early detection of Cancer.",
    content: `
      <p>Jalaram Hospital is launching a comprehensive community Cancer screening campaign aimed at early detection and prevention of Cancer diseases that affect our community.</p>
      
      <p><strong>Screening Services Include:</strong></p>
      <ul>
        <li>Breast Cancer screening</li>
        <li>Cervical cancer screening</li>
        <li> Via Villi</li>
        <li>PAP smear</li>
        <li>Prostate cancer</li>
      </ul>
      
      <p>The screening campaign will run every Saturday from 8:00 AM to 2:00 PM throughout the month of September. Community members can walk in without appointments.</p>
      
      <p><strong>Special Pricing:</strong></p>
      <p>Complete screening package: KSh 1,500 (Regular price: KSh 2,500)</p>
      
      <p>Early detection is key to managing chronic conditions effectively. Our medical team will provide immediate consultation and referrals for any concerning findings.</p>
      
      <p>For more information, contact our community health coordinator at +254 726100462.</p>
    `,
    category: "Community Health",
    image: "/assets/cancer.jpeg",
    author: "Community Health Team",
    featured: true
  },
  {
    id: 4,
    title: "New Orthopedics Specialist Joins Team",
    date: "2024-08-20",
    excerpt: "We welcome Dr. Sarah Kimani, an experienced orthopedic specialist, to our growing team of medical experts.",
    content: `
      <p>Jalaram Hospital is delighted to welcome Dr. Sarah Kimani to our orthopedics department. Dr. Kimani brings over 12 years of specialized experience in orthopedic surgery and sports medicine.</p>
      
      <p><strong>Dr. Kimani's Qualifications:</strong></p>
      <ul>
        <li>MBChB from University of Nairobi</li>
        <li>Master of Medicine in Orthopedic Surgery</li>
        <li>Fellowship in Sports Medicine</li>
        <li>Member of Kenya Orthopedic Association</li>
      </ul>
      
      <p><strong>Areas of Expertise:</strong></p>
      <ul>
        <li>Joint replacement surgery</li>
        <li>Sports injury treatment</li>
        <li>Fracture management</li>
        <li>Arthroscopic procedures</li>
        <li>Spine surgery</li>
      </ul>
      
      <p>Dr. Kimani will be available for consultations Monday through Friday from 9:00 AM to 5:00 PM. Emergency orthopedic cases will continue to be handled 24/7.</p>
      
      <p>"I'm excited to join the Jalaram Hospital team and contribute to providing excellent orthopedic care to the community," said Dr. Kimani.</p>
    `,
    category: "Staff Update",
    image: "/assets/orthopaedic.jpeg",
    author: "Hospital Administration",
    featured: false
  },
  {
  id: 5,
  title: "New Ultrasound Machine Boosts Diagnostic Accuracy",
  date: "2024-08-15",
  excerpt: "Our radiology department has introduced a new high-resolution ultrasound machine to improve diagnostic precision and patient comfort.",
  content: `
    <p>Jalaram Hospital is excited to announce the addition of a new state-of-the-art ultrasound machine in our radiology department. This advanced imaging equipment enhances our diagnostic capabilities and ensures clearer, faster, and more comfortable examinations for our patients.</p>

    <p><strong>Key Features of the New Ultrasound:</strong></p>
    <ul>
      <li>High-resolution imaging for improved diagnostic accuracy</li>
      <li>3D/4D scanning capabilities for obstetric and gynecological assessments</li>
      <li>Portable design for bedside and emergency use</li>
      <li>Reduced waiting times for patients</li>
    </ul>

    <p>According to <strong>Dr. Joseph Mwangi</strong>, Head of Radiology, “This new ultrasound technology helps us detect conditions earlier and with greater confidence. It also enhances patient comfort, particularly for expectant mothers and children.”</p>

    <p>The radiology unit is now open for appointments Monday through Saturday, 8:00 AM – 6:00 PM. For inquiries or bookings, contact us at <strong>+254 726100462</strong>.</p>
  `,
  category: "Equipment Update",
  image: "/assets/ultrasound.jpeg",

  author: "Radiology Department",
  featured: false
}

]

export default function NewsPage() {
  useEffect(() => {
    // Generic title for news page
    document.title = `Latest News | Jalaram Hospital`
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = 'Latest news and updates from Jalaram Hospital in Nakuru.'
  }, [])
  const [selectedArticle, setSelectedArticle] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Equipment Update', 'Service Update', 'Community Health', 'Staff Update', 'Public Health']
  
  const filteredArticles = selectedCategory === 'All' 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory)

  const featuredArticles = newsArticles.filter(article => article.featured)

  if (selectedArticle) {
    return (
      <div className="min-h-screen flex flex-col">
        <SkipNavigation />
        <TopBar />
        <Header />
        
        <main id="main-content" className="flex-grow">
          <article className="py-16">
            <div className="max-w-4xl mx-auto px-6">
              <button 
                onClick={() => setSelectedArticle(null)}
                className="flex items-center gap-2 text-jalaramBlue hover:text-jalaramRed transition-colors mb-8"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to News
              </button>

              <div className="mb-8">
                <span className="px-3 py-1 bg-jalaramBlue/10 text-jalaramBlue text-sm font-medium rounded-full">
                  {selectedArticle.category}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-jalaramBlue mb-4">{selectedArticle.title}</h1>
              
              <div className="flex items-center gap-4 text-gray-500 mb-8">
                <span>By {selectedArticle.author}</span>
                <span>•</span>
                <span>{new Date(selectedArticle.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>

              <img 
                src={selectedArticle.image} 
                alt={selectedArticle.title}
                className="w-full h-64 object-cover rounded-lg mb-8"
                onError={(e)=>{e.currentTarget.src='/assets/placeholder-600x400.png'}}
              />

              <div 
                className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
              />

              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="#book-appointment" 
                    className="inline-block px-8 py-3 bg-jalaramBlue text-white rounded-lg font-semibold hover:bg-jalaramBlue/90 transition-colors text-center"
                  >
                    Book Appointment
                  </a>
                  <a 
                    href="tel:+254726000462" 
                    className="inline-block px-8 py-3 border border-jalaramBlue text-jalaramBlue rounded-lg font-semibold hover:bg-jalaramBlue hover:text-white transition-colors text-center"
                  >
                    📞 Call Us
                  </a>
                </div>
              </div>
            </div>
          </article>
        </main>
        
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SkipNavigation />
      <TopBar />
      <Header />
      
      <main id="main-content" className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-jalaramBlue/10 to-jalaramRed/5 py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-jalaramBlue mb-4">News & Updates</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Stay informed about our latest services, equipment updates, and community health initiatives.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <section className="py-16">
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="text-2xl font-bold text-jalaramBlue mb-8">Featured News</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {featuredArticles.map((article) => (
                  <article key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer" onClick={() => setSelectedArticle(article)}>
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-48 object-cover"
                      onError={(e)=>{e.currentTarget.src='/assets/placeholder-600x400.png'}}
                    />
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="px-3 py-1 bg-jalaramRed/10 text-jalaramRed text-xs font-medium rounded-full">
                          Featured
                        </span>
                        <span className="px-3 py-1 bg-jalaramBlue/10 text-jalaramBlue text-xs font-medium rounded-full">
                          {article.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-jalaramBlue mb-3">{article.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{new Date(article.date).toLocaleDateString()}</span>
                        <button className="text-jalaramBlue font-medium text-sm hover:text-jalaramRed transition-colors">
                          Read more →
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Category Filter */}
        <section className="py-8 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-jalaramBlue text-white'
                      : 'bg-white text-gray-600 hover:bg-jalaramBlue/10 hover:text-jalaramBlue'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* All Articles */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-jalaramBlue mb-8">
              {selectedCategory === 'All' ? 'All News' : selectedCategory}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article key={article.id} className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 cursor-pointer" onClick={() => setSelectedArticle(article)}>
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover"
                    onError={(e)=>{e.currentTarget.src='/assets/placeholder-600x400.png'}}
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="px-3 py-1 bg-jalaramBlue/10 text-jalaramBlue text-xs font-medium rounded-full">
                        {article.category}
                      </span>
                      <span className="text-sm text-gray-500">{new Date(article.date).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-jalaramBlue mb-3">{article.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{article.excerpt}</p>
                    <button className="text-jalaramBlue font-medium text-sm hover:text-jalaramRed transition-colors">
                      Read more →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
