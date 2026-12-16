'use client'

import { useEffect, useRef, useState } from 'react'
import { SCREENS } from './StoryScreens'

/**
 * Scroll-Story „Vom Suchergebnis bis zur Kasse“.
 *
 * Desktop: links ein fixiertes Gerät, rechts sechs Stationen. Die Station in
 * der Bildschirmmitte ist aktiv (IntersectionObserver), das Gerät blendet
 * ihren Screen ein. Mobil gibt es keine Sticky-Mechanik – jede Station zeigt
 * ihren Screen direkt über dem Text.
 *
 * Das Gerät auf dem Desktop ist eine optische Kopie und deshalb aria-hidden;
 * für Screenreader zählen die Stationen mit ihren eigenen Screens.
 */
export type Station = { titel: string; text: string }

export default function ScrollStory({ stationen }: { stationen: Station[] }) {
  const [aktiv, setAktiv] = useState(0)
  const [js, setJs] = useState(false)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    // Erst mit JavaScript werden Tipp-Effekte vorbereitet (h-story--js);
    // ohne bleibt aller Text sichtbar.
    setJs(true)
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (e.isIntersecting) setAktiv(Number((e.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className={`h-story${js ? ' h-story--js' : ''}`}>
      <div className="h-story-geraet" aria-hidden="true">
        <div className="h-browser h-story-browser">
          <div className="h-browser-leiste">
            <span className="h-browser-punkte"><i /><i /><i /></span>
            <span className="h-browser-url">{['suche', 'suche', 'ki-assistent', 'feldspur-shop.de/collections/leder', 'feldspur-shop.de/products/classic', 'feldspur-shop.de/cart'][aktiv]}</span>
            <span className="h-demo-marke">Demo</span>
          </div>
          <div className="h-story-screens">
            {SCREENS.map((Screen, i) => (
              <div key={i} className={`h-story-screen${i === aktiv ? ' aktiv' : ''}`}>
                <Screen />
              </div>
            ))}
          </div>
        </div>
        <ol className="h-story-punkte">
          {stationen.map((s, i) => <li key={s.titel} className={i === aktiv ? 'aktiv' : ''} />)}
        </ol>
      </div>

      <ol className="h-story-stationen">
        {stationen.map((s, i) => {
          const Screen = SCREENS[i]
          return (
            <li
              key={s.titel}
              ref={(el) => { refs.current[i] = el }}
              data-index={i}
              className={`h-station${i === aktiv ? ' aktiv' : ''}`}
            >
              <div className="h-station-screen">
                <div className="h-browser h-story-browser h-story-browser--klein">
                  <div className="h-story-screen aktiv"><Screen /></div>
                </div>
              </div>
              <span className="h-station-nr" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.titel}</h3>
              <p>{s.text}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
