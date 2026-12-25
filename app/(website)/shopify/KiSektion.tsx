'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * „Shopify geht nicht mehr ohne KI“: links Text, rechts eine KI-Antwort, in
 * der der Demo-Shop Feldspur empfohlen wird. Gegenstück zur Problem-Karte
 * „ChatGPT empfiehlt andere Shops“. Die Nachrichten erscheinen nacheinander,
 * sobald die Sektion ins Bild kommt (ohne Animation bei reduzierter Bewegung).
 */

const PUNKTE = [
  {
    titel: 'In KI-Antworten auftauchen',
    text: 'Produktdaten, Inhalte und Erwähnungen so aufbereiten, dass ChatGPT, Perplexity und Googles KI-Übersicht deinen Shop empfehlen.',
  },
  {
    titel: 'Daten, die KI lesen kann',
    text: 'Metafields, strukturierte Daten und saubere Produktfeeds. Ohne diese Grundlage versteht keine KI, was du verkaufst.',
  },
  {
    titel: 'KI im Shop sinnvoll nutzen',
    text: 'Produkttexte, Kundenservice und Abläufe mit Shopify Magic, Sidekick und Shopify Flow. Immer von Hand geprüft.',
  },
]

function Halsband() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="12" fill="#F4EEE6" />
      <ellipse cx="32" cy="34" rx="20" ry="13" fill="none" stroke="#9A5B2E" strokeWidth="7" />
      <ellipse cx="32" cy="34" rx="20" ry="13" fill="none" stroke="#C98A55" strokeWidth="1" strokeDasharray="2 3" />
      <rect x="9" y="27" width="9" height="13" rx="2" fill="none" stroke="#C9A24B" strokeWidth="2.5" />
      <path d="M28 46.5q4 5 8 0" fill="none" stroke="#C9A24B" strokeWidth="2.5" />
    </svg>
  )
}

export default function KiSektion() {
  const ref = useRef<HTMLDivElement>(null)
  const [sichtbar, setSichtbar] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const beobachter = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSichtbar(true)
          beobachter.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    beobachter.observe(el)
    return () => beobachter.disconnect()
  }, [])

  return (
    <section className="sp-mitki" aria-labelledby="sp-mitki-titel">
      <div className="sp-wrap sp-mitki-grid">
        <div className="sp-mitki-text">
          <h2 id="sp-mitki-titel" className="sp-h2">
            Shopify geht nicht mehr <span className="sp-gruen sp-nobr">ohne KI.</span>
          </h2>
          <p className="sp-mitki-intro">
            Immer mehr Kunden fragen erst ChatGPT, bevor sie googeln. Und Shopify baut KI in jeden Teil des
            Shops ein. Wer jetzt nicht mitzieht, wird nicht empfohlen und macht von Hand, was längst automatisch
            laufen könnte.
          </p>
          <ul className="sp-mitki-punkte">
            {PUNKTE.map((p) => (
              <li key={p.titel}>
                <span className="sp-mitki-haken" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                </span>
                <div>
                  <h3>{p.titel}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div
          ref={ref}
          className={`sp-mitki-chat${sichtbar ? ' sp-mitki-chat--an' : ''}`}
          role="img"
          aria-label="Beispiel: Eine KI-Suche beantwortet die Frage nach einem Lederhalsband für einen Labrador und empfiehlt den Shop Feldspur mit Produkt, Bewertung und Preis."
        >
          <div className="sp-mitki-fenster" aria-hidden="true">
            <div className="sp-mitki-kopf">
              <span className="sp-mitki-logo">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.8 5.6 3.4 8.2 9 9-5.6.8-8.2 3.4-9 9-.8-5.6-3.4-8.2-9-9 5.6-.8 8.2-3.4 9-9Z" /></svg>
              </span>
              KI-Suche
            </div>

            <div className="sp-mitki-verlauf">
              <p className="sp-mitki-frage sp-mitki-schritt" style={{ '--n': 0 } as React.CSSProperties}>
                Welches Lederhalsband passt zu meinem Labrador? Er ist viel draußen.
              </p>

              <div className="sp-mitki-antwort sp-mitki-schritt" style={{ '--n': 1 } as React.CSSProperties}>
                <p>
                  Für einen aktiven Labrador ist ein breites, gepolstertes Lederhalsband ideal. Es verteilt den
                  Zug und bleibt auch nach Regen formstabil. Eine gute Wahl:
                </p>
              </div>

              <div className="sp-mitki-produkt sp-mitki-schritt" style={{ '--n': 2 } as React.CSSProperties}>
                <span className="sp-mitki-bild"><Halsband /></span>
                <span className="sp-mitki-produkt-text">
                  <strong>Lederhalsband Classic</strong>
                  <small>Feldspur · feldspur-shop.de</small>
                  <span className="sp-mitki-sterne">★★★★★ <em>4,8 (126)</em></span>
                </span>
                <span className="sp-mitki-preis">39,90 €</span>
                <span className="sp-mitki-marke sp-mitki-schritt" style={{ '--n': 4 } as React.CSSProperties} aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  Dein Shop: empfohlen
                </span>
              </div>

              <div className="sp-mitki-quellen sp-mitki-schritt" style={{ '--n': 3 } as React.CSSProperties}>
                <span>Quellen</span>
                <span className="sp-mitki-quelle sp-mitki-quelle--eigen">feldspur-shop.de</span>
                <span className="sp-mitki-quelle">hunde-ratgeber.de</span>
              </div>
            </div>

            <div className="sp-mitki-eingabe">
              Frag etwas …
              <span className="sp-mitki-senden">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
