import React, { useEffect, useState } from 'react'
import { BriefcaseBusiness, CalendarDays, MapPin, Send, FileText } from 'lucide-react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Modal from '../components/Modal'
import { useToast } from '../components/ToastProvider'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export default function CareersPage() {
  const { notify } = useToast()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedJob, setSelectedJob] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', consent: false, cv: null })

  useEffect(() => {
    let active = true
    fetch(`${API_BASE}/api/jobs`)
      .then(async (response) => {
        const result = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(result.message || 'Unable to load vacancies.')
        return result.jobs || []
      })
      .then((items) => { if (active) setJobs(items) })
      .catch((err) => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const closeModal = () => {
    setSelectedJob(null)
    setForm({ name: '', email: '', phone: '', message: '', consent: false, cv: null })
    setError('')
  }

  const submitApplication = async (event) => {
    event.preventDefault()
    if (!selectedJob) return
    if (form.cv && (form.cv.type !== 'application/pdf' || form.cv.size > 5 * 1024 * 1024)) {
      setError('If attaching a CV, use a PDF file no larger than 5 MB.')
      return
    }
    if (!form.consent) {
      setError('Please confirm that you have read the applicant privacy notice.')
      return
    }
    setSubmitting(true)
    setError('')
    const payload = new FormData()
    payload.append('name', form.name)
    payload.append('email', form.email)
    payload.append('phone', form.phone)
    payload.append('coverLetter', form.message)
    payload.append('consent', 'true')
    if (form.cv) payload.append('cv', form.cv)
    try {
      const response = await fetch(`${API_BASE}/api/jobs/${selectedJob.id}/applications`, {
        method: 'POST',
        body: payload
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.success) throw new Error(result.message || 'Application could not be submitted.')
      notify({ title: 'Application submitted', message: `Your reference is ${result.reference}. HR will review your application.`, type: 'success', duration: 10000 })
      setSelectedJob(null)
      setForm({ name: '', email: '', phone: '', message: '', consent: false, cv: null })
    } catch (err) {
      setError(err.message)
      notify({ title: 'Application not submitted', message: err.message, type: 'error', duration: 10000 })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <SkipNavigation />
      <TopBar />
      <Header />
      <main id="main-content" className="flex-grow">
        <section className="bg-slate-950 text-white py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-sky-300 text-sm font-semibold uppercase tracking-wider"><BriefcaseBusiness className="w-4 h-4" /> Careers at Jalaram</span>
              <h1 className="text-4xl sm:text-5xl font-extrabold mt-4">Make a difference in patient care.</h1>
              <p className="text-slate-300 text-lg mt-5 leading-relaxed">Join a team committed to compassionate, safe and professional healthcare in Nakuru.</p>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div><p className="text-sm font-semibold text-jalaramBlue">Opportunities</p><h2 className="text-3xl font-bold text-slate-900 mt-1">Current vacancies</h2></div>
            <p className="text-sm text-slate-500">Applications are submitted securely to the HR team.</p>
          </div>
          {error && !selectedJob && <div role="alert" className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error} Please check again later or contact the hospital.</div>}
          {loading ? <div className="py-16 text-center text-slate-500">Loading current vacancies…</div> :
            jobs.length === 0 ? <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center"><BriefcaseBusiness className="w-10 h-10 mx-auto text-slate-300 mb-3" /><h3 className="text-xl font-semibold text-slate-800">No open vacancies at the moment</h3><p className="text-sm text-slate-500 mt-2">Please check back for future opportunities.</p></div> :
            <div className="grid md:grid-cols-2 gap-5">
              {jobs.map((job) => (
                <article key={job.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-3"><div><span className="text-xs font-semibold uppercase tracking-wider text-jalaramBlue">{job.department}</span><h3 className="text-xl font-bold text-slate-900 mt-2">{job.title}</h3></div><BriefcaseBusiness className="w-6 h-6 text-slate-300 shrink-0" /></div>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-500 mt-4"><span className="capitalize">{String(job.employment_type || '').replaceAll('_', ' ')}</span><span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>{job.closes_at && <span className="inline-flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" />Closes {new Date(job.closes_at).toLocaleDateString()}</span>}</div>
                  <p className="text-sm text-slate-600 mt-4 line-clamp-4 whitespace-pre-line">{job.description}</p>
                  {job.requirements && <p className="text-sm text-slate-500 mt-3"><strong>Requirements:</strong> {job.requirements}</p>}
                  <button onClick={() => { setSelectedJob(job); setError('') }} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-jalaramBlue px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">Apply for this role <Send className="w-4 h-4" /></button>
                </article>
              ))}
            </div>
          }
        </section>
      </main>
      <Footer />

      <Modal open={Boolean(selectedJob)} onClose={() => { if (!submitting) closeModal() }} title={selectedJob ? `Apply: ${selectedJob.title}` : 'Job application'} description="Send HR your contact details and a short note. A CV is optional." size="max-w-2xl">
        <form onSubmit={submitApplication} className="p-5 sm:p-7 space-y-5">
          {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block text-sm font-medium text-slate-700">Full name *<input required maxLength={180} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-3" /></label>
            <label className="block text-sm font-medium text-slate-700">Phone number *<input required type="tel" maxLength={24} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-3" /></label>
          </div>
          <label className="block text-sm font-medium text-slate-700">Email address *<input required type="email" maxLength={254} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-3" /></label>
          <label className="block text-sm font-medium text-slate-700">A short message (optional)<textarea rows={3} maxLength={2000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-3" placeholder="Tell us briefly why you are interested in this role." /></label>
          <label className="block text-sm font-medium text-slate-700">Attach CV (optional, PDF up to 5 MB)<span className="mt-1.5 flex items-center gap-2 rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-600"><input type="file" accept="application/pdf,.pdf" onChange={(e) => setForm({ ...form, cv: e.target.files?.[0] || null })} /></span></label>
          {form.cv && <p className="text-xs text-slate-500 flex items-center gap-2"><FileText className="w-4 h-4" />{form.cv.name}</p>}
          <label className="flex items-start gap-3 text-xs text-slate-600"><input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-0.5" /><span>I consent to Jalaram Hospital using the information I provide to assess this application and contact me about recruitment. I understand that recruitment records are retained according to the hospital's privacy and retention policy.</span></label>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2"><button type="button" onClick={closeModal} disabled={submitting} className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700">Cancel</button><button type="submit" disabled={submitting} className="inline-flex items-center justify-center gap-2 rounded-xl bg-jalaramBlue px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">{submitting ? 'Submitting…' : 'Submit application'} <Send className="w-4 h-4" /></button></div>
        </form>
      </Modal>
    </div>
  )
}
