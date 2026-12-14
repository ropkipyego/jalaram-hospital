import React, { useEffect } from 'react'
import { navigateTo } from '../components/Router'
import { ShieldCheck } from 'lucide-react'

// Backwards-compatible route component. The former dashboard used hard-coded PINs
// and browser localStorage, so it must never be used for real hospital records.
export default function AdminDashboard() {
  useEffect(() => {
    navigateTo('/staff')
  }, [])

  return (
    <main className="min-h-screen bg-slate-950 text-white grid place-items-center p-6">
      <div className="text-center">
        <ShieldCheck className="w-10 h-10 mx-auto mb-4 text-sky-300" aria-hidden="true" />
        <h1 className="text-xl font-semibold">Opening the secure staff workspace…</h1>
      </div>
    </main>
  )
}
