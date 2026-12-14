import React, { useEffect, useState } from 'react'
import { ArrowLeft, BriefcaseBusiness, Download, RefreshCw, ShieldCheck, UserRound, XCircle } from 'lucide-react'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
const api = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    ...options,
    headers: { Accept: 'application/json', ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) }
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message || 'Request failed.')
  return result
}

const statuses = ['submitted','under_review','shortlisted','interview_scheduled','interviewed','offered','hired','rejected','withdrawn']

export default function HRApplicationsPage() {
  const [user, setUser] = useState(null)
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [busyId, setBusyId] = useState(null)

  const load = async () => {
    const result = await api('/api/hr/applications')
    setApplications(result.applications || [])
  }

  useEffect(() => {
    let active = true
    api('/api/auth/me')
      .then((result) => {
        if (!active) return
        setUser(result.user)
        return load()
      })
      .catch((err) => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const updateStatus = async (application, status) => {
    setBusyId(application.id)
    setError('')
    try {
      await api(`/api/hr/applications/${application.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      })
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusyId(null)
    }
  }

  const filtered = applications.filter((item) => {
    const statusMatch = filter === 'all' || item.status === filter
    const query = search.trim().toLowerCase()
    const textMatch = !query || [item.applicant_name, item.email, item.phone, item.job_title, item.reference_code].some((value) => String(value || '').toLowerCase().includes(query))
    return statusMatch && textMatch
  })

  if (loading) return <main className="min-h-screen grid place-items-center bg-slate-50 text-slate-600">Loading recruitment workspace…</main>

  if (error && !user) return (
    <main className="min-h-screen bg-slate-950 text-white grid place-items-center p-6">
      <div className="max-w-md text-center">
        <ShieldCheck className="w-10 h-10 text-sky-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold">Recruitment workspace</h1>
        <p className="text-sm text-slate-300 mt-3">{error}</p>
        <a href="/staff" className="inline-flex items-center gap-2 mt-6 rounded-xl bg-white text-slate-900 px-5 py-3 font-semibold"><ArrowLeft className="w-4 h-4" /> Sign in to staff portal</a>
      </div>
    </main>
  )

  if (!user || !['super_admin','admin','hr'].includes(user.role)) return (
    <main className="min-h-screen grid place-items-center bg-slate-50 p-6">
      <div className="text-center"><XCircle className="w-9 h-9 mx-auto text-red-500 mb-3" /><h1 className="text-xl font-bold text-slate-900">Access restricted</h1><p className="text-sm text-slate-600 mt-2">Your staff account does not have HR permissions.</p><a href="/staff" className="inline-block mt-5 text-jalaramBlue font-semibold">Return to staff workspace</a></div>
    </main>
  )

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3"><BriefcaseBusiness className="w-7 h-7 text-sky-300" /><div><p className="font-bold">Jalaram Recruitment</p><p className="text-xs text-slate-400">{user.name} · HR workspace</p></div></div>
          <a href="/staff" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10"><ArrowLeft className="w-4 h-4" /> Staff workspace</a>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7"><div><p className="text-sm text-slate-500">Human Resources</p><h1 className="text-3xl font-bold text-slate-900 mt-1">Job applications</h1><p className="text-sm text-slate-600 mt-2">Track candidates from submission through recruitment decision.</p></div><button onClick={() => load().catch((err) => setError(err.message))} className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-sm font-semibold"><RefreshCw className="w-4 h-4" /> Refresh</button></div>
        {error && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col md:flex-row gap-3 md:items-center justify-between">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search applicant, role, email or reference…" className="w-full md:max-w-sm rounded-xl border border-slate-200 px-3 py-2.5 text-sm" />
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white"><option value="all">All application statuses</option>{statuses.map((status) => <option key={status} value={status}>{status.replaceAll('_', ' ')}</option>)}</select>
          </div>
          {filtered.length === 0 ? <div className="py-16 text-center text-slate-500"><UserRound className="w-9 h-9 mx-auto mb-3 text-slate-300" /><p className="font-semibold text-slate-800">No applications found</p><p className="text-sm mt-1">Submitted candidates will appear here.</p></div> :
            <div className="divide-y divide-slate-100">{filtered.map((item) => <article key={item.id} className="p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
              <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h2 className="font-bold text-slate-900">{item.applicant_name}</h2><span className="text-xs bg-slate-100 rounded-full px-2.5 py-1 text-slate-600">{item.reference_code}</span></div><p className="text-sm text-slate-700 mt-1">{item.job_title} · {item.department}</p><p className="text-sm text-slate-500 mt-1">{item.email} · {item.phone}</p><p className="text-xs text-slate-400 mt-1">Received {new Date(item.created_at).toLocaleString()}</p></div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">{Boolean(item.has_cv) && <a href={`${API_BASE}/api/hr/applications/${item.id}/cv`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Download className="w-4 h-4" /> CV</a>}<select aria-label={`Application status for ${item.applicant_name}`} value={item.status} disabled={busyId === item.id} onChange={(e) => updateStatus(item, e.target.value)} className="min-w-44 rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white">{statuses.map((status) => <option key={status} value={status}>{status.replaceAll('_', ' ')}</option>)}</select></div>
            </article>)}</div>
          }
        </section>
        <p className="text-xs text-slate-500 mt-5">CVs contain personal information. Access and download them only when required for recruitment. Access is restricted to authorised HR roles.</p>
      </div>
    </main>
  )
}
