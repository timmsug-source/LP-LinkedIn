'use client'

import { useState } from 'react'
import { BUCHUNG_URL } from '@/components/BuchenKnopf'

/* Break-even-Rechner: Ab wie vielen zusätzlichen Bestellungen rechnet sich die
   Betreuung? Keine Prognose, nur eine Schwelle aus den eigenen Zahlen. */

type Schluessel = 'umsatz' | 'korb' | 'cr' | 'db' | 'anteil' | 'budget'

const FELDER: { key: Schluessel; label: string; einheit: '€' | '%'; hinweis?: string; start: string }[] = [
  { key: 'umsatz', label: 'Umsatz im Monat', einheit: '€', start: '30.000' },
  { key: 'korb', label: 'Ø Warenkorb', einheit: '€', start: '60' },
  { key: 'cr', label: 'Conversion-Rate', einheit: '%', hinweis: 'Bestellungen je 100 Besuche', start: '1,5' },
  { key: 'db', label: 'Deckungsbeitrag', einheit: '%', hinweis: 'nach Ware, Versand, Gebühren und Retouren', start: '30' },
  { key: 'anteil', label: 'Anteil Suche', einheit: '%', hinweis: 'aus Google und KI-Antworten, ohne Anzeigen', start: '35' },
  { key: 'budget', label: 'Budget im Monat', einheit: '€', hinweis: 'Betreuung ab 390 €', start: '390' },
]

const TAGE_PRO_MONAT = 30.4

/* Deutsche Eingaben lesen: „30.000“, „59,90“, „1,5“. Bei Euro ist der Punkt ein
   Tausendertrenner, außer bei „59.90“ (höchstens zwei Nachkommastellen). */
function lies(wert: string, einheit: '€' | '%'): number {
  let t = wert.trim().replace(/\s|€|%/g, '')
  if (einheit === '€' && !/^\d+\.\d{1,2}$/.test(t)) t = t.replace(/\./g, '')
  t = t.replace(',', '.')
  if (!/^\d+(\.\d+)?$/.test(t)) return NaN
  return Number(t)
}

const zahl = (n: number, stellen = 0) =>
  n.toLocaleString('de-DE', { minimumFractionDigits: stellen, maximumFractionDigits: stellen })

