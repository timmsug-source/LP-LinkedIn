'use client'

import { useEffect, useRef } from 'react'

/**
 * Weicher Lichtkegel, der im Hero dem Mauszeiger folgt.
 *
 * Die Position landet als CSS-Variable am Elternelement; der Verlauf selbst
 * ist reines CSS (.h-licht). Nur bei feiner Maus und ohne reduzierte
 * Bewegung – auf Touch-Geräten und für alle anderen bleibt es ein ruhiger,
 * fester Schein.
 */
export default function CursorLicht() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const licht = ref.current
    const buehne = licht?.parentElement
    if (!licht || !buehne) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const bewegen = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = buehne.getBoundingClientRect()
        licht.style.setProperty('--h-lx', `${e.clientX - r.left}px`)
        licht.style.setProperty('--h-ly', `${e.clientY - r.top}px`)
        licht.classList.add('h-licht--aktiv')
      })
    }
    const verlassen = () => licht.classList.remove('h-licht--aktiv')
    buehne.addEventListener('pointermove', bewegen)
    buehne.addEventListener('pointerleave', verlassen)
    return () => {
      cancelAnimationFrame(frame)
      buehne.removeEventListener('pointermove', bewegen)
      buehne.removeEventListener('pointerleave', verlassen)
    }
  }, [])

  return <div ref={ref} className="h-licht" aria-hidden="true" />
}
