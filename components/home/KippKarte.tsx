'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Karte, die sich leicht zur Maus neigt (max. 5°). Nur mit feiner Maus und
 * ohne reduzierte Bewegung; animiert wird ausschließlich `transform`.
 */
const MAX_GRAD = 5

export default function KippKarte({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const bewegen = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.transform = `perspective(900px) rotateX(${(-y * MAX_GRAD * 2).toFixed(2)}deg) rotateY(${(x * MAX_GRAD * 2).toFixed(2)}deg)`
      })
    }
    const zurueck = () => {
      cancelAnimationFrame(frame)
      el.style.transform = ''
    }
    el.addEventListener('pointermove', bewegen)
    el.addEventListener('pointerleave', zurueck)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', bewegen)
      el.removeEventListener('pointerleave', zurueck)
    }
  }, [])

  return (
    <article ref={ref} className={`h-kipp ${className}`.trim()}>
      {children}
    </article>
  )
}
