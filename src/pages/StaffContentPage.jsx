import React, { useEffect, useState } from 'react'
import { BriefcaseBusiness, FileText, Plus, Save } from 'lucide-react'
import Modal from '../components/Modal'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\\/$/, '')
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

const emptyJob = { title: '', department: '', employmentType: 'full_time', location: 'Nakuru, Kenya', description: '', requirements: '', applicationInstructions: '', closesAt: '', status: 'draft' }

export default function StaffContentPage() {
  const [user, setUser] = useState(null)
  const [jobs, setJobs] = useState([])
  const [jobForm, setJobForm] = useState(emptyJob)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = async () => {
    const result = await api('/api/manage/jobs')
    setJobs(result.jobs || [])
  }

  useEffect(() => {
    let active = true
    api('/api/auth/me')
      .then(async (result) => {
        if (!active) return
        setUser(result.user)
        if (['super_admin', 'admin', 'hr'].includes(result.user.role)) await load()
      })
      .catch((err) => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const openJob = (job = null) => {
    setEditing(job)
    setJobForm(job ? {
      title: job.title || '', department: job.department || '', employmentType: job.employment_type || 'full_time',
      location: job.location || 'Nakuru, Kenya', description: job.description || '', requirements: job.requirements || '',
      applicationInstructions: job.application_instructions || '', closesAt: job.closes_at ? String(job.closes_at).slice(0, 10) : '',
      status: job.status || 'draft'
    } : { ...emptyJob })
    setError('')
    setModalOpen(true)
  }

  const saveJob = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const path = editing ? `/api/jobs/${editing.id}` : '/api/jobs'
      await api(path, { method: editing ? 'PATCH' : 'POST', body: JSON.stringify(jobForm) })
      await load()
      setModalOpen(false)
    } catch (err) { setError(err.message) }
    finally { setSaving(false) }
  }

  if (loading) return <main className="min-h-screen grid place-items-center bg-slate-50 text-slate-600">Loading vacancy workspace…</main>
  if (!user) return <main className="min-h-screen grid place-items-center bg-slate-950 text-white p-6"><div className="text-center"><h1 className="text-2xl font-bold">Sign in required</h1><p className="text-slate-300 mt-2">{error}</p><a href="/staff" className="inline-block mt-5 bg-white text-slate-900 rounded-xl px-5 py-3 font-semibold">Open staff portal</a></div></main>
  if (!['super_admin', 'admin', 'hr'].includes(user.role)) return <main className="min-h-screen grid place-items-center bg-slate-50 p-6"><div className="text-center"><h1 className="text-xl font-bold text-slate-900">Access restricted</h1><p className="text-sm text-slate-600 mt-2">Your account cannot manage job vacancies.</p><a href="/staff" className="inline-block mt-5 text-jalaramBlue font-semibold">Return to staff workspace</a></div></main>

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-slate-950 text-white"><div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between"><div><p className="font-bold">Jalaram HR Workspace</p><p className="text-xs text-slate-400 mt-1">{user.name} · {user.role.replaceAll('_', ' ')}</p></div><a href="/staff" className="text-sm border border-white/20 rounded-lg px-3 py-2">Staff workspace</a></div></header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7"><div><p className="text-sm text-slate-500">Human resources</p><h1 className="text-3xl font-bold text-slate-900 mt-1">Job vacancies</h1><p className="text-sm text-slate-600 mt-2">Manage approved recruitment notices and application deadlines.</p></div><button onClick={() => openJob()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-jalaramBlue px-4 py-3 text-sm font-semibold text-white"><Plus className="w-4 h-4" /> Create vacancy</button></div>
        {error && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">{jobs.length === 0 ? <div className="py-16 text-center text-slate-500"><FileText className="w-9 h-9 mx-auto mb-3 text-slate-300" /><p className="font-semibold text-slate-800">No vacancies yet</p><p className="text-sm mt-1">Create the first approved vacancy when recruitment opens.</p></div> : <div className="divide-y divide-slate-100">{jobs.map((job) => <article key={job.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><p className="font-bold text-slate-900">{job.title}</p><p className="text-sm text-slate-500 mt-1">{job.department} · {job.status.replaceAll('_', ' ')}</p><p className="text-xs text-slate-400 mt-1">Updated {job.updated_at ? new Date(job.updated_at).toLocaleString() : '—'}</p></div><button onClick={() => openJob(job)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Edit vacancy</button></article>)}</div>}</section>
      </div>
      <Modal open={modalOpen} onClose={() => !saving && setModalOpen(false)} title={`${editing ? 'Edit' : 'Create'} vacancy`} description="Keep vacancy information accurate and publish only after HR approval." size="max-w-3xl">
        <form onSubmit={saveJob} className="p-5 sm:p-7 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4"><label className="text-sm font-medium text-slate-700">Job title *<input required value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label><label className="text-sm font-medium text-slate-700">Department *<input required value={jobForm.department} onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label></div>
          <div className="grid sm:grid-cols-3 gap-4"><label className="text-sm font-medium text-slate-700">Employment type<select value={jobForm.employmentType} onChange={(e) => setJobForm({ ...jobForm, employmentType: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-3"><option value="full_time">Full time</option><option value="part_time">Part time</option><option value="contract">Contract</option><option value="internship">Internship</option><option value="locum">Locum</option></select></label><label className="text-sm font-medium text-slate-700">Location<input value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label><label className="text-sm font-medium text-slate-700">Closing date<input type="date" value={jobForm.closesAt} onChange={(e) => setJobForm({ ...jobForm, closesAt: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label></div>
          <label className="block text-sm font-medium text-slate-700">Description *<textarea required rows={5} value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
          <label className="block text-sm font-medium text-slate-700">Requirements<textarea rows={4} value={jobForm.requirements} onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
          <label className="block text-sm font-medium text-slate-700">Application instructions<textarea rows={2} value={jobForm.applicationInstructions} onChange={(e) => setJobForm({ ...jobForm, applicationInstructions: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
          <div className="grid sm:grid-cols-2 gap-4"><label className="text-sm font-medium text-slate-700">Status<select value={jobForm.status} onChange={(e) => setJobForm({ ...jobForm, status: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-3"><option value="draft">Draft</option><option value="published">Published</option><option value="closed">Closed</option><option value="archived">Archived</option></select></label><div className="flex items-end justify-end gap-3"><button type="button" onClick={() => setModalOpen(false)} disabled={saving} className="rounded-xl border border-slate-300 px-4 py-3 text-sm">Cancel</button><button disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-jalaramBlue px-5 py-3 text-sm font-semibold text-white"><Save className="w-4 h-4" />{saving ? 'Saving…' : 'Save vacancy'}</button></div></div>
        </form>
      </Modal>
    </main>
  )
}
