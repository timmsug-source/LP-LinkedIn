'use client'

import { useState } from 'react'

/**
 * Quiz-Funnel für Beispiel 3 (E-Rechnung): drei Fragen, ein persönliches
 * Ergebnis mit Frist, dann das Kontaktformular. Aufgemacht als Gespräch mit
 * einer Beraterin – jede Frage kommt von ihr, jede Antwort ist ein großer
 * Knopf. Ein Tipp genügt, wie bei Perspective-Funnels.
 *
 * Beispiel-Formular: Es wird nichts gesendet, der letzte Schritt zeigt nur
 * den Dank.
 */
type Option = { wert: string; text: string; zusatz?: string; symbol: string }
type Frage = { id: string; frage: string; hinweis: string; optionen: Option[] }

const FRAGEN: Frage[] = [
  {
    id: 'menge',
    frage: 'Wie viele Rechnungen schreibt ihr im Monat?',
    hinweis: 'Grob geschätzt reicht völlig.',
    optionen: [
      { wert: 'klein', text: 'Unter 50', zusatz: 'z. B. Handwerk, Beratung', symbol: '📄' },
      { wert: 'mittel', text: '50 bis 500', zusatz: 'z. B. Großhandel, Agenturen', symbol: '🗂️' },
      { wert: 'gross', text: 'Über 500', zusatz: 'z. B. Industrie, Versand', symbol: '🏭' },
    ],
  },
  {
    id: 'software',
    frage: 'Womit schreibt ihr heute Rechnungen?',
    hinweis: 'Davon hängt ab, wie aufwendig die Umstellung wird.',
    optionen: [
      { wert: 'office', text: 'Word oder Excel', symbol: '📝' },
      { wert: 'buchhaltung', text: 'Buchhaltungssoftware', symbol: '💼' },
      { wert: 'erp', text: 'ERP-System', symbol: '🧩' },
      { wert: 'unklar', text: 'Weiß ich nicht genau', symbol: '🤷' },
    ],
  },
  {
    id: 'umsatz',
    frage: 'Wie hoch war euer Umsatz im letzten Jahr?',
    hinweis: 'Er entscheidet, ab wann ihr E-Rechnungen verschicken müsst.',
    optionen: [
      { wert: 'unter', text: 'Bis 800.000 €', zusatz: 'Versandpflicht ab 2028', symbol: '📉' },
      { wert: 'ueber', text: 'Über 800.000 €', zusatz: 'Versandpflicht ab 2027', symbol: '📈' },
    ],
  },
]

/* Die Beraterin – Initialen statt Foto, weil die Marke erfunden ist. */
function Beraterin({ text }: { text: string }) {
  return (
    <div className="lp3-berater">
      <span className="lp3-berater-bild" aria-hidden="true">AK<i /></span>
      <div className="lp3-berater-blase">
        <span className="lp3-berater-name">Anna · Expertin für E-Rechnung</span>
        <p>{text}</p>
      </div>
    </div>
  )
}

