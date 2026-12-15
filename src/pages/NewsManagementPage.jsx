import React, { useEffect, useState } from 'react'
import { ArrowLeft, FileText, Plus, Save } from 'lucide-react'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
const emptyArticle = {
  title: '',
  slug: '',
  category: '',
  excerpt: '',
  content: '',
  imageUrl: '',
  authorName: '',
  status: 'draft',
  featured: false,
  publishAt: ''
}

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {})
    }
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message = result.message || (response.status === 404
      ? 'Staff API is unavailable. Check the API URL and deployment configuration.'
      : 'Request failed.')
    throw new Error(message)
  }
  return result
}

const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export default function NewsManagementPage() {
  const [user, setUser] = useState(null)
  const [articles, setArticles] = useState([])
  const [form, setForm] = useState(emptyArticle)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const loadArticles = async () => {
    const result = await api('/api/manage/news')
    setArticles(result.articles || [])
  }

  useEffect(() => {
    let active = true
    api('/api/auth/me')
      .then(async (result) => {
        if (!active) return
        setUser(result.user)
        const news = await api('/api/manage/news')
        if (active) setArticles(news.articles || [])
      })
      .catch((err) => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const startNewArticle = () => {
    setEditingId(null)
    setForm({ ...emptyArticle, authorName: user?.name || '' })
    setError('')
    setNotice('')
    setShowForm(true)
  }

  const editArticle = (article) => {
    setEditingId(article.id)
    setForm({
      title: article.title || '',
      slug: article.slug || '',
      category: article.category || '',
      excerpt: article.excerpt || '',
      content: article.content || '',
      imageUrl: article.image_url || '',
      authorName: article.author_name || '',
      status: article.status || 'draft',
      featured: Boolean(article.featured),
      publishAt: article.publish_at ? String(article.publish_at).slice(0, 16) : ''
    })
    setError('')
    setNotice('')
    setShowForm(true)
  }

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === 'title' && !editingId ? { slug: slugify(value) } : {})
    }))
  }

  const saveArticle = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')
    const payload = { ...form, publishAt: form.publishAt || null }
    try {
      await api(editingId ? `/api/news/${editingId}` : '/api/news', {
        method: editingId ? 'PATCH' : 'POST',
        body: JSON.stringify(payload)
      })
      await loadArticles()
      setShowForm(false)
      setNotice(editingId ? 'Article updated.' : 'Article created.')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <main className="min-h-screen grid place-items-center bg-slate-50 text-slate-600">Loading news workspace…</main>

  if (!user) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-950 text-white p-6">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold">Sign in required</h1>
          <p className="text-slate-300 mt-2">{error || 'Sign in with an authorised staff account to manage news.'}</p>
          <a href="/staff" className="inline-flex items-center gap-2 mt-5 bg-white text-slate-900 rounded-xl px-5 py-3 font-semibold"><ArrowLeft className="w-4 h-4" /> Open staff portal</a>
        </div>
      </main>
    )
  }

  if (!['super_admin', 'admin', 'editor'].includes(user.role)) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-50 p-6">
        <div className="text-center">
          <h1 className="text-xl font-bold text-slate-900">Access restricted</h1>
          <p className="text-sm text-slate-600 mt-2">Your account cannot manage news articles.</p>
          <a href="/staff" className="inline-flex items-center gap-2 mt-5 text-jalaramBlue font-semibold"><ArrowLeft className="w-4 h-4" /> Return to staff workspace</a>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
          <div><p className="font-bold">Jalaram News Workspace</p><p className="text-xs text-slate-400 mt-1">{user.name} · {user.role.replaceAll('_', ' ')}</p></div>
          <a href="/staff" className="inline-flex items-center gap-2 text-sm border border-white/20 rounded-lg px-3 py-2"><ArrowLeft className="w-4 h-4" /> Staff workspace</a>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div><p className="text-sm text-slate-500">Communications</p><h1 className="text-3xl font-bold text-slate-900 mt-1">News & blog</h1><p className="text-sm text-slate-600 mt-2">Create and update articles. Changes are saved to the hospital CMS.</p></div>
          <button type="button" onClick={startNewArticle} className="inline-flex items-center justify-center gap-2 rounded-xl bg-jalaramBlue px-4 py-3 text-sm font-semibold text-white"><Plus className="w-4 h-4" /> New article</button>
        </div>

        {error && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {notice && <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</div>}

        {showForm && (
          <form onSubmit={saveArticle} className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">{editingId ? 'Edit article' : 'Create article'}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">Title *<input required maxLength={220} value={form.title} onChange={(e) => updateField('title', e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
              <label className="text-sm font-medium text-slate-700">URL slug *<input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxLength={220} value={form.slug} onChange={(e) => updateField('slug', e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
              <label className="text-sm font-medium text-slate-700">Category *<input required maxLength={100} value={form.category} onChange={(e) => updateField('category', e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
              <label className="text-sm font-medium text-slate-700">Author<input maxLength={160} value={form.authorName} onChange={(e) => updateField('authorName', e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
            </div>
            <label className="block text-sm font-medium text-slate-700">Short excerpt<textarea rows={2} maxLength={600} value={form.excerpt} onChange={(e) => updateField('excerpt', e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
            <label className="block text-sm font-medium text-slate-700">Article content (HTML supported) *<textarea required rows={10} value={form.content} onChange={(e) => updateField('content', e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-3 font-mono text-sm" /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">Image URL<input type="url" maxLength={500} value={form.imageUrl} onChange={(e) => updateField('imageUrl', e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
              <label className="text-sm font-medium text-slate-700">Publish time (optional)<input type="datetime-local" value={form.publishAt} onChange={(e) => updateField('publishAt', e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-3" /></label>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <label className="text-sm font-medium text-slate-700">Status<select value={form.status} onChange={(e) => updateField('status', e.target.value)} className="ml-2 rounded-xl border border-slate-300 p-2.5"><option value="draft">Draft</option><option value="review">Review</option><option value="published">Published</option>{editingId && <option value="archived">Archived</option>}</select></label>
                <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700"><input type="checkbox" checked={form.featured} onChange={(e) => updateField('featured', e.target.checked)} /> Featured</label>
              </div>
              <div className="flex gap-3">
                <button type="button" disabled={saving} onClick={() => setShowForm(false)} className="rounded-xl border border-slate-300 px-4 py-3 text-sm">Cancel</button>
                <button disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-jalaramBlue px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"><Save className="w-4 h-4" />{saving ? 'Saving…' : 'Save article'}</button>
              </div>
            </div>
          </form>
        )}

        <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          {articles.length === 0 ? (
            <div className="py-16 text-center text-slate-500"><FileText className="w-9 h-9 mx-auto mb-3 text-slate-300" /><p className="font-semibold text-slate-800">No CMS articles yet</p><p className="text-sm mt-1">Create the first article to publish hospital news.</p></div>
          ) : (
            <div className="divide-y divide-slate-100">
              {articles.map((article) => (
                <article key={article.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div><p className="font-bold text-slate-900">{article.title}</p><p className="text-sm text-slate-500 mt-1">{article.category} · {article.status}{article.featured ? ' · featured' : ''}</p><p className="text-xs text-slate-400 mt-1">/{article.slug}</p></div>
                  <button type="button" onClick={() => editArticle(article)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Edit article</button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
