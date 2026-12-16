'use client'

import { useState } from 'react'
import Halsband, { FARBEN } from './Halsband'
import { IconBlitz, IconLieferung, IconRueckgabe, IconSchild, IconSchloss, Sterne } from './Icons'
import { VersandBalken, euro } from './DemoProduktseite'

/**
 * Conversion-Schaltpult: Schalter links, Mini-Produktseite rechts.
 *
 * Bewusst ohne Zahlen – keine erfundenen Prozente oder Versprechen, nur
 * was sich an der Seite sichtbar ändert. Die Schalter sind echte Buttons
 * mit role="switch".
 */
const SCHALTER = [
  { id: 'bewertungen', titel: 'Bewertungen', text: 'Sterne und echte Stimmen direkt am Produkt' },
  { id: 'versand', titel: 'Versandschwelle', text: 'Ankündigungsleiste und Fortschrittsbalken' },
  { id: 'lieferdatum', titel: 'Lieferdatum', text: 'Konkreter Termin statt „2–4 Werktage“' },
  { id: 'express', titel: 'Express-Checkout', text: 'Bezahlen mit einem Klick' },
  { id: 'cross', titel: 'Cross-Selling', text: 'Passende Ergänzung zum Produkt' },
  { id: 'kaufleiste', titel: 'Fixierte Kaufleiste (mobil)', text: 'Der Kaufen-Knopf bleibt immer sichtbar' },
  { id: 'siegel', titel: 'Vertrauenssiegel', text: 'Rückgabe, sichere Zahlung, Versand aus Deutschland' },
] as const

type Id = (typeof SCHALTER)[number]['id']

const PREIS = 39.9

export default function Schaltpult() {
  const [an, setAn] = useState<Record<Id, boolean>>({
    bewertungen: false,
    versand: false,
    lieferdatum: false,
    express: false,
    cross: false,
    kaufleiste: false,
    siegel: false,
  })
  const umschalten = (id: Id) => setAn((s) => ({ ...s, [id]: !s[id] }))
  const anzahl = Object.values(an).filter(Boolean).length

  return (
    <div className="h-pult">
      <div className="h-pult-schalter">
        <p className="h-pult-zaehler" aria-live="polite">{anzahl} von {SCHALTER.length} Features aktiv</p>
        <ul>
          {SCHALTER.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                role="switch"
                aria-checked={an[s.id]}
                className="h-schalter"
                onClick={() => umschalten(s.id)}
              >
                <span className="h-schalter-text">
                  <span className="h-schalter-titel">{s.titel}</span>
                  <span className="h-schalter-sub">{s.text}</span>
                </span>
                <span className="h-schalter-knopf" aria-hidden="true"><span /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="h-pult-vorschau">
        <div className="h-telefon">
          <div className="h-telefon-screen">
            {an.versand && <p className="h-mini-ansage">Kostenloser Versand ab 49 €</p>}
            <div className="h-mini-kopf">
              <span>FELDSPUR</span>
              <span className="h-demo-marke">Demo</span>
            </div>
            <div className="h-mini-scroll">
              <div className="h-mini-bild"><Halsband farbe={FARBEN[0].wert} /></div>
              <p className="h-mini-titel">Lederhalsband Classic</p>
              {an.bewertungen && (
                <p className="h-mini-sterne h-mini-neu"><Sterne wert={5} groesse={12} /> 4,8 · 126 Bewertungen</p>
              )}
              <p className="h-mini-preis">{euro(PREIS)} <span>inkl. MwSt.</span></p>
              {an.lieferdatum && (
                <p className="h-mini-liefer h-mini-neu"><IconLieferung groesse={14} /> Bestellt bis 14 Uhr, Lieferung Do.–Fr.</p>
              )}
              {an.versand && (
                <div className="h-mini-neu"><VersandBalken summe={PREIS} /></div>
              )}
              <span className="h-mini-kaufen">In den Warenkorb</span>
              {an.express && (
                <span className="h-mini-express h-mini-neu"><IconBlitz groesse={14} /> Express-Checkout</span>
              )}
              {an.siegel && (
                <ul className="h-mini-siegel h-mini-neu">
                  <li><IconRueckgabe groesse={13} /> 30 Tage Rückgabe</li>
                  <li><IconSchloss groesse={13} /> Sichere Zahlung</li>
                  <li><IconSchild groesse={13} /> Versand aus Deutschland</li>
                </ul>
              )}
              {an.cross && (
                <div className="h-mini-cross h-mini-neu">
                  <span className="h-leine-mini" aria-hidden="true" />
                  <span><small>Passt dazu</small>Leine Classic · 24,90 €</span>
                  <span className="h-mini-plus" aria-hidden="true">+</span>
                </div>
              )}
              {an.bewertungen && (
                <div className="h-mini-stimmen h-mini-neu">
                  <blockquote>
                    <Sterne wert={5} groesse={11} />
                    <p>„Sitzt perfekt, auch nach Monaten im Training wie neu.“</p>
                    <cite>Anna, Demo-Bewertung</cite>
                  </blockquote>
                  <blockquote>
                    <Sterne wert={5} groesse={11} />
                    <p>„Schnell geliefert, das Leder riecht richtig gut.“</p>
                    <cite>Jonas, Demo-Bewertung</cite>
                  </blockquote>
                </div>
              )}
              <p className="h-mini-text">Vegetabil gegerbtes Rindleder, Messing-D-Ring, handvernäht. In drei Farben und Größen.</p>
            </div>
            {an.kaufleiste && (
              <div className="h-mini-leiste h-mini-neu">
                <span>{euro(PREIS)}</span>
                <span className="h-mini-kaufen">In den Warenkorb</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
