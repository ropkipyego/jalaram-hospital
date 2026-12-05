import React, { useState, useEffect } from 'react'
import SkipNavigation from '../components/SkipNavigation'
import TopBar from '../components/TopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { navigateTo } from '../components/Router'
import blogService, { AVAILABLE_BLOG_IMAGES } from '../services/blogService'
import appointmentService, { DEPARTMENTS_LIST, DOCTORS_LIST, TIME_SLOTS } from '../services/appointmentService'

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [pinInput, setPinInput] = useState('')
  const [authError, setAuthError] = useState('')
  const [activeTab, setActiveTab] = useState('blogs') // 'blogs' or 'appointments'

  // Blogs State
  const [articles, setArticles] = useState([])
  const [editingArticle, setEditingArticle] = useState(null)
  const [isCreatingArticle, setIsCreatingArticle] = useState(false)
  const [articleForm, setArticleForm] = useState({
    title: '',
    category: 'Public Health',
    author: 'Jalaram Medical Staff',
    date: new Date().toISOString().split('T')[0],
    readTime: '3 min read',
    image: '/assets/hospital-about-hero.jpg',
    excerpt: '',
    content: '',
    featured: false,
    status: 'published'
  })

  // Appointments State
  const [appointments, setAppointments] = useState([])
  const [appointmentFilter, setAppointmentFilter] = useState('All')
  const [dateFilter, setDateFilter] = useState('')
  const [searchPatient, setSearchPatient] = useState('')
  const [isAddingWalkin, setIsAddingWalkin] = useState(false)
  const [walkinForm, setWalkinForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    department: 'Physician Clinic',
    doctor: 'First Available Specialist',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: '10:00 AM',
    reason: 'Walk-in consultation'
  })

  // Check auth session
  useEffect(() => {
    const isLogged = sessionStorage.getItem('jalaram_admin_logged')
    if (isLogged === 'true') {
      setIsAuthenticated(true)
    }
    loadData()

    const unBlog = blogService.subscribe(() => setArticles(blogService.getAllArticles()))
    const unAppt = appointmentService.subscribe(() => setAppointments(appointmentService.getAllAppointments()))
    return () => {
      unBlog()
      unAppt()
    }
  }, [])

  const loadData = () => {
    setArticles(blogService.getAllArticles())
    setAppointments(appointmentService.getAllAppointments())
  }

  const handleLogin = (e) => {
    e.preventDefault()
    // Default PIN: 2026 or quick bypass
    if (pinInput === '2026' || pinInput === 'admin' || pinInput === 'jalaram2026') {
      setIsAuthenticated(true)
      sessionStorage.setItem('jalaram_admin_logged', 'true')
      setAuthError('')
    } else {
      setAuthError('Incorrect staff PIN. (Default PIN: 2026)')
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('jalaram_admin_logged')
    setIsAuthenticated(false)
  }

  // Blog CRUD handlers
  const openNewArticleModal = () => {
    setEditingArticle(null)
    setArticleForm({
      title: '',
      category: 'Public Health',
      author: 'Jalaram Hospital Medical Team',
      date: new Date().toISOString().split('T')[0],
      readTime: '3 min read',
      image: '/assets/hospital-about-hero.jpg',
      excerpt: '',
      content: '<p>Write your detailed article paragraphs here...</p>',
      featured: false,
      status: 'published'
    })
    setIsCreatingArticle(true)
  }

  const openEditArticleModal = (art) => {
    setEditingArticle(art)
    setArticleForm({
      title: art.title,
      category: art.category,
      author: art.author,
      date: art.date,
      readTime: art.readTime || '3 min read',
      image: art.image,
      excerpt: art.excerpt,
      content: art.content,
      featured: Boolean(art.featured),
      status: art.status || 'published'
    })
    setIsCreatingArticle(true)
  }

  const handleSaveArticle = (e) => {
    e.preventDefault()
    if (!articleForm.title.trim()) {
      alert('Please enter an article title.')
      return
    }

    if (editingArticle) {
      blogService.updateArticle(editingArticle.id, articleForm)
    } else {
      blogService.createArticle(articleForm)
    }

    setIsCreatingArticle(false)
    setEditingArticle(null)
    setArticles(blogService.getAllArticles())
  }

  const handleDeleteArticle = (id) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      blogService.deleteArticle(id)
      setArticles(blogService.getAllArticles())
    }
  }

  const handleToggleStatus = (art) => {
    const nextStatus = art.status === 'published' ? 'draft' : 'published'
    blogService.updateArticle(art.id, { status: nextStatus })
    setArticles(blogService.getAllArticles())
  }

  // Appointment Actions
  const handleUpdateApptStatus = (id, newStatus) => {
    appointmentService.updateStatus(id, newStatus)
    setAppointments(appointmentService.getAllAppointments())
  }

  const handleAddWalkinSubmit = async (e) => {
    e.preventDefault()
    if (!walkinForm.firstName || !walkinForm.phone) {
      alert('Patient first name and phone number are required.')
      return
    }
    await appointmentService.bookAppointment(walkinForm)
    setIsAddingWalkin(false)
    setWalkinForm({
      firstName: '',
      lastName: '',
      phone: '',
      department: 'Physician Clinic',
      doctor: 'First Available Specialist',
      preferredDate: new Date().toISOString().split('T')[0],
      preferredTime: '10:00 AM',
      reason: 'Walk-in consultation'
    })
  }

  const exportAppointmentsCSV = () => {
    const rows = [
      ['Ref ID', 'First Name', 'Last Name', 'Phone', 'Email', 'Department', 'Doctor', 'Date', 'Time', 'Status', 'Reason'],
      ...appointments.map(a => [
        a.id, a.firstName, a.lastName, a.phone, a.email, a.department, a.doctor, a.preferredDate, a.preferredTime, a.status, `"${(a.reason || '').replace(/"/g, '""')}"`
      ])
    ]
    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(e => e.join(',')).join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `jalaram_appointments_${new Date().toISOString().split('T')[0]}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Filtered Appointments
  const filteredAppointments = appointments.filter(a => {
    const matchesStatus = appointmentFilter === 'All' || a.status === appointmentFilter
    const matchesDate = !dateFilter || a.preferredDate === dateFilter
    const matchesSearch = !searchPatient || 
      `${a.firstName} ${a.lastName}`.toLowerCase().includes(searchPatient.toLowerCase()) ||
      a.phone.includes(searchPatient) ||
      a.id.toLowerCase().includes(searchPatient.toLowerCase())
    return matchesStatus && matchesDate && matchesSearch
  })

  // Metrics
  const todayStr = new Date().toISOString().split('T')[0]
  const todayCount = appointments.filter(a => a.preferredDate === todayStr).length
  const confirmedCount = appointments.filter(a => a.status === 'Confirmed').length
  const pendingCount = appointments.filter(a => a.status === 'Pending').length

  // Login Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-900 text-white">
        <SkipNavigation />
        <TopBar />
        <Header />

        <main className="flex-grow flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <span className="w-16 h-16 rounded-2xl bg-jalaramBlue/20 text-jalaramBlue flex items-center justify-center text-3xl mx-auto mb-4 border border-jalaramBlue/30">
                🔒
              </span>
              <h2 className="text-2xl font-bold text-white">Hospital Staff Portal</h2>
              <p className="text-sm text-gray-400 mt-1">
                Enter your staff authorization PIN to manage blogs and appointments.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase mb-2">Staff PIN / Password</label>
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter PIN (Default: 2026)"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-jalaramBlue text-center font-mono text-lg tracking-widest"
                  autoFocus
                />
                {authError && <p className="text-red-400 text-xs mt-2 text-center">{authError}</p>}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-jalaramBlue hover:bg-jalaramBlue/90 text-white font-bold rounded-xl transition-all shadow-lg text-sm"
              >
                Sign In to Portal
              </button>

              <div className="pt-4 border-t border-slate-700/60 text-center">
                <button
                  type="button"
                  onClick={() => { setPinInput('2026'); setIsAuthenticated(true); sessionStorage.setItem('jalaram_admin_logged', 'true'); }}
                  className="text-xs text-blue-400 hover:text-blue-300 underline"
                >
                  Quick Demo Access (PIN: 2026)
                </button>
              </div>
            </form>
          </div>
        </main>

        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <SkipNavigation />
      <TopBar />
      <Header />

      <main id="main-content" className="flex-grow py-8 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
              <h1 className="text-2xl font-extrabold text-gray-900">Hospital Administration & CMS</h1>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Jalaram Hospital (Saint Christopher Specialized Cure) • Staff Portal
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('blogs')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'blogs'
                  ? 'bg-jalaramBlue text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📰 Blogs & Articles ({articles.length})
            </button>
            <button
              onClick={() => setActiveTab('appointments')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'appointments'
                  ? 'bg-jalaramBlue text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📅 Appointments ({appointments.length})
            </button>
            <button
              onClick={handleLogout}
              className="px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-all border border-red-200"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* TAB 1: BLOGS & ARTICLES CMS                              */}
        {/* ======================================================== */}
        {activeTab === 'blogs' && (
          <div>
            {/* Blog Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Manage Health Blogs & News</h2>
                <p className="text-xs text-gray-500">
                  Add, edit, or publish articles. Changes appear immediately on the homepage and health blog.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={openNewArticleModal}
                  className="px-5 py-2.5 bg-jalaramBlue hover:bg-jalaramBlue/90 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <span>+ Create New Article</span>
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Reset all blogs back to default curated medical articles?')) {
                      blogService.resetToDefaults()
                      setArticles(blogService.getAllArticles())
                    }
                  }}
                  className="px-3.5 py-2.5 bg-white border border-gray-300 text-gray-600 hover:bg-gray-50 font-semibold rounded-xl text-xs transition-all"
                  title="Reset to defaults"
                >
                  ↺ Reset
                </button>
              </div>
            </div>

            {/* Articles Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                  <thead className="bg-slate-50 text-xs uppercase font-semibold text-gray-500 border-b border-gray-200">
                    <tr>
                      <th className="p-4">Cover</th>
                      <th className="p-4">Title & Excerpt</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Author</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {articles.map((art) => (
                      <tr key={art.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-4 w-20">
                          <img
                            src={art.image}
                            alt=""
                            className="w-16 h-12 rounded-lg object-cover border border-gray-200"
                            onError={(e)=>{e.currentTarget.src='/assets/hospital-about-hero.jpg'}}
                          />
                        </td>
                        <td className="p-4 max-w-xs">
                          <div className="font-bold text-gray-900 leading-snug line-clamp-2">
                            {art.title}
                          </div>
                          <div className="text-xs text-gray-400 line-clamp-1 mt-0.5">
                            {art.excerpt}
                          </div>
                        </td>
                        <td className="p-4 whitespace-nowrap">
                          <span className="px-2.5 py-1 bg-blue-50 text-jalaramBlue rounded-full text-xs font-semibold">
                            {art.category}
                          </span>
                        </td>
                        <td className="p-4 whitespace-nowrap text-xs text-gray-700">
                          {art.author}
                        </td>
                        <td className="p-4 whitespace-nowrap text-xs text-gray-500">
                          {art.date}
                        </td>
                        <td className="p-4 whitespace-nowrap">
                          <button
                            onClick={() => handleToggleStatus(art)}
                            className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                              art.status === 'published'
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                            }`}
                            title="Click to toggle status"
                          >
                            {art.status === 'published' ? '✓ Published' : '✎ Draft'}
                          </button>
                        </td>
                        <td className="p-4 whitespace-nowrap text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEditArticleModal(art)}
                              className="px-3 py-1 bg-slate-100 hover:bg-jalaramBlue hover:text-white rounded-lg text-xs font-medium transition-all"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteArticle(art.id)}
                              className="px-2.5 py-1 text-red-600 hover:bg-red-50 rounded-lg text-xs font-medium transition-all"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: APPOINTMENTS & RECEPTION DESK                    */}
        {/* ======================================================== */}
        {activeTab === 'appointments' && (
          <div>
            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                <span className="text-xs font-semibold uppercase text-gray-400">Total Bookings</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">{appointments.length}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                <span className="text-xs font-semibold uppercase text-jalaramBlue">Today's Appointments</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-jalaramBlue mt-1">{todayCount}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                <span className="text-xs font-semibold uppercase text-emerald-600">Confirmed</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-1">{confirmedCount}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                <span className="text-xs font-semibold uppercase text-amber-600">Pending Review</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1">{pendingCount}</p>
              </div>
            </div>

            {/* Filter & Action Toolbar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  placeholder="Search patient, phone, ref..."
                  value={searchPatient}
                  onChange={(e) => setSearchPatient(e.target.value)}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none"
                />
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none"
                />
                {dateFilter && (
                  <button
                    onClick={() => setDateFilter('')}
                    className="text-xs text-gray-500 hover:text-gray-800"
                  >
                    Clear Date
                  </button>
                )}
                <div className="flex gap-1 bg-white p-1 rounded-xl border border-gray-200 text-xs">
                  {['All', 'Confirmed', 'Pending', 'Completed', 'Cancelled'].map(st => (
                    <button
                      key={st}
                      onClick={() => setAppointmentFilter(st)}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                        appointmentFilter === st
                          ? 'bg-jalaramBlue text-white shadow-sm'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setIsAddingWalkin(true)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-1.5"
                >
                  <span>+ Walk-in Booking</span>
                </button>
                <button
                  onClick={exportAppointmentsCSV}
                  className="px-3.5 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-xl text-xs transition-all flex items-center gap-1"
                >
                  <span>📥 Export CSV</span>
                </button>
              </div>
            </div>

            {/* Appointments Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                  <thead className="bg-slate-50 text-xs uppercase font-semibold text-gray-500 border-b border-gray-200">
                    <tr>
                      <th className="p-4">Ref ID</th>
                      <th className="p-4">Patient</th>
                      <th className="p-4">Department & Doctor</th>
                      <th className="p-4">Date & Time</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Quick Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredAppointments.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-gray-400">
                          No appointments match the selected filters.
                        </td>
                      </tr>
                    ) : (
                      filteredAppointments.map((appt) => (
                        <tr key={appt.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-4 font-mono font-bold text-xs text-jalaramBlue">
                            {appt.id}
                          </td>
                          <td className="p-4">
                            <div className="font-bold text-gray-900 leading-snug">
                              {appt.firstName} {appt.lastName}
                            </div>
                            <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                              <a href={`tel:${appt.phone}`} className="text-blue-600 hover:underline">
                                📞 {appt.phone}
                              </a>
                              {appt.email && <span>• {appt.email}</span>}
                            </div>
                            {appt.reason && (
                              <div className="text-[11px] text-gray-400 italic mt-0.5 line-clamp-1">
                                "{appt.reason}"
                              </div>
                            )}
                          </td>
                          <td className="p-4">
                            <div className="font-medium text-gray-800 text-xs">{appt.department}</div>
                            <div className="text-xs text-jalaramRed font-medium">{appt.doctor}</div>
                          </td>
                          <td className="p-4 whitespace-nowrap">
                            <div className="font-bold text-gray-900 text-xs">{appt.preferredDate}</div>
                            <div className="text-xs text-gray-500">{appt.preferredTime}</div>
                          </td>
                          <td className="p-4 whitespace-nowrap">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                              appt.status === 'Confirmed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : appt.status === 'Completed'
                                ? 'bg-blue-100 text-blue-800'
                                : appt.status === 'Cancelled'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {appt.status}
                            </span>
                          </td>
                          <td className="p-4 whitespace-nowrap text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {appt.status !== 'Confirmed' && (
                                <button
                                  onClick={() => handleUpdateApptStatus(appt.id, 'Confirmed')}
                                  className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-semibold"
                                  title="Confirm Appointment"
                                >
                                  ✓ Confirm
                                </button>
                              )}
                              {appt.status !== 'Completed' && (
                                <button
                                  onClick={() => handleUpdateApptStatus(appt.id, 'Completed')}
                                  className="px-2.5 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-semibold"
                                  title="Mark as Completed"
                                >
                                  Done
                                </button>
                              )}
                              <a
                                href={`https://wa.me/254${appt.phone.replace(/^0/, '').replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${appt.firstName}, this is Jalaram Hospital regarding your appointment ${appt.id} scheduled for ${appt.preferredDate} at ${appt.preferredTime}.`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold"
                                title="WhatsApp Patient"
                              >
                                💬
                              </a>
                              <button
                                onClick={() => handleUpdateApptStatus(appt.id, 'Cancelled')}
                                className="px-2 py-1 text-red-600 hover:bg-red-50 rounded-lg text-xs font-semibold"
                                title="Cancel Appointment"
                              >
                                ✕
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* MODAL: CREATE / EDIT BLOG POST                           */}
        {/* ======================================================== */}
        {isCreatingArticle && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {editingArticle ? 'Edit Health Article' : 'Create New Health Article'}
                  </h3>
                  <p className="text-xs text-gray-500">Post updates directly to jalaram.co.ke</p>
                </div>
                <button
                  onClick={() => setIsCreatingArticle(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center font-bold"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveArticle} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Article Title *</label>
                  <input
                    type="text"
                    required
                    value={articleForm.title}
                    onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                    placeholder="e.g. Free Cervical & Breast Cancer Screening Week"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Category</label>
                    <select
                      value={articleForm.category}
                      onChange={(e) => setArticleForm({ ...articleForm, category: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-jalaramBlue focus:outline-none"
                    >
                      <option value="Public Health">Public Health</option>
                      <option value="Equipment Update">Equipment Update</option>
                      <option value="Community Health">Community Health</option>
                      <option value="Service Update">Service Update</option>
                      <option value="Staff Update">Staff Update</option>
                      <option value="Wellness">Wellness & Prevention</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Author Name / Title</label>
                    <input
                      type="text"
                      value={articleForm.author}
                      onChange={(e) => setArticleForm({ ...articleForm, author: e.target.value })}
                      placeholder="e.g. Dr. Wanda (Oncology)"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Publish Date</label>
                    <input
                      type="date"
                      value={articleForm.date}
                      onChange={(e) => setArticleForm({ ...articleForm, date: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Read Time</label>
                    <input
                      type="text"
                      value={articleForm.readTime}
                      onChange={(e) => setArticleForm({ ...articleForm, readTime: e.target.value })}
                      placeholder="e.g. 4 min read"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none"
                    />
                  </div>
                </div>

                {/* Image Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Select Featured Image</label>
                  <select
                    value={articleForm.image}
                    onChange={(e) => setArticleForm({ ...articleForm, image: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-jalaramBlue focus:outline-none mb-2"
                  >
                    {AVAILABLE_BLOG_IMAGES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label} ({img.value})
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center gap-3">
                    <img
                      src={articleForm.image}
                      alt="Preview"
                      className="w-24 h-16 rounded-lg object-cover border border-gray-200"
                      onError={(e)=>{e.currentTarget.src='/assets/hospital-about-hero.jpg'}}
                    />
                    <div className="text-xs text-gray-500">
                      Live preview of chosen cover image.
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Excerpt / Summary *</label>
                  <textarea
                    rows="2"
                    required
                    value={articleForm.excerpt}
                    onChange={(e) => setArticleForm({ ...articleForm, excerpt: e.target.value })}
                    placeholder="Short 2-line summary shown on news cards..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-jalaramBlue focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                    Full Article Content (HTML / Text) *
                  </label>
                  <textarea
                    rows="6"
                    required
                    value={articleForm.content}
                    onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                    placeholder="<p>Full article body...</p>"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-jalaramBlue focus:outline-none"
                  />
                  <p className="text-[11px] text-gray-400 mt-1">
                    Supports HTML tags like &lt;p&gt;, &lt;h3&gt;, &lt;ul&gt;, &lt;li&gt;, &lt;strong&gt;.
                  </p>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="checkbox"
                      checked={articleForm.featured}
                      onChange={(e) => setArticleForm({ ...articleForm, featured: e.target.checked })}
                      className="w-4 h-4 text-jalaramBlue rounded"
                    />
                    <span className="font-semibold text-gray-800">Feature this story at top of blog</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <select
                      value={articleForm.status}
                      onChange={(e) => setArticleForm({ ...articleForm, status: e.target.value })}
                      className="px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-semibold"
                    >
                      <option value="published">Status: Published</option>
                      <option value="draft">Status: Draft</option>
                    </select>
                  </label>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setIsCreatingArticle(false)}
                    className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-xs sm:text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-jalaramBlue hover:bg-jalaramBlue/90 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md"
                  >
                    {editingArticle ? 'Update Article' : 'Publish Article Now'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* MODAL: ADD WALKIN APPOINTMENT                            */}
        {/* ======================================================== */}
        {isAddingWalkin && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Add Walk-in / Phone Booking</h3>
                  <p className="text-xs text-gray-500">Record a patient booking directly into reception</p>
                </div>
                <button
                  onClick={() => setIsAddingWalkin(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center font-bold"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddWalkinSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">First Name *</label>
                    <input
                      type="text"
                      required
                      value={walkinForm.firstName}
                      onChange={(e) => setWalkinForm({ ...walkinForm, firstName: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-xs sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Last Name</label>
                    <input
                      type="text"
                      value={walkinForm.lastName}
                      onChange={(e) => setWalkinForm({ ...walkinForm, lastName: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="07..."
                    value={walkinForm.phone}
                    onChange={(e) => setWalkinForm({ ...walkinForm, phone: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-xs sm:text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Department</label>
                    <select
                      value={walkinForm.department}
                      onChange={(e) => setWalkinForm({ ...walkinForm, department: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-xs bg-white"
                    >
                      {DEPARTMENTS_LIST.map((d, i) => (
                        <option key={i} value={d.name}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Doctor</label>
                    <select
                      value={walkinForm.doctor}
                      onChange={(e) => setWalkinForm({ ...walkinForm, doctor: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-xs bg-white"
                    >
                      <option value="First Available Specialist">First Available</option>
                      {DOCTORS_LIST.map(d => (
                        <option key={d.id} value={d.name}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Date</label>
                    <input
                      type="date"
                      value={walkinForm.preferredDate}
                      onChange={(e) => setWalkinForm({ ...walkinForm, preferredDate: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Time Slot</label>
                    <select
                      value={walkinForm.preferredTime}
                      onChange={(e) => setWalkinForm({ ...walkinForm, preferredTime: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-xs bg-white"
                    >
                      {TIME_SLOTS.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setIsAddingWalkin(false)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md"
                  >
                    Save Walk-in Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
