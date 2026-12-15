import React, { useState, useEffect } from 'react'
import { PencilLine, CalendarDays, UserRound } from 'lucide-react'
import { navigateTo } from './Router'
import blogService from '../services/blogService'

export default function News() {
  const [articles, setArticles] = useState([])

  useEffect(() => {
    // Initial fetch
    setArticles(blogService.getPublishedArticles().slice(0, 4))

    // Subscribe to live updates if admin edits/adds articles
    const unsubscribe = blogService.subscribe((updatedList) => {
      setArticles(updatedList.filter(a => a.status !== 'draft').slice(0, 4))
    })

    return () => unsubscribe()
  }, [])

  return (
    <section id="news" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-jalaramRed bg-red-50 px-3 py-1 rounded-full inline-block mb-3">
              Hospital Updates & Health Insights
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-jalaramBlue">Latest News & Updates</h2>
            <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl">
              Stay informed about hospital clinical services, new medical technologies, health campaigns, and health tips in Nakuru.
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-3">
            <button
              onClick={() => navigateTo('/news')}
              className="text-sm font-semibold text-jalaramBlue hover:text-jalaramRed transition-colors flex items-center gap-1.5"
            >
              All Articles →
            </button>
            <button
              onClick={() => navigateTo('/staff/blog')}
              className="text-xs text-gray-500 hover:text-jalaramBlue px-2.5 py-1 rounded border border-gray-200 bg-white"
              title="Staff news and blog editor"
            >
              <PencilLine className="w-4 h-4 inline mr-2" aria-hidden="true" />Manage Blogs
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {articles.map((item) => (
            <article 
              key={item.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group cursor-pointer"
              onClick={() => navigateTo('/news')}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e)=>{e.currentTarget.src='/assets/hospital-about-hero.jpg'}}
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-jalaramBlue text-xs font-bold rounded-full shadow-sm">
                    {item.category}
                  </span>
                </div>
                {item.readTime && (
                  <div className="absolute bottom-3 right-3">
                    <span className="px-2.5 py-0.5 bg-black/60 text-white text-[11px] font-medium rounded backdrop-blur-sm">
                      ⏱️ {item.readTime}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span><CalendarDays className="w-4 h-4 inline mr-1" aria-hidden="true" />{new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    <span>•</span>
                    <span><UserRound className="w-4 h-4 inline mr-1" aria-hidden="true" />{item.author}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-jalaramBlue transition-colors mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-jalaramBlue font-semibold text-sm group-hover:text-jalaramRed transition-colors inline-flex items-center gap-1">
                    Read Full Article <span>→</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12 flex justify-center gap-4">
          <button
            onClick={() => navigateTo('/news')}
            className="px-8 py-3 bg-jalaramBlue text-white rounded-lg hover:bg-jalaramBlue/90 transition-all shadow-md font-semibold text-sm"
          >
            Explore Health Blog & All News
          </button>
        </div>
      </div>
    </section>
  )
}
