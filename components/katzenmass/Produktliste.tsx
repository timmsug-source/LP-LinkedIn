'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { Produktkarte } from './Bausteine'
import { FILTER, KATZEN, LISTE, SORTIERUNGEN, type Filtergruppe, type Sortierung } from './daten'

type Auswahl = Record<Filtergruppe, number | null>

/**
 * Filter, Sortierung und Produktliste der Kategorieseite. Je Gruppe ist
 * höchstens ein Filter aktiv, die Gruppen lassen sich kombinieren. Die Adresse
 * bleibt dabei gleich. Der Ausgangszustand steht vollständig im HTML.
 */
export default function Produktliste() {
  const [auswahl, setAuswahl] = useState<Auswahl>({ hoehe: null, stamm: null, extra: null })
  const [sort, setSort] = useState<Sortierung>('empf')
  const [katze, setKatze] = useState(3)
  const [offen, setOffen] = useState(false)
  const anzahlRef = useRef<HTMLHeadingElement>(null)

  const aktiv = FILTER.flatMap((f) => {
    const i = auswahl[f.gruppe]
    return i === null ? [] : [{ gruppe: f.gruppe, ...f.optionen[i] }]
  })

  const vergleiche = SORTIERUNGEN.find((s) => s.wert === sort)?.vergleiche
  const treffer = LISTE.filter((p) => aktiv.every((f) => f.passt(p)))
  const produkte = vergleiche ? [...treffer].sort(vergleiche) : treffer

  function entferne(gruppe: Filtergruppe) {
    setAuswahl((a) => ({ ...a, [gruppe]: null }))
    // Der Knopf verschwindet – ohne das hier stünde die Tastatur wieder am Seitenanfang.
    anzahlRef.current?.focus()
  }

  return (
    <>
      <section className="km-filter">
        <div className="km-filter-innen">
          <button type="button" className="km-filter-klappe" onClick={() => setOffen(!offen)} aria-expanded={offen} aria-controls="km-filter">
            {offen ? 'Filter schließen' : 'Filtern und sortieren'}
          </button>
          <div id="km-filter" className={offen ? 'km-filter-gruppen km-offen' : 'km-filter-gruppen'}>
            {FILTER.map((f) => (
              <fieldset key={f.gruppe}>
                <legend>{f.titel}</legend>
                <div className="km-chips">
                  {f.optionen.map((o, i) => (
                    <button
                      key={o.label}
                      type="button"
                      className="km-chip"
                      aria-pressed={auswahl[f.gruppe] === i}
                      onClick={() => setAuswahl((a) => ({ ...a, [f.gruppe]: a[f.gruppe] === i ? null : i }))}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
            <label className="km-sortieren">
              Sortieren nach
              <select value={sort} onChange={(e) => setSort(e.target.value as Sortierung)}>
                {SORTIERUNGEN.map((s) => <option key={s.wert} value={s.wert}>{s.label}</option>)}
              </select>
            </label>
          </div>
          <div className="km-stand">
            <div className="km-stand-treffer">
              <h2 ref={anzahlRef} tabIndex={-1} aria-live="polite">{produkte.length === 1 ? '1 Modell' : `${produkte.length} Modelle`}</h2>
              {aktiv.map((f) => (
                <button key={f.gruppe} type="button" className="km-aktiver-filter" aria-label={`Filter entfernen: ${f.label}`} onClick={() => entferne(f.gruppe)}>
                  {f.label} ×
                </button>
              ))}
            </div>
            <fieldset className="km-vergleichskatze">
              <legend>Katze zum Vergleich</legend>
              {KATZEN.map((k, i) => (
                <button key={k.label} type="button" className="km-chip" aria-pressed={katze === i} onClick={() => setKatze(i)}>{k.label}</button>
              ))}
            </fieldset>
          </div>
        </div>
      </section>

      <section aria-label="Produkte" className="km-produkte">
        <div className="km-liste km-liste-48">
          {produkte.map((p, i) => (
            <Produktkarte key={p.id} raum={272} hoehe={p.hoehe} bild={p.bild} alt={p.alt} x="56%" katze={KATZEN[katze].cm} sofort={i < 4}>
              <h3>{p.seite ? <Link href={p.seite}>{p.name}</Link> : p.name}</h3>
              <p className="km-karte-text">Stamm {p.stamm}&nbsp;cm, wiegt&nbsp;{p.kg}&nbsp;kg<br />{p.liegeflaeche}</p>
              <p className="km-karte-preis">{p.preisAb ? `ab ${p.preisAb}` : p.preis}&nbsp;€</p>
              <p className="km-karte-varianten">{p.varianten}</p>
            </Produktkarte>
          ))}
        </div>
        {produkte.length === 0 && (
          <p className="km-leer">Dafür haben wir gerade keinen passenden Baum. Nimm einen Filter heraus, dann siehst du die nächstbesten Modelle.</p>
        )}
      </section>
    </>
  )
}
