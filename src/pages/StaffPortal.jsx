import React, { useCallback, useEffect, useState } from 'react'
import {
  Activity, CalendarDays, CircleCheck, Clock, LogOut, RefreshCw,
  Search, ShieldCheck, Stethoscope, Users, CircleX
} from 'lucide-react'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
const apiUrl = (path) => `${API_BASE}${path}`
const STATUSES = ['new', 'contacted', 'awaiting_response', 'confirmed', 'rescheduled', 'cancelled', 'checked_in', 'completed', 'no_show']

async function apiRequest(path, options = {}) {
  const response = await fetch(apiUrl(path), {
    credentials: 'include',
    ...options,
    headers: { Accept: 'application/json', ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) }
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(payload.message || 'The request could not be completed.')
  return payload
}

export default function StaffPortal() {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [appointments, setAppointments] = useState([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const loadAppointments = useCallback(async () => {
    const result = await apiRequest('/api/appointments')
    setAppointments(result.appointments || [])
  }, [])

  useEffect(() => {
    let active = true
    apiRequest('/api/auth/me')
      .then((result) => { if (active) setUser(result.user) })
      .catch(() => {})
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!user) return
    loadAppointments().catch((err) => setError(err.message))
  }, [user, loadAppointments])

  const handleLogin = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const result = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      })
      setUser(result.user)
      setPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = async () => {
    setError('')
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' })
      setUser(null)
      setAppointments([])
    } catch (err) {
      setError(`Unable to sign out: ${err.message}`)
    }
  }

  const updateStatus = async (appointment, status) => {
    setUpdatingId(appointment.id)
    setError('')
    try {
      await apiRequest(`/api/appointments/${appointment.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      })
      await loadAppointments()
    } catch (err) {
      setError(err.message)
    } finally {
      setUpdatingId(null)
    }
  }

  const visibleAppointments = appointments.filter((appointment) => {
    const matchesStatus = filter === 'all' || appointment.status === filter
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || [
      appointment.reference_code, appointment.first_name, appointment.last_name,
      appointment.phone, appointment.department, appointment.doctor
    ].some((value) => String(value || '').toLowerCase().includes(query))
    return matchesStatus && matchesSearch
  })

  if (loading) {
    return <main className="min-h-screen grid place-items-center bg-slate-950 text-white"><Activity className="w-8 h-8 animate-pulse" /></main>
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-12 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="mx-auto mb-4 w-16 h-16 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-sky-300" aria-hidden="true" />
            </div>
            <p className="text-xs uppercase tracking-[0.24em] text-sky-300 font-semibold">Jalaram Hospital</p>
            <h1 className="text-3xl font-bold text-white mt-2">Staff workspace</h1>
            <p className="text-sm text-slate-400 mt-2">Secure sign-in for authorised hospital staff.</p>
          </div>
          <form onSubmit={handleLogin} className="bg-white rounded-3xl p-7 sm:p-8 shadow-2xl space-y-5">
            {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700">{error}</div>}
            <div>
              <label htmlFor="staff-email" className="block text-sm font-semibold text-slate-700 mb-2">Work email</label>
              <input id="staff-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-600" />
            </div>
            <div>
              <label htmlFor="staff-password" className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
              <input id="staff-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-600" />
            </div>
            <button disabled={submitting} className="w-full rounded-xl bg-jalaramBlue text-white font-semibold py-3.5 hover:bg-blue-800 disabled:opacity-60 transition-colors">
              {submitting ? 'Signing in…' : 'Sign in securely'}
            </button>
            <p className="text-xs text-slate-500 text-center">If you cannot sign in, contact the hospital system administrator.</p>
          </form>
          <p className="text-center text-xs text-slate-500 mt-6">Healing hands, caring hearts.</p>
        </div>
      </main>
    )
  }

  const pendingCount = appointments.filter((item) => ['new', 'contacted', 'awaiting_response'].includes(item.status)).length
  const confirmedCount = appointments.filter((item) => item.status === 'confirmed').length
  const today = new Date().toISOString().slice(0, 10)
  const todayCount = appointments.filter((item) => String(item.preferred_date).slice(0, 10) === today).length

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center"><Stethoscope className="w-6 h-6 text-sky-300" /></div>
            <div><p className="font-bold leading-tight">Jalaram Staff Workspace</p><p className="text-xs text-slate-400 mt-1">{user.name} · {user.role.replaceAll('_', ' ')}</p></div>
          </div>
          {["super_admin", "admin", "hr"].includes(user.role) && <a href="/staff/hr" className="rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10">Recruitment</a>}
          {["super_admin", "admin", "hr"].includes(user.role) && <a href="/staff/content" className="rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10">Vacancy management</a>}
          {["super_admin", "admin", "editor"].includes(user.role) && <a href="/staff/blog" className="rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10">News & blog</a>}
          <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10"><LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Sign out</span></button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div><p className="text-sm text-slate-500">Operations / Appointments</p><h1 className="text-3xl font-bold text-slate-900 mt-1">Appointment queue</h1><p className="text-sm text-slate-600 mt-2">Review requests and update their workflow status.</p></div>
          <button onClick={() => loadAppointments().catch((err) => setError(err.message))} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"><RefreshCw className="w-4 h-4" /> Refresh queue</button>
        </div>

        {error && <div role="alert" className="mb-5 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700 flex items-center gap-2"><CircleX className="w-4 h-4 shrink-0" />{error}</div>}

        <section className="grid sm:grid-cols-3 gap-4 mb-7">
          <div className="rounded-2xl bg-white border border-slate-200 p-5"><div className="flex items-center justify-between text-slate-500 text-sm"><span>Needs attention</span><Clock className="w-5 h-5" /></div><p className="text-3xl font-bold text-slate-900 mt-3">{pendingCount}</p></div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5"><div className="flex items-center justify-between text-slate-500 text-sm"><span>Confirmed</span><CircleCheck className="w-5 h-5" /></div><p className="text-3xl font-bold text-slate-900 mt-3">{confirmedCount}</p></div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5"><div className="flex items-center justify-between text-slate-500 text-sm"><span>Requested for today</span><CalendarDays className="w-5 h-5" /></div><p className="text-3xl font-bold text-slate-900 mt-3">{todayCount}</p></div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col md:flex-row gap-3 md:items-center justify-between">
            <div className="relative w-full md:max-w-sm"><Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search patient, phone, department or ref…" className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-sky-600" /></div>
            <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white"><option value="all">All statuses</option>{STATUSES.map((status) => <option key={status} value={status}>{status.replaceAll('_', ' ')}</option>)}</select>
          </div>

          {visibleAppointments.length === 0 ? <div className="py-16 text-center text-slate-500"><Users className="w-8 h-8 mx-auto mb-3 text-slate-300" /><p className="font-semibold text-slate-700">No appointment requests found</p><p className="text-sm mt-1">New requests will appear here when the API is connected.</p></div> : (
            <div className="divide-y divide-slate-100">
              {visibleAppointments.map((item) => (
                <article key={item.id} className="p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center gap-4 justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2"><span className="font-bold text-slate-900">{item.first_name} {item.last_name || ''}</span><span className="text-xs rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">{item.reference_code}</span><span className="text-xs text-slate-500">{item.status.replaceAll('_', ' ')}</span></div>
                    <p className="text-sm text-slate-600 mt-1">{item.phone}{item.email ? ` · ${item.email}` : ''}</p>
                    <p className="text-sm text-slate-700 mt-1">{item.department} · {String(item.preferred_date).slice(0, 10)}{item.preferred_time ? ` · ${item.preferred_time}` : ''}</p>
                    <p className="text-sm text-slate-600 mt-1">Preferred specialist: {item.doctor || 'First Available Specialist'}{Boolean(item.is_emergency) && <span className="ml-2 inline-flex rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">Emergency flag</span>}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <label className="sr-only" htmlFor={`status-${item.id}`}>Update status for {item.reference_code}</label>
                    <select id={`status-${item.id}`} value={item.status} disabled={updatingId === item.id} onChange={(event) => updateStatus(item, event.target.value)} className="min-w-44 rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white">
                      {STATUSES.map((status) => <option key={status} value={status}>{status.replaceAll('_', ' ')}</option>)}
                    </select>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <p className="text-xs text-slate-500 mt-5">Patient information is confidential. Use only authorised hospital devices and accounts. Status changes are recorded in the appointment history.</p>
      </div>
    </main>
  )
}
