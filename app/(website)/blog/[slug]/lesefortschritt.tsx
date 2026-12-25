'use client'

import { useEffect, useRef } from 'react'

/**
 * Lesefortschritt: dünner grüner Balken direkt unter der fixierten Navigation.
 *
 * Gemessen wird nur der Artikeltext (.post-content): 0 %, wenn sein Anfang
 * unter der Navigation ankommt, 100 %, wenn sein Ende am unteren Fensterrand
 * steht. Der Balken wird per transform skaliert und direkt am DOM-Element
 * gesetzt, so rendert React beim Scrollen nicht neu.
 */
export default function Lesefortschritt() {
  const balken = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const text = document.querySelector('.post-content')
    const el = balken.current
    if (!text || !el) return

    let geplant = false
    const messen = () => {
      geplant = false
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 0
      const r = text.getBoundingClientRect()
      const strecke = r.height - (window.innerHeight - nav)
      const anteil = strecke <= 0 ? (r.top < nav ? 1 : 0) : (nav - r.top) / strecke
      el.style.transform = `scaleX(${Math.min(1, Math.max(0, anteil))})`
    }
    const anfordern = () => {
      if (!geplant) {
        geplant = true
        requestAnimationFrame(messen)
      }
    }

    messen()
    window.addEventListener('scroll', anfordern, { passive: true })
    window.addEventListener('resize', anfordern)
    return () => {
      window.removeEventListener('scroll', anfordern)
      window.removeEventListener('resize', anfordern)
    }
  }, [])

  return (
    <div className="post-fortschritt" aria-hidden="true">
      <div ref={balken} className="post-fortschritt-balken" />
    </div>
  )
}
