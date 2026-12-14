import React, { useState } from 'react'
import { CalendarDays, Clock3, ShieldCheck } from 'lucide-react'
import BookAppointment from './BookAppointment'
import Modal from './Modal'

export default function AppointmentBookingLauncher({ initialDepartment = '', initialDoctor = '' }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <section id="book-appointment" className="bg-gradient-to-br from-blue-50 via-white to-red-50/40 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_20px_60px_rgba(15,55,100,0.09)] sm:p-10">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-jalaramBlue"><CalendarDays size={14}/> Patient appointments</p>
                <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Request an appointment</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">Choose your preferred clinic, date and time. Our team will contact you to confirm availability.</p>
                <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5"><Clock3 size={15}/> 24/7 emergency line available</span>
                  <span className="inline-flex items-center gap-1.5"><ShieldCheck size={15}/> Request reviewed by hospital staff</span>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-jalaramBlue px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jalaramBlue">
                <CalendarDays size={18}/> Request appointment
              </button>
            </div>
          </div>
        </div>
      </section>
      <Modal open={open} onClose={() => setOpen(false)} title="Appointment request" description="Complete the form and our team will contact you to confirm." size="max-w-5xl">
        <BookAppointment initialDepartment={initialDepartment} initialDoctor={initialDoctor} />
      </Modal>
    </>
  )
}
