import React from 'react'
import Router from './components/Router'
import { ToastProvider } from './components/ToastProvider'

export default function App() {
  return (
    <ToastProvider>
      <Router />
    </ToastProvider>
  )
}
