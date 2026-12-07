
import React, { useEffect, useRef } from 'react'

import {
  Activity,
  Ambulance,
  Baby,
  Bandage,
  BriefcaseMedical,
  ClipboardPlus,
  Cross,
  Dna,
  Droplet,
  FlaskConical,
  HeartPulse,
  Hospital,
  Microscope,
  Pill,
  ShieldPlus,
  Stethoscope,
  Syringe,
  Thermometer,
  UserRound,
  Bone,
} from 'lucide-react'

import './MedicalBackground.css'

// Medical illustration collection
const medicalItems = [
  { Icon: Stethoscope, x: 7, y: 12, size: 48, depth: 0.9, duration: 12, delay: 0, kind: 'outline' },
  { Icon: Syringe, x: 24, y: 25, size: 38, depth: 1.3, duration: 15, delay: -4, kind: 'filled' },
  { Icon: HeartPulse, x: 45, y: 10, size: 54, depth: 0.7, duration: 17, delay: -7, kind: 'outline' },
  { Icon: Pill, x: 67, y: 20, size: 42, depth: 1.1, duration: 14, delay: -2, kind: 'filled' },
  { Icon: Microscope, x: 89, y: 13, size: 48, depth: 0.8, duration: 16, delay: -8, kind: 'outline' },

  { Icon: Hospital, x: 13, y: 49, size: 48, depth: 1.2, duration: 18, delay: -5, kind: 'filled' },
  { Icon: Activity, x: 35, y: 45, size: 40, depth: 0.6, duration: 13, delay: -3, kind: 'outline' },
  { Icon: FlaskConical, x: 57, y: 55, size: 44, depth: 1.1, duration: 17, delay: -9, kind: 'filled' },
  { Icon: UserRound, x: 79, y: 47, size: 48, depth: 0.8, duration: 15, delay: -6, kind: 'outline' },
  { Icon: Ambulance, x: 94, y: 60, size: 44, depth: 1.3, duration: 19, delay: -10, kind: 'filled' },

  { Icon: ShieldPlus, x: 5, y: 83, size: 44, depth: 0.7, duration: 16, delay: -3, kind: 'filled' },
  { Icon: Dna, x: 29, y: 79, size: 48, depth: 1.1, duration: 18, delay: -11, kind: 'outline' },
  { Icon: ClipboardPlus, x: 50, y: 90, size: 42, depth: 0.9, duration: 14, delay: -5, kind: 'filled' },
  { Icon: Baby, x: 73, y: 81, size: 44, depth: 1.2, duration: 17, delay: -7, kind: 'outline' },
  { Icon: Bone, x: 94, y: 91, size: 40, depth: 0.8, duration: 15, delay: -4, kind: 'filled' },

  { Icon: Thermometer, x: 19, y: 66, size: 34, depth: 1.1, duration: 14, delay: -8, kind: 'outline' },
  { Icon: Bandage, x: 83, y: 30, size: 36, depth: 1.3, duration: 16, delay: -6, kind: 'filled' },
  { Icon: Droplet, x: 38, y: 92, size: 32, depth: 0.8, duration: 13, delay: -2, kind: 'outline' },
  { Icon: BriefcaseMedical, x: 62, y: 35, size: 38, depth: 1.0, duration: 17, delay: -9, kind: 'filled' },
  { Icon: Cross, x: 3, y: 32, size: 34, depth: 0.9, duration: 15, delay: -5, kind: 'outline' },
]

function MedicalBackground({
  children,
  className = '',
}) {
  const backgroundRef = useRef(null)
  const animationFrame = useRef(null)
  const pointerPosition = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const element = backgroundRef.current

    if (!element) return

    const floatingItems = element.querySelectorAll('[data-parallax]')

    const updatePosition = () => {
      animationFrame.current = null

      floatingItems.forEach((item) => {
        const depth = Number(item.dataset.parallax)

        item.style.setProperty(
          '--move-x',
          `${pointerPosition.current.x * depth}px`
        )

        item.style.setProperty(
          '--move-y',
          `${pointerPosition.current.y * depth}px`
        )
      })
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return

      const rect = element.getBoundingClientRect()

      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height

      pointerPosition.current = {
        x: (x - 0.5) * -24,
        y: (y - 0.5) * -24,
      }

      if (animationFrame.current !== null) return

      animationFrame.current = requestAnimationFrame(updatePosition)
    }

    const resetPosition = () => {
      pointerPosition.current = { x: 0, y: 0 }

      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current)
      }

      animationFrame.current = requestAnimationFrame(updatePosition)
    }

    element.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    })

    element.addEventListener('pointerleave', resetPosition)

    return () => {
      element.removeEventListener('pointermove', handlePointerMove)
      element.removeEventListener('pointerleave', resetPosition)

      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current)
      }
    }
  }, [])

  return (
    <div
      ref={backgroundRef}
      className={`medical-background ${className}`}
    >
      {/* BACKGROUND DECORATION */}
      <div className="medical-background__art" aria-hidden="true">

        {/* Soft color gradients */}
        <div className="medical-glow medical-glow--blue" />
        <div className="medical-glow medical-glow--red" />
        <div className="medical-glow medical-glow--cyan" />

        {/* ECG decorative line */}
        <svg
          className="medical-ecg"
          viewBox="0 0 1000 150"
          preserveAspectRatio="none"
        >
          <path
            d="M0 75 H180 L210 75 L230 50 L250 110 L275 15 L300 130 L325 75 H480 L510 75 L530 50 L550 110 L575 15 L600 130 L625 75 H1000"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>

        {/* Floating medical icons */}
        <div className="medical-icons-layer">
          {medicalItems.map((item, index) => {
            const Icon = item.Icon

            return (
              <div
                key={index}
                className={`medical-float medical-float--${item.kind}`}
                data-parallax={item.depth}
                style={{
                  '--x': `${item.x}%`,
                  '--y': `${item.y}%`,
                  '--size': `${item.size}px`,
                  '--duration': `${item.duration}s`,
                  '--delay': `${item.delay}s`,
                }}
              >
                <div className="medical-float__inner">
                  <Icon
                    size={item.size}
                    strokeWidth={1.5}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Small ambient particles */}
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className="medical-particle"
            style={{
              '--particle-x': `${(index * 37 + 11) % 100}%`,
              '--particle-y': `${(index * 53 + 7) % 100}%`,
              '--particle-duration': `${8 + (index % 7) * 2}s`,
              '--particle-delay': `${-index * 1.3}s`,
            }}
          />
        ))}

        {/* Soft grid */}
        <div className="medical-grid" />

      </div>

      {/* ACTUAL WEBSITE CONTENT */}
      <div className="medical-background__content">
        {children}
      </div>
    </div>
  )
}

export default MedicalBackground
