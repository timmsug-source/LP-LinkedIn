'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Hülle um die drei Ablauf-Schritte. Setzt beim Scrollen `--h-fuellung`
 * (0 bis 1); die Verbindungslinie liest den Wert und skaliert sich per
 * `transform`. Ohne JavaScript oder bei reduzierter Bewegung bleibt die
 * Linie voll (Standardwert 1 im CSS).
 */
export default function AblaufLinie({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const messen = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const start = window.innerHeight * 0.85
      const strecke = r.height + window.innerHeight * 0.35
      const wert = Math.min(1, Math.max(0, (start - r.top) / strecke))
      el.style.setProperty('--h-fuellung', wert.toFixed(3))
    }
    const planen = () => {
      if (!frame) frame = requestAnimationFrame(messen)
    }
    messen()
    window.addEventListener('scroll', planen, { passive: true })
    window.addEventListener('resize', planen)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', planen)
      window.removeEventListener('resize', planen)
    }
  }, [])

  return (
    <div ref={ref} className="h-ablauf-huelle">
      <span className="h-ablauf-linie" aria-hidden="true"><span /></span>
      <ol className="h-ablauf-liste">{children}</ol>
    </div>
  )
}
