import React, { useState, useEffect } from 'react'
import { ArrowLeft, Pencil, CalendarDays, Clock, CalendarCheck, PhoneCall, Search, Newspaper, PencilLine } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { navigateTo } from '../components/Router'
import blogService from '../services/blogService'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export default function NewsPage() {
  const [articles, setArticles] = useState([])
  const [selectedArticle, setSelectedArticle] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    document.title = 'Hospital News & Health Articles | Jalaram Hospital Nakuru'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = 'Official health updates, clinical announcements, medical articles, and community healthcare initiatives from Jalaram Hospital in Nakuru, Kenya.'

    // Load articles from service
    const loadData = async () => {
      if (API_BASE) {
        const response = await fetch(`${API_BASE}/api/news`)
        const result = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(result.message || 'Unable to load news.')
        setArticles((result.articles || []).map((article) => ({
          ...article,
          image: article.image_url,
          author: article.author_name,
          date: article.published_at,
          readTime: '3 min read',
          content: ''
        })))
        return
      }
      setArticles(blogService.getPublishedArticles())
    }
    loadData().catch((error) => console.error('Unable to load news:', error))

    if (API_BASE) return undefined
    const unsubscribe = blogService.subscribe(() => { loadData().catch((error) => console.error(error)) })
    return () => unsubscribe()
  }, [])

  const openArticle = async (article) => {
    if (!API_BASE || !article.slug) { setSelectedArticle(article); return }
    try {
      const response = await fetch(`${API_BASE}/api/news/${encodeURIComponent(article.slug)}`)
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.message || 'Unable to open article.')
      const item = result.article
      setSelectedArticle({ ...item, image: item.image_url || '/assets/hospital-about-hero.jpg', author: item.author_name || 'Jalaram Hospital', excerpt: item.excerpt || '', date: item.published_at, readTime: '3 min read' })
    } catch (error) {
      console.error('Unable to open article:', error)
      setSelectedArticle(article)
    }
  }

  const categories = ['All', ...new Set(articles.map((article) => article.category).filter(Boolean))]

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
    const matchesSearch = searchQuery === '' || 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.author.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredArticles = articles.filter(article => article.featured)

  // Single Article View
  if (selectedArticle) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <SkipNavigation />
        <TopBar />
        <Header />
        
        <main id="main-content" className="flex-grow py-12">
          <article className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
              <button 
                onClick={() => setSelectedArticle(null)}
                className="inline-flex items-center gap-2 text-jalaramBlue hover:text-jalaramRed font-semibold transition-colors"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                Back to All Articles
              </button>
              <button
                onClick={() => navigateTo('/admin')}
                className="text-xs bg-slate-100 hover:bg-jalaramBlue hover:text-white px-3 py-1.5 rounded-md font-medium text-gray-700 transition-colors"
              >
                <><Pencil className="w-3.5 h-3.5 inline mr-1" aria-hidden="true" />Edit or Add Articles</>
              </button>
            </div>

            <div className="mb-4">
              <span className="px-3.5 py-1.5 bg-jalaramBlue/10 text-jalaramBlue text-xs font-bold rounded-full uppercase tracking-wider">
                {selectedArticle.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              {selectedArticle.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-8 p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-jalaramBlue text-white flex items-center justify-center font-bold text-xs">
                  {selectedArticle.author.charAt(0)}
                </span>
                <span className="font-medium text-gray-900">{selectedArticle.author}</span>
              </div>
              <span>•</span>
              <span><CalendarDays className="w-4 h-4 inline" aria-hidden="true" /> {new Date(selectedArticle.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
              {selectedArticle.readTime && (
                <>
                  <span>•</span>
                  <span><><Clock className="w-4 h-4 inline" aria-hidden="true" /> {selectedArticle.readTime}</></span>
                </>
              )}
            </div>

            <div className="rounded-2xl overflow-hidden mb-10 shadow-lg border border-gray-100">
              <img 
                src={selectedArticle.image} 
                alt={selectedArticle.title}
                className="w-full h-80 sm:h-96 object-cover"
                onError={(e)=>{e.currentTarget.src='/assets/hospital-about-hero.jpg'}}
              />
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg max-w-none text-gray-800 leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
            />

            {/* Action Bar */}
            <div className="mt-14 pt-8 border-t border-gray-200">
              <div className="bg-gradient-to-r from-jalaramBlue/5 to-jalaramRed/5 p-8 rounded-2xl text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Need Expert Medical Care in Nakuru?</h3>
                <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                  Our specialist doctors and 24-hour emergency department are ready to assist you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="#book-appointment" 
                    onClick={() => navigateTo('/#book-appointment')}
                    className="inline-block px-8 py-3.5 bg-jalaramBlue text-white rounded-lg font-semibold hover:bg-jalaramBlue/90 transition-all shadow-md text-center"
                  >
                    <><CalendarCheck className="w-4 h-4 inline mr-2" aria-hidden="true" />Book Appointment Online</>
                  </a>
                  <a 
                    href="tel:+254726100462" 
                    className="inline-block px-8 py-3.5 bg-jalaramRed text-white rounded-lg font-semibold hover:bg-red-700 transition-all shadow-md text-center"
                  >
                    <><PhoneCall className="w-4 h-4 inline mr-2" aria-hidden="true" />Call: +254 726 100 462</>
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

  // Articles List View
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <SkipNavigation />
      <TopBar />
      <Header />
      
      <main id="main-content" className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-jalaramBlue via-blue-900 to-slate-900 text-white py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider text-yellow-300 inline-block mb-4">
                Hospital News, Insights & Health Advice
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                Jalaram Health News & Blog
              </h1>
              <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto">
                Official announcements, expert health guides, clinical updates, and health campaigns from Jalaram Hospital & Saint Christopher Specialized Cure.
              </p>

              {/* Search Bar */}
              <div className="mt-8 max-w-xl mx-auto relative">
                <input
                  type="text"
                  placeholder="Search articles by topic, title, doctor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-5 py-3.5 pl-12 rounded-xl text-gray-900 bg-white placeholder-gray-500 shadow-xl focus:ring-4 focus:ring-blue-400 focus:outline-none"
                />
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" aria-hidden="true" />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-3 text-xs text-gray-400 hover:text-gray-700 bg-gray-100 px-2 py-1 rounded"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6">
          {/* Header Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-jalaramBlue text-white shadow-sm'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Staff Blog Management Link */}
            <button
              onClick={() => navigateTo('/admin')}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-jalaramBlue/30 text-jalaramBlue rounded-lg text-xs sm:text-sm font-semibold hover:bg-jalaramBlue hover:text-white transition-all shadow-sm"
            >
              <><PencilLine className="w-4 h-4 inline mr-2" aria-hidden="true" />Staff Blog CMS (Create / Edit)</>
            </button>
          </div>

          {/* Featured Article Banner */}
          {selectedCategory === 'All' && !searchQuery && featuredArticles.length > 0 && (
            <div 
              className="mb-12 bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 grid md:grid-cols-2 cursor-pointer group"
              onClick={() => openArticle(featuredArticles[0])}
            >
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img 
                  src={featuredArticles[0].image} 
                  alt={featuredArticles[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e)=>{e.currentTarget.src='/assets/hospital-about-hero.jpg'}}
                />
                <span className="absolute top-4 left-4 bg-jalaramRed text-white text-xs font-bold px-3 py-1 rounded-full uppercase shadow">
                  ⭐ Featured Story
                </span>
              </div>
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span className="font-semibold text-jalaramBlue">{featuredArticles[0].category}</span>
                    <span>•</span>
                    <span>{new Date(featuredArticles[0].date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 group-hover:text-jalaramBlue transition-colors mb-4">
                    {featuredArticles[0].title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                    {featuredArticles[0].excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between text-sm font-semibold text-jalaramBlue group-hover:text-jalaramRed">
                  <span>Read Full Story →</span>
                  <span className="text-xs text-gray-400 font-normal">⏱️ {featuredArticles[0].readTime}</span>
                </div>
              </div>
            </div>
          )}

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 p-8">
              <Newspaper className="w-10 h-10 mb-3 mx-auto text-jalaramBlue" aria-hidden="true" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">No Articles Found</h3>
              <p className="text-gray-500 text-sm mb-6">
                No published articles match your current search criteria.
              </p>
              <button
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="px-6 py-2.5 bg-jalaramBlue text-white rounded-lg text-sm font-medium"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <div 
                  key={article.id} 
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group cursor-pointer"
                  onClick={() => openArticle(article)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e)=>{e.currentTarget.src='/assets/hospital-about-hero.jpg'}}
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-white/95 text-jalaramBlue text-xs font-bold rounded-full shadow-sm">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                        <span><CalendarDays className="w-4 h-4 inline" aria-hidden="true" /> {new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-jalaramBlue transition-colors mb-2 leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-jalaramBlue group-hover:text-jalaramRed">
                      <span>Read More →</span>
                      <span className="text-gray-400 font-normal">{article.author.split('(')[0]}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
