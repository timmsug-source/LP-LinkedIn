'use client'

import { useEffect, useRef, useState } from 'react'
import Halsband, { FARBEN } from './Halsband'
import { IconMinus, IconPlus, IconSchliessen, IconWarenkorb, Sterne } from './Icons'

/**
 * Interaktive Demo-Produktseite im Hero: Shop „Feldspur“, frei erfunden.
 *
 * Farbe, Größe und Menge sind echte Buttons; „In den Warenkorb“ füllt einen
 * Warenkorb-Drawer mit Versandschwellen-Balken und Cross-Sell. Der Drawer
 * holt den Fokus, schließt mit Esc und gibt den Fokus zurück an den Knopf.
 *
 * Kein Product-, Offer- oder Review-Schema: Das Produkt gibt es nicht.
 */
const PREIS = 39.9
const LEINE = { id: 'leine', name: 'Leine Classic', preis: 24.9 }
const SCHWELLE = 49
const GROESSEN = ['S', 'M', 'L'] as const

type Posten = { schluessel: string; name: string; detail: string; preis: number; menge: number; farbe?: string }

export const euro = (n: number) => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })

export function VersandBalken({ summe }: { summe: number }) {
  const anteil = Math.min(1, summe / SCHWELLE)
  const fehlt = Math.max(0, SCHWELLE - summe)
  return (
    <div className="h-versand">
      <p className="h-versand-text" aria-live="polite">
        {fehlt > 0 ? (
          <>Noch <strong>{euro(fehlt)}</strong> bis zum kostenlosen Versand</>
        ) : (
          <><strong>Kostenloser Versand</strong> ist freigeschaltet</>
        )}
      </p>
      <span className="h-versand-spur" aria-hidden="true">
        <span className="h-versand-fuellung" style={{ transform: `scaleX(${anteil})` }} />
      </span>
    </div>
  )
}