export default function Quiz() {
  const [schritt, setSchritt] = useState(0)
  const [antworten, setAntworten] = useState<Record<string, string>>({})
  const [gesendet, setGesendet] = useState(false)

  const gesamt = FRAGEN.length + 1
  const fortschritt = gesendet ? 100 : Math.round(((schritt + 1) / (gesamt + 1)) * 100)

  function waehle(id: string, wert: string) {
    setAntworten((a) => ({ ...a, [id]: wert }))
    setSchritt((s) => s + 1)
  }

  const frist = antworten.umsatz === 'ueber' ? '1. Januar 2027' : '1. Januar 2028'
  const word = antworten.software === 'office' || antworten.software === 'unklar'
  const frage = FRAGEN[schritt]

  return (
    <div className="lp3-quiz">
      <div className="lp3-quiz-kopf">
        {schritt > 0 && !gesendet ? (
          <button type="button" className="lp3-zurueck" onClick={() => setSchritt((s) => s - 1)}>← Zurück</button>
        ) : <span className="lp3-quiz-dauer">⏱ Dauert 60 Sekunden</span>}
        <ol className="lp3-punkte" aria-label={`Schritt ${Math.min(schritt + 1, gesamt)} von ${gesamt}`}>
          {Array.from({ length: gesamt }, (_, i) => (
            <li key={i} className={i < schritt || gesendet ? 'fertig' : i === schritt ? 'jetzt' : undefined} />
          ))}
        </ol>
      </div>
      <div className="lp3-fortschritt" role="progressbar" aria-valuenow={fortschritt} aria-valuemin={0} aria-valuemax={100}>
        <i style={{ width: `${fortschritt}%` }} />
      </div>

      {frage && (
        <div className={`lp3-schritt${schritt > 0 ? ' lp3-schritt--rein' : ''}`} key={frage.id}>
          <Beraterin text={schritt === 0 ? 'Hallo! In drei kurzen Fragen findet ihr eure Frist heraus.' : 'Super, danke. Weiter geht’s.'} />
          <h2>{frage.frage}</h2>
          <p className="lp3-hinweis">{frage.hinweis}</p>
          <div className={`lp3-optionen${frage.optionen.length === 4 ? ' lp3-optionen--4' : ''}`}>
            {frage.optionen.map((o) => (
              <button
                type="button"
                key={o.wert}
                className={antworten[frage.id] === o.wert ? 'gewaehlt' : undefined}
                onClick={() => waehle(frage.id, o.wert)}
              >
                <span className="lp3-symbol" aria-hidden="true">{o.symbol}</span>
                <span className="lp3-option-text">
                  {o.text}
                  {o.zusatz && <small>{o.zusatz}</small>}
                </span>
                <span className="lp3-radio" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      )}

      {schritt === FRAGEN.length && !gesendet && (
        <div className="lp3-schritt lp3-schritt--rein">
          <div className="lp3-ergebnis">
            <span>Eure Frist für den Versand</span>
            <strong>{frist}</strong>
            <p>
              {word
                ? 'Mit Word oder Excel klappt das nicht mehr. Ihr braucht ein Programm, das XRechnung oder ZUGFeRD erzeugt.'
                : 'Eure Software kann das vermutlich schon. Oft fehlt nur die richtige Einstellung und ein Test mit euren Kunden.'}
            </p>
          </div>
          <h2>Wohin sollen wir euren Fahrplan schicken?</h2>
          <form
            className="lp3-form"
            onSubmit={(e) => {
              e.preventDefault()
              setGesendet(true)
            }}
          >
            <div className="lp3-form-reihe">
              <label><span>Vor- und Nachname</span><input required autoComplete="name" placeholder="Max Mustermann" /></label>
              <label><span>Firma</span><input required autoComplete="organization" placeholder="Muster GmbH" /></label>
            </div>
            <label><span>E-Mail</span><input type="email" required autoComplete="email" placeholder="max@muster.de" /></label>
            <label><span>Telefon <em>(optional)</em></span><input type="tel" autoComplete="tel" placeholder="Für Rückfragen" /></label>
            <button type="submit">Kostenlosen Fahrplan anfordern →</button>
            <p className="lp3-klein">Beispiel-Formular: Hier wird nichts gesendet. Bei echten Seiten steht hier der Datenschutzhinweis.</p>
          </form>
        </div>
      )}

      {gesendet && (
        <div className="lp3-schritt lp3-schritt--rein lp3-danke">
          <span className="lp3-danke-haken" aria-hidden="true">✓</span>
          <h2>Danke! Euer Fahrplan ist unterwegs.</h2>
          <p>Anna meldet sich innerhalb eines Werktags und geht ihn in 20 Minuten mit euch durch.</p>
          <button
            type="button"
            className="lp3-zurueck"
            onClick={() => {
              setGesendet(false)
              setSchritt(0)
              setAntworten({})
            }}
          >
            Quiz neu starten
          </button>
        </div>
      )}

      <p className="lp3-quiz-fuss">
        <span>🔒 DSGVO-konform</span><span>Kostenlos</span><span>Ohne Verpflichtung</span>
      </p>
    </div>
  )
}