export default function Rechner() {
  const [werte, setWerte] = useState<Record<Schluessel, string>>(
    () => Object.fromEntries(FELDER.map((f) => [f.key, f.start])) as Record<Schluessel, string>,
  )

  const n = Object.fromEntries(FELDER.map((f) => [f.key, lies(werte[f.key], f.einheit)])) as Record<Schluessel, number>
  const gueltig =
    FELDER.every((f) => Number.isFinite(n[f.key]) && n[f.key] > 0) && n.cr <= 100 && n.db <= 100 && n.anteil <= 100

  let r: null | {
    bestellungen: number; besuche: number; suche: number; wertBesuch: number
    schwelle: number; proTag: number; zusatzBesuche: number; mehr: number
  } = null
  if (gueltig) {
    const cr = n.cr / 100
    const db = n.db / 100
    const bestellungen = n.umsatz / n.korb
    const besuche = bestellungen / cr
    const suche = besuche * (n.anteil / 100)
    const schwelle = Math.ceil(n.budget / (n.korb * db))
    const zusatzBesuche = Math.ceil(schwelle / cr)
    r = {
      bestellungen, besuche, suche,
      wertBesuch: n.korb * cr * db,
      schwelle,
      proTag: schwelle / TAGE_PRO_MONAT,
      zusatzBesuche,
      mehr: (zusatzBesuche / suche) * 100,
    }
  }

  /* Beim Verlassen des Feldes schön formatieren, z. B. 30000 → 30.000 */
  function formatiere(key: Schluessel, einheit: '€' | '%') {
    const v = lies(werte[key], einheit)
    if (!Number.isFinite(v)) return
    const stellen = Number.isInteger(v) ? 0 : einheit === '€' ? 2 : Math.min(2, String(v).split('.')[1].length)
    setWerte((w) => ({ ...w, [key]: zahl(v, stellen) }))
  }

  return (
    <section className="sp-rechner" id="rechner" aria-labelledby="sp-rechner-titel">
      <div className="sp-wrap">
        <div className="sp-rechner-box">
          <div className="sp-rechner-kopf">
            <h2 id="sp-rechner-titel" className="sp-h2">
              Ab wann rechnet sich SEO <span className="sp-gruen sp-nobr">für deinen Shop?</span>
            </h2>
            <p>
              Trag deine Zahlen ein. Der Rechner zeigt keine Prognose, sondern eine Schwelle: wie viele Bestellungen
              dein Shop zusätzlich braucht, damit sich die Betreuung rechnet. Voreingestellt sind Beispielwerte.
            </p>
          </div>

          <div className="sp-rechner-felder">
            {FELDER.map((f) => {
              const fehler = !Number.isFinite(n[f.key]) || n[f.key] <= 0 || (f.einheit === '%' && n[f.key] > 100)
              return (
                <div key={f.key} className="sp-feld">
                  <label htmlFor={`sp-r-${f.key}`} className="sp-feld-label">{f.label}</label>
                  <div className={`sp-feld-box${fehler ? ' sp-feld-box--fehler' : ''}`}>
                    <input
                      id={`sp-r-${f.key}`}
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      value={werte[f.key]}
                      aria-invalid={fehler}
                      aria-describedby={f.hinweis ? `sp-r-${f.key}-h` : undefined}
                      onChange={(e) => setWerte((w) => ({ ...w, [f.key]: e.target.value }))}
                      onBlur={() => formatiere(f.key, f.einheit)}
                    />
                    <span className="sp-feld-einheit" aria-hidden="true">{f.einheit}</span>
                  </div>
                  {f.hinweis && <p id={`sp-r-${f.key}-h`} className="sp-feld-hinweis">{f.hinweis}</p>}
                </div>
              )
            })}
          </div>
        </div>

        <div className="sp-rechner-ergebnis" aria-live="polite">
          {r ? (
            <>
              <div className="sp-rechner-heute">
                <p>
                  Heute sind es rund {zahl(Math.round(r.bestellungen))} Bestellungen aus {zahl(Math.round(r.besuche))} Besuchen
                  im Monat, {zahl(Math.round(r.suche))} davon aus der Suche.
                </p>
                <div className="sp-rechner-wert">
                  <span>Wert eines Besuchs</span>
                  <strong>{zahl(r.wertBesuch, 2)} €</strong>
                  <span>Deckungsbeitrag im Schnitt</span>
                </div>
              </div>

              <div className="sp-rechner-spalten">
                <div className="sp-rechner-spalte">
                  <p className="sp-rechner-label">Deine Betreuung rechnet sich ab</p>
                  <p className="sp-rechner-zahl">{zahl(r.schwelle)}</p>
                  <p className="sp-rechner-satz">
                    zusätzlichen Bestellungen im Monat, rund {zahl(r.proTag, 1)} am Tag
                  </p>
                </div>
                <div className="sp-rechner-spalte">
                  <p className="sp-rechner-label">Dafür braucht dein Shop</p>
                  <p className="sp-rechner-zahl">{zahl(r.zusatzBesuche)}</p>
                  <p className="sp-rechner-satz">
                    zusätzliche Besuche aus der Suche im Monat, {zahl(r.mehr, 1)} % mehr als heute
                  </p>
                </div>
              </div>
            </>
          ) : (
            <p className="sp-rechner-leer">Bitte in jedes Feld eine Zahl größer 0 eintragen, Prozentwerte bis 100.</p>
          )}

          <div className="sp-rechner-fuss">
            <p>
              Die Schwelle gilt, sobald die Arbeit wirkt. Bei SEO sind das meist 3 bis 6 Monate, je nach Shop,
              Wettbewerb und Umsetzung. Ob die Schwelle für deine Produkte erreichbar ist, sage ich dir im
              kostenlosen Shop-Check.
            </p>
            <a href={BUCHUNG_URL} className="sp-knopf sp-knopf--primaer" target="_blank" rel="noopener noreferrer">
              Shop-Check buchen
            </a>
          </div>

          <details className="sp-rechner-details">
            <summary>So rechnet der Rechner</summary>
            <ul>
              <li>Bestellungen heute: Umsatz ÷ Warenkorb. Besuche heute: Bestellungen ÷ Conversion-Rate.</li>
              <li>Wert eines Besuchs: Warenkorb × Conversion-Rate × Deckungsbeitrag.</li>
              <li>Schwelle: Budget ÷ (Warenkorb × Deckungsbeitrag), aufgerundet auf ganze Bestellungen.</li>
              <li>
                Zusätzliche Besuche: Schwelle ÷ Conversion-Rate, aufgerundet. Mehr als heute: zusätzliche Besuche ÷
                heutige Besuche aus der Suche.
              </li>
            </ul>
            <p>
              Annahmen: Zusätzliche Bestellungen haben denselben Warenkorb und Deckungsbeitrag wie heute, Besuche aus
              der Suche kaufen so oft wie der Durchschnitt deines Shops, Fixkosten bleiben gleich. Ein Monat hat im
              Schnitt 30,4 Tage. Das Ergebnis ist eine Rechnung mit deinen Zahlen, keine Prognose.
            </p>
          </details>
        </div>
      </div>
    </section>
  )
}