export default function DemoProduktseite() {
  const [farbe, setFarbe] = useState(FARBEN[0])
  const [groesse, setGroesse] = useState<(typeof GROESSEN)[number]>('M')
  const [menge, setMenge] = useState(1)
  const [korb, setKorb] = useState<Posten[]>([])
  const [offen, setOffen] = useState(false)

  const knopfRef = useRef<HTMLButtonElement>(null)
  const schliessenRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  const anzahl = korb.reduce((s, p) => s + p.menge, 0)
  const summe = korb.reduce((s, p) => s + p.menge * p.preis, 0)
  const hatLeine = korb.some((p) => p.schluessel === LEINE.id)

  function hinzufuegen(p: Posten) {
    setKorb((alt) => {
      const vorhanden = alt.find((x) => x.schluessel === p.schluessel)
      if (vorhanden) return alt.map((x) => (x === vorhanden ? { ...x, menge: x.menge + p.menge } : x))
      return [...alt, p]
    })
  }

  function inDenWarenkorb() {
    hinzufuegen({
      schluessel: `halsband-${farbe.name}-${groesse}`,
      name: 'Lederhalsband Classic',
      detail: `${farbe.name} · Größe ${groesse}`,
      preis: PREIS,
      menge,
      farbe: farbe.wert,
    })
    setOffen(true)
  }

  // Der Fokus geht erst nach dem Rendern zurück: Solange der Drawer offen
  // ist, steht die Produktseite auf `inert` und nimmt keinen Fokus an.
  const warOffen = useRef(false)
  function schliessen() {
    setOffen(false)
  }
  useEffect(() => {
    if (warOffen.current && !offen) knopfRef.current?.focus()
    warOffen.current = offen
  }, [offen])

  // Fokus in den Drawer, Esc schließt, Tab bleibt im Drawer.
  useEffect(() => {
    if (!offen) return
    schliessenRef.current?.focus()
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        schliessen()
        return
      }
      if (e.key !== 'Tab' || !drawerRef.current) return
      const fokusierbar = drawerRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
      if (!fokusierbar.length) return
      const erstes = fokusierbar[0]
      const letztes = fokusierbar[fokusierbar.length - 1]
      if (e.shiftKey && document.activeElement === erstes) {
        e.preventDefault()
        letztes.focus()
      } else if (!e.shiftKey && document.activeElement === letztes) {
        e.preventDefault()
        erstes.focus()
      }
    }
    document.addEventListener('keydown', taste)
    return () => document.removeEventListener('keydown', taste)
  }, [offen])

  return (
    <div className="h-browser h-pdp-rahmen">
      <div className="h-browser-leiste" aria-hidden="true">
        <span className="h-browser-punkte"><i /><i /><i /></span>
        <span className="h-browser-url">feldspur-shop.de/products/lederhalsband-classic</span>
        <span className="h-demo-marke">Demo</span>
      </div>

      <div className="h-pdp" inert={offen || undefined}>
        <p className="h-pdp-ansage">Kostenloser Versand ab 49 € · 30 Tage Rückgabe</p>
        <div className="h-pdp-kopf">
          <span className="h-pdp-logo">FELDSPUR</span>
          <span className="h-pdp-korb">
            <IconWarenkorb groesse={18} />
            <span className="h-pdp-korb-zahl" aria-live="polite">
              <span className="h-sr">Warenkorb: </span>{anzahl}<span className="h-sr"> Artikel</span>
            </span>
          </span>
        </div>

        <div className="h-pdp-inhalt">
          <div className="h-pdp-bild">
            <Halsband farbe={farbe.wert} />
          </div>

          <div className="h-pdp-info">
            <p className="h-pdp-pfad">Hunde · Halsbänder · Leder</p>
            <p className="h-pdp-titel">Lederhalsband Classic</p>
            <p className="h-pdp-bewertung">
              <Sterne wert={5} /> <span>4,8 · 126 Bewertungen</span>
            </p>
            <p className="h-pdp-preis">
              {euro(PREIS)} <span>inkl. MwSt., zzgl. Versand</span>
            </p>

            <fieldset className="h-pdp-wahl">
              <legend>Farbe: <strong>{farbe.name}</strong></legend>
              <div className="h-pdp-farben">
                {FARBEN.map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    className="h-pdp-farbe"
                    style={{ '--h-farbe': f.wert } as React.CSSProperties}
                    aria-label={`Farbe ${f.name}`}
                    aria-pressed={farbe.name === f.name}
                    onClick={() => setFarbe(f)}
                  />
                ))}
              </div>
            </fieldset>

            <div className="h-pdp-reihe">
              <fieldset className="h-pdp-wahl">
                <legend>Größe</legend>
                <div className="h-pdp-groessen">
                  {GROESSEN.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className="h-pdp-groesse"
                      aria-label={`Größe ${g}`}
                      aria-pressed={groesse === g}
                      onClick={() => setGroesse(g)}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="h-pdp-wahl">
                <legend>Menge</legend>
                <div className="h-pdp-menge">
                  <button type="button" aria-label="Menge verringern" onClick={() => setMenge((m) => Math.max(1, m - 1))} disabled={menge <= 1}>
                    <IconMinus groesse={14} />
                  </button>
                  <output aria-live="polite">{menge}</output>
                  <button type="button" aria-label="Menge erhöhen" onClick={() => setMenge((m) => Math.min(9, m + 1))} disabled={menge >= 9}>
                    <IconPlus groesse={14} />
                  </button>
                </div>
              </fieldset>
            </div>

            <button ref={knopfRef} type="button" className="h-pdp-kaufen" onClick={inDenWarenkorb}>
              In den Warenkorb
            </button>
          </div>
        </div>
      </div>

      {/* Warenkorb-Drawer */}
      <div className={`h-drawer-schleier${offen ? ' h-drawer-schleier--offen' : ''}`} onClick={schliessen} aria-hidden="true" />
      <div
        ref={drawerRef}
        className={`h-drawer${offen ? ' h-drawer--offen' : ''}`}
        role="dialog"
        aria-label="Warenkorb (Demo)"
        aria-hidden={!offen}
        inert={!offen || undefined}
      >
        <div className="h-drawer-kopf">
          <p>Warenkorb <span>({anzahl})</span></p>
          <button ref={schliessenRef} type="button" className="h-drawer-zu" aria-label="Warenkorb schließen" onClick={schliessen}>
            <IconSchliessen groesse={18} />
          </button>
        </div>

        <VersandBalken summe={summe} />

        <ul className="h-drawer-liste">
          {korb.map((p) => (
            <li key={p.schluessel}>
              <span className="h-drawer-bild">
                {p.farbe ? <Halsband farbe={p.farbe} /> : <span className="h-leine-mini" aria-hidden="true" />}
              </span>
              <span className="h-drawer-name">
                {p.name}
                <small>{p.detail} · {p.menge}×</small>
              </span>
              <span className="h-drawer-preis">{euro(p.preis * p.menge)}</span>
            </li>
          ))}
        </ul>

        {!hatLeine && (
          <div className="h-drawer-cross">
            <span className="h-leine-mini" aria-hidden="true" />
            <span>
              <small>Passt dazu</small>
              {LEINE.name} · {euro(LEINE.preis)}
            </span>
            <button
              type="button"
              onClick={() => hinzufuegen({ schluessel: LEINE.id, name: LEINE.name, detail: 'Cognac · 1,5 m', preis: LEINE.preis, menge: 1 })}
            >
              Hinzufügen
            </button>
          </div>
        )}

        <div className="h-drawer-fuss">
          <p><span>Zwischensumme</span><strong>{euro(summe)}</strong></p>
          <button type="button" className="h-pdp-kaufen" onClick={schliessen}>
            Zur Kasse <small>(Demo)</small>
          </button>
        </div>
      </div>
    </div>
  )
}
