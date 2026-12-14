import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)
const TOAST_DURATION = 10000

export function ToastProvider({ children }) {
  const [items, setItems] = useState([])

  const dismiss = useCallback((id) => {
    setItems(current => current.filter(item => item.id !== id))
  }, [])

  const notify = useCallback(({ title, message = '', type = 'success', duration = TOAST_DURATION }) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    setItems(current => [...current.slice(-2), { id, title, message, type, duration }])
    return id
  }, [])

  useEffect(() => {
    if (!items.length) return undefined
    const timers = items.map(item => window.setTimeout(() => dismiss(item.id), item.duration))
    return () => timers.forEach(window.clearTimeout)
  }, [items, dismiss])

  return (
    <ToastContext.Provider value={{ notify, dismiss }}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[min(92vw,390px)] flex-col gap-3" aria-live="polite" aria-relevant="additions">
        {items.map(item => {
          const Icon = item.type === 'error' ? AlertCircle : item.type === 'info' ? Info : CheckCircle2
          const tone = item.type === 'error'
            ? 'border-red-200 bg-white text-red-800'
            : item.type === 'info'
              ? 'border-blue-200 bg-white text-blue-800'
              : 'border-emerald-200 bg-white text-emerald-800'
          return (
            <div key={item.id} role={item.type === 'error' ? 'alert' : 'status'} className={`pointer-events-auto overflow-hidden rounded-2xl border shadow-[0_16px_50px_rgba(15,23,42,0.18)] ${tone}`}>
              <div className="flex items-start gap-3 p-4">
                <Icon size={21} className="mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold leading-5">{item.title}</p>
                  {item.message && <p className="mt-1 text-sm leading-5 text-slate-600">{item.message}</p>}
                </div>
                <button type="button" onClick={() => dismiss(item.id)} aria-label="Dismiss notification" className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                  <X size={17} />
                </button>
              </div>
              <div className="h-1.5 bg-slate-100">
                <div className="toast-countdown h-full origin-left" style={{ animationDuration: `${item.duration}ms` }} />
              </div>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside ToastProvider')
  return context
}
