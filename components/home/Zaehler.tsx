'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Kennzahl, die beim Einblenden hochzählt. Im HTML steht von Anfang an der
 * echte Wert – ohne JavaScript, für Suchmaschinen und bei reduzierter
 * Bewegung bleibt er einfach stehen. Gezählt wird nur, wenn die Kachel beim
 * Laden noch außerhalb des Sichtfelds liegt.
 */
export default function Zaehler({
  wert,
  nachkommastellen = 0,
  suffix = '',
}: {
  wert: number
  nachkommastellen?: number
  suffix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [anzeige, setAnzeige] = useState(wert)
  const format = (n: number) =>
    n.toLocaleString('de-DE', { minimumFractionDigits: nachkommastellen, maximumFractionDigits: nachkommastellen })

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    setAnzeige(0)
    let frame = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const dauer = 1400
        const t0 = performance.now()
        const schritt = (t: number) => {
          const p = Math.min(1, (t - t0) / dauer)
          const weich = 1 - Math.pow(1 - p, 3)
          setAnzeige(wert * weich)
          if (p < 1) frame = requestAnimationFrame(schritt)
        }
        frame = requestAnimationFrame(schritt)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [wert])

  return (
    <span ref={ref} className="h-zaehler">
      {/* Für Screenreader immer der Endwert, nicht die Zwischenstände. */}
      <span aria-hidden="true">{format(anzeige)}{suffix}</span>
      <span className="h-sr">{format(wert)}{suffix}</span>
    </span>
  )
}
