import React, { useEffect, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, MapPin } from 'lucide-react'
import { navigateTo } from '../components/Router'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export default function CareersPreview() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetch(`${API_BASE}/api/jobs`)
      .then(async (response) => {
        const result = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(result.message || 'Unable to load vacancies.')
        return result.jobs || []
      })
      .then((items) => { if (active) setJobs(items.slice(0, 3)) })
      .catch(() => { if (active) setJobs([]) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-9">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-300">Careers at Jalaram</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold">Build a career that makes a difference.</h2>
            <p className="mt-3 text-slate-300">Explore opportunities to support better healthcare and compassionate patient care in Nakuru.</p>
          </div>
          <button type="button" onClick={() => navigateTo('/careers')} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-900 hover:bg-sky-50 transition-colors">
            View all careers <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        {loading ? <p className="text-sm text-slate-300">Checking current vacancies…</p> : jobs.length ? (
          <div className="grid md:grid-cols-3 gap-4">
            {jobs.map((job) => (
              <article key={job.id} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300"><BriefcaseBusiness className="w-4 h-4" /> {job.department}</div>
                <h3 className="mt-3 text-xl font-bold">{job.title}</h3>
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-300"><MapPin className="w-4 h-4" /> {job.location || 'Nakuru, Kenya'}</p>
                <button type="button" onClick={() => navigateTo('/careers')} className="mt-5 text-sm font-semibold text-sky-300 hover:text-white">View details and apply <ArrowRight className="inline w-4 h-4 ml-1" /></button>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="font-semibold">No current vacancies are listed.</p>
            <p className="mt-1 text-sm text-slate-300">Visit our Careers page again for new opportunities.</p>
          </div>
        )}
      </div>
    </section>
  )
}
