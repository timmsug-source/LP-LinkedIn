'use client'

import { useEffect, useMemo, useState } from 'react'

/**
 * „Shopify-Features, die verkaufen“: neun echte Funktionen, die sich in ein
 * Shopify-Theme einbauen lassen, jeweils als kleine bedienbare Demo im
 * erfundenen Shop „Feldspur“. Optik nach Shopifys Standard-Theme Dawn
 * (Assistant, eckige Buttons, runde Varianten-Pills, Dawn-Badges).
 * Keine erfundenen Wirkungszahlen.
 */

const euro = (n: number) =>
  n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'

/* ── Kleine Dawn-Bausteine ───────────────────────────────────────── */
const Svg = ({ children, groesse = 16 }: { children: React.ReactNode; groesse?: number }) => (
  <svg width={groesse} height={groesse} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
)
const IcoSuche = () => <Svg><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Svg>
const IcoKonto = () => <Svg><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></Svg>
const IcoTasche = () => <Svg><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></Svg>
const IcoPfeil = () => <Svg groesse={14}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
const IcoKreuz = () => <Svg groesse={14}><path d="M6 6l12 12M18 6 6 18" /></Svg>
const IcoRunter = () => <Svg groesse={12}><path d="m6 9 6 6 6-6" /></Svg>
const IcoLkw = () => <Svg groesse={18}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></Svg>

/** Dawn-Header: Logo links, Icons rechts */
function Kopf() {
  return (
    <div className="sd-kopf" aria-hidden="true">
      <span className="sd-logo">Feldspur</span>
      <span className="sd-icons"><IcoSuche /><IcoKonto /><IcoTasche /></span>
    </div>
  )
}

/** Quadratisches Produktbild als Farbfläche */
const Bild = ({ farbe, groesse = 40 }: { farbe: string; groesse?: number }) => (
  <span className="sd-bild" style={{ background: farbe, width: groesse, height: groesse }} aria-hidden="true" />
)

/* ── 1. Countdown bis Versandschluss ─────────────────────────────── */
function DemoCountdown() {
  const [rest, setRest] = useState<number | null>(null)
  const [morgen, setMorgen] = useState(false)

  useEffect(() => {
    const tick = () => {
      const jetzt = new Date()
      const schluss = new Date(jetzt)
      schluss.setHours(14, 0, 0, 0)
      const nachSchluss = jetzt >= schluss
      if (nachSchluss) schluss.setDate(schluss.getDate() + 1)
      setMorgen(nachSchluss)
      setRest(Math.floor((schluss.getTime() - jetzt.getTime()) / 1000))
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  const teile = rest === null
    ? ['--', '--', '--']
    : [Math.floor(rest / 3600), Math.floor((rest % 3600) / 60), rest % 60].map((n) => String(n).padStart(2, '0'))

  return (
    <div className="sd">
      <Kopf />
      <div className="sd-body">
        <p className="sd-titel">Lederhalsband Classic</p>
        <p className="sd-preis">39,90 €</p>
        <div className="sd-cd">
          <p><IcoLkw /> Versand {morgen ? 'morgen' : 'heute'}, wenn du bestellst innerhalb von</p>
          <div className="sd-cd-uhr" role="timer" aria-live="off">
            {teile.map((t, i) => (
              <span key={i}><strong>{t}</strong><small>{['Std', 'Min', 'Sek'][i]}</small></span>
            ))}
          </div>
        </div>
        <span className="sd-btn">In den Warenkorb</span>
      </div>
    </div>
  )
}

/* ── 2. Gravur mit Live-Vorschau ─────────────────────────────────── */
function DemoGravur() {
  const [name, setName] = useState('Bruno')
  return (
    <div className="sd">
      <Kopf />
      <div className="sd-body sd-gravur">
        <svg className="sd-gravur-marke" viewBox="0 0 120 140" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="sd-messing" cx="38%" cy="32%" r="75%">
              <stop offset="0" stopColor="#F6E3A1" />
              <stop offset=".55" stopColor="#D4A84B" />
              <stop offset="1" stopColor="#9C7425" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="12" r="9" fill="none" stroke="#B88A33" strokeWidth="4" />
          <circle cx="60" cy="78" r="56" fill="url(#sd-messing)" />
          <circle cx="60" cy="78" r="49" fill="none" stroke="#8A6520" strokeOpacity=".35" strokeWidth="1.5" />
          <circle cx="60" cy="30" r="4" fill="#fff" />
          <text x="60" y="84" textAnchor="middle" className="sd-gravur-text">{name.trim() || 'Name'}</text>
        </svg>
        <div className="sd-gravur-rechts">
          <p className="sd-titel">Hundemarke Messing</p>
          <p className="sd-preis">14,90 €</p>
          <div className="sd-feld">
            <input
              id="sd-gravur-input"
              type="text"
              value={name}
              maxLength={10}
              placeholder=" "
              onChange={(e) => setName(e.target.value)}
              autoComplete="off"
            />
            <label htmlFor="sd-gravur-input">Gravur (max. 10 Zeichen)</label>
          </div>
          <span className="sd-btn">In den Warenkorb</span>
        </div>
      </div>
    </div>
  )
}

/* ── 3. Mengenrabatt ─────────────────────────────────────────────── */
const STAFFEL = [
  { ab: 1, rabatt: 0 },
  { ab: 2, rabatt: 0.1 },
  { ab: 3, rabatt: 0.15 },
]
function DemoStaffel() {
  const [menge, setMenge] = useState(2)
  const preis = 39.9
  const stufe = [...STAFFEL].reverse().find((s) => menge >= s.ab)!
  const stueck = preis * (1 - stufe.rabatt)
  return (
    <div className="sd">
      <Kopf />
      <div className="sd-body">
        <p className="sd-titel">Lederhalsband Classic</p>
        <p className="sd-preis" aria-live="polite">
          {stufe.rabatt > 0 && <s>{euro(preis)}</s>} {euro(stueck)}
          {stufe.rabatt > 0 && <span className="sd-badge">Angebot</span>}
        </p>
        <div className="sd-staffel-zeile">
          <div className="sd-menge">
            <button type="button" aria-label="Menge verringern" onClick={() => setMenge((m) => Math.max(1, m - 1))}>−</button>
            <span aria-live="polite" aria-label={`Menge ${menge}`}>{menge}</span>
            <button type="button" aria-label="Menge erhöhen" onClick={() => setMenge((m) => Math.min(9, m + 1))}>+</button>
          </div>
          <table className="sd-staffel">
            <caption className="sd-label">Mengenpreise</caption>
            <tbody>
              {STAFFEL.map((s) => (
                <tr key={s.ab} className={s === stufe ? 'sd-aktiv' : undefined}>
                  <td>{s.ab}+</td>
                  <td>{euro(preis * (1 - s.rabatt))}/Stk.</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="sd-summe">Gesamt <strong>{euro(stueck * menge)}</strong></p>
      </div>
    </div>
  )
}

/* ── 4. Set zusammenstellen (Bundle) ─────────────────────────────── */
const SET = [
  { id: 'halsband', name: 'Lederhalsband Classic', preis: 39.9, farbe: '#9A5B2E' },
  { id: 'leine', name: 'Leine Classic', preis: 24.9, farbe: '#7A4422' },
  { id: 'spender', name: 'Kotbeutelspender Leder', preis: 9.9, farbe: '#5B6B3A' },
]
function DemoBundle() {
  const [an, setAn] = useState<Record<string, boolean>>({ halsband: true, leine: true, spender: false })
  const gewaehlt = SET.filter((s) => an[s.id])
  const summe = gewaehlt.reduce((a, s) => a + s.preis, 0)
  const komplett = gewaehlt.length === SET.length
  return (
    <div className="sd">
      <Kopf />
      <div className="sd-body">
        <p className="sd-titel">Spaziergang-Set</p>
        <p className="sd-preis" aria-live="polite">
          {komplett && <s>{euro(summe)}</s>} {euro(komplett ? summe * 0.85 : summe)}
          {komplett ? <span className="sd-badge">Angebot</span> : <span className="sd-hinweis">Alle 3 wählen: −15 %</span>}
        </p>
        <ul className="sd-liste">
          {SET.map((s) => (
            <li key={s.id}>
              <label className="sd-check">
                <input type="checkbox" checked={an[s.id]} onChange={() => setAn((x) => ({ ...x, [s.id]: !x[s.id] }))} />
                <Bild farbe={s.farbe} groesse={30} />
                <span className="sd-liste-name">{s.name}</span>
                <span>{euro(s.preis)}</span>
              </label>
            </li>
          ))}
        </ul>
        <span className="sd-btn">Set in den Warenkorb</span>
      </div>
    </div>
  )
}

/* ── 5. Vorschlagssuche (Dawn Predictive Search) ─────────────────── */
const PRODUKTE = [
  { name: 'Lederhalsband Classic', preis: 39.9, farbe: '#9A5B2E' },
  { name: 'Lederhalsband Puppy', preis: 29.9, farbe: '#B87A4B' },
  { name: 'Leine Classic', preis: 24.9, farbe: '#7A4422' },
  { name: 'Lederpflege-Balsam', preis: 12.9, farbe: '#C9B28A' },
  { name: 'Kotbeutelspender Leder', preis: 9.9, farbe: '#5B6B3A' },
  { name: 'Hundemarke Messing', preis: 14.9, farbe: '#D4A84B' },
  { name: 'Biothane-Halsband', preis: 27.9, farbe: '#1F6F8B' },
]
function Treffer({ text, suche }: { text: string; suche: string }) {
  const i = text.toLowerCase().indexOf(suche.toLowerCase())
  if (!suche || i < 0) return <>{text}</>
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + suche.length)}</mark>{text.slice(i + suche.length)}</>
}
function DemoSuche() {
  const [suche, setSuche] = useState('leder')
  const s = suche.trim()
  const treffer = useMemo(
    () => (s ? PRODUKTE.filter((p) => p.name.toLowerCase().includes(s.toLowerCase())).slice(0, 3) : []),
    [s],
  )
  return (
    <div className="sd">
      <div className="sd-suchkopf">
        <div className="sd-feld sd-feld--suche">
          <input id="sd-suche-input" type="search" value={suche} placeholder=" " onChange={(e) => setSuche(e.target.value)} autoComplete="off" />
          <label htmlFor="sd-suche-input">Suchen</label>
          <span className="sd-feld-icon"><IcoSuche /></span>
        </div>
        <span className="sd-schliessen" aria-hidden="true"><IcoKreuz /></span>
      </div>
      <div className="sd-vorschlaege" aria-live="polite">
        <p className="sd-label sd-label--gross">Produkte</p>
        {s && treffer.length === 0 && <p className="sd-hinweis">Keine Treffer. Probier „halsband“.</p>}
        <ul className="sd-liste">
          {treffer.map((p) => (
            <li key={p.name} className="sd-treffer">
              <Bild farbe={p.farbe} groesse={34} />
              <span className="sd-liste-name"><Treffer text={p.name} suche={s} /></span>
              <span>{euro(p.preis)}</span>
            </li>
          ))}
        </ul>
        {s && <p className="sd-suche-fuss">Nach „{s}“ suchen <IcoPfeil /></p>}
      </div>
    </div>
  )
}

/* ── 6. Varianten mit Lagerbestand ───────────────────────────────── */
const GROESSEN = [
  { g: 'S', bestand: 12 },
  { g: 'M', bestand: 3 },
  { g: 'L', bestand: 0 },
  { g: 'XL', bestand: 7 },
]
function DemoBestand() {
  const [wahl, setWahl] = useState(1)
  const [gemerkt, setGemerkt] = useState<string[]>([])
  const v = GROESSEN[wahl]
  const leer = v.bestand === 0
  return (
    <div className="sd">
      <Kopf />
      <div className="sd-body">
        <p className="sd-titel">Lederhalsband Classic</p>
        <p className="sd-preis">39,90 € {leer && <span className="sd-badge sd-badge--dunkel">Ausverkauft</span>}</p>
        <fieldset className="sd-pills">
          <legend className="sd-label">Größe</legend>
          {GROESSEN.map((x, i) => (
            <button
              key={x.g}
              type="button"
              aria-pressed={wahl === i}
              className={`sd-pill${x.bestand === 0 ? ' sd-pill--leer' : ''}`}
              onClick={() => setWahl(i)}
            >
              {x.g}
            </button>
          ))}
        </fieldset>
        <div className="sd-bestand" aria-live="polite">
          {leer ? (
            gemerkt.includes(v.g) ? (
              <p className="sd-status">Gemerkt. Du bekommst eine Mail, sobald {v.g} wieder da ist.</p>
            ) : (
              <>
                <span className="sd-btn sd-btn--aus">Ausverkauft</span>
                <button type="button" className="sd-btn sd-btn--zweit" onClick={() => setGemerkt((x) => [...x, v.g])}>
                  Benachrichtigen, wenn verfügbar
                </button>
              </>
            )
          ) : (
            <>
              <p className="sd-status">
                <span className={`sd-punkt${v.bestand <= 3 ? ' sd-punkt--knapp' : ''}`} />
                {v.bestand <= 3 ? `Niedriger Lagerbestand: ${v.bestand} verbleibend` : 'Vorrätig'}
              </p>
              <span className="sd-btn">In den Warenkorb</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── 7. Produktfinder ────────────────────────────────────────────── */
const FRAGEN = [
  { frage: 'Wie groß ist dein Hund?', antworten: ['Klein', 'Mittel', 'Groß'] },
  { frage: 'Wofür brauchst du es?', antworten: ['Alltag', 'Training', 'Wasser'] },
]
function DemoFinder() {
  const [antworten, setAntworten] = useState<string[]>([])
  const schritt = antworten.length
  const fertig = schritt >= FRAGEN.length
  const empfehlung = antworten[1] === 'Wasser'
    ? { name: 'Biothane-Halsband', grund: 'wasserfest, trocknet schnell', preis: 27.9, farbe: '#1F6F8B' }
    : antworten[1] === 'Training'
      ? { name: 'Lederhalsband Classic, breit', grund: 'verteilt den Zug besser', preis: 44.9, farbe: '#7A4422' }
      : { name: 'Lederhalsband Classic', grund: 'weich, langlebig, zeitlos', preis: 39.9, farbe: '#9A5B2E' }
  const groesse = { Klein: 'S', Mittel: 'M', Groß: 'L' }[antworten[0] as 'Klein'] ?? ''

  return (
    <div className="sd">
      <Kopf />
      <div className="sd-body" aria-live="polite">
        {!fertig ? (
          <>
            <p className="sd-label">Produktfinder · Frage {schritt + 1} von {FRAGEN.length}</p>
            <p className="sd-frage">{FRAGEN[schritt].frage}</p>
            <div className="sd-antworten">
              {FRAGEN[schritt].antworten.map((a) => (
                <button key={a} type="button" className="sd-btn sd-btn--zweit" onClick={() => setAntworten((x) => [...x, a])}>
                  {a}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="sd-label">Unsere Empfehlung für dich</p>
            <div className="sd-karte">
              <Bild farbe={empfehlung.farbe} groesse={64} />
              <span>
                <span className="sd-karte-titel">{empfehlung.name}</span>
                <span className="sd-hinweis">Größe {groesse}, {empfehlung.grund}</span>
                <span className="sd-karte-preis">{euro(empfehlung.preis)}</span>
              </span>
            </div>
            <button type="button" className="sd-link" onClick={() => setAntworten([])}>Neu starten</button>
          </>
        )}
      </div>
    </div>
  )
}

/* ── 8. Shopify Markets (Dawn-Länderauswahl) ─────────────────────── */
const MAERKTE = [
  { land: 'Deutschland', waehrung: 'EUR €', url: 'feldspur-shop.de', preis: '39,90 €', steuer: 'inkl. MwSt.', lieferung: 'Lieferung in 2–3 Werktagen' },
  { land: 'Österreich', waehrung: 'EUR €', url: 'feldspur-shop.de/de-at', preis: '39,90 €', steuer: 'inkl. MwSt.', lieferung: 'Lieferung in 3–4 Werktagen' },
  { land: 'Schweiz', waehrung: 'CHF CHF', url: 'feldspur-shop.de/de-ch', preis: 'CHF 42.90', steuer: 'inkl. Steuern und Zoll', lieferung: 'Lieferung in 4–6 Werktagen' },
]
function DemoMarkets() {
  const [wahl, setWahl] = useState(0)
  const [offen, setOffen] = useState(false)
  const m = MAERKTE[wahl]
  return (
    <div className="sd">
      <Kopf />
      <div className="sd-body">
        <p className="sd-url" aria-hidden="true">{m.url}</p>
        <p className="sd-titel">Lederhalsband Classic</p>
        <div aria-live="polite">
          <p className="sd-preis sd-preis--gross">{m.preis}</p>
          <p className="sd-hinweis">{m.steuer}. {m.lieferung}.</p>
        </div>
        <div className="sd-land">
          <p className="sd-label">Land/Region</p>
          <button type="button" className="sd-land-knopf" aria-expanded={offen} onClick={() => setOffen((o) => !o)}>
            {m.land} | {m.waehrung} <IcoRunter />
          </button>
          {offen && (
            <ul className="sd-land-liste">
              {MAERKTE.map((x, i) => (
                <li key={x.land}>
                  <button
                    type="button"
                    aria-current={wahl === i}
                    onClick={() => { setWahl(i); setOffen(false) }}
                  >
                    {x.land} <span>{x.waehrung}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── 9. Abo (Shopify Subscriptions) ──────────────────────────────── */
function DemoAbo() {
  const [abo, setAbo] = useState(true)
  const preis = 12.9
  return (
    <div className="sd">
      <Kopf />
      <div className="sd-body">
        <p className="sd-titel">Hundeleckerli Lamm, 400 g</p>
        <p className="sd-preis" aria-live="polite">
          {abo && <s>{euro(preis)}</s>} {euro(abo ? preis * 0.9 : preis)}
        </p>
        <fieldset className="sd-abo">
          <legend className="sd-label">Kaufoptionen</legend>
          <label className={`sd-abo-option${!abo ? ' sd-aktiv' : ''}`}>
            <input type="radio" name="sd-abo" checked={!abo} onChange={() => setAbo(false)} />
            <span>Einmaliger Kauf</span>
            <span>{euro(preis)}</span>
          </label>
          <label className={`sd-abo-option${abo ? ' sd-aktiv' : ''}`}>
            <input type="radio" name="sd-abo" checked={abo} onChange={() => setAbo(true)} />
            <span>Abonnieren und 10 % sparen</span>
            <span>{euro(preis * 0.9)}</span>
          </label>
          {abo && <span className="sd-select">Lieferung alle 4 Wochen <IcoRunter /></span>}
        </fieldset>
      </div>
    </div>
  )
}

const FEATURES = [
  { titel: 'Countdown bis Versandschluss', text: 'Ein echter Grund, heute zu bestellen statt morgen.', technik: 'Liquid + Theme-Einstellung', Demo: DemoCountdown },
  { titel: 'Gravur mit Live-Vorschau', text: 'Kunden personalisieren ihr Produkt und sehen sofort das Ergebnis.', technik: 'Line-Item-Properties', Demo: DemoGravur },
  { titel: 'Mengenrabatt', text: 'Staffelpreise direkt auf der Produktseite, ohne Rabattcode.', technik: 'Automatische Rabatte', Demo: DemoStaffel },
  { titel: 'Sets zusammenstellen', text: 'Passende Produkte als Set, mit Preisvorteil für das komplette Paket.', technik: 'Shopify Bundles', Demo: DemoBundle },
  { titel: 'Vorschlagssuche', text: 'Treffer schon beim Tippen, mit Bild und Preis.', technik: 'Predictive Search API', Demo: DemoSuche },
  { titel: 'Bestand und Wieder-da-Hinweis', text: 'Knappheit ehrlich zeigen und ausverkaufte Größen nicht verlieren.', technik: 'Lagerbestand + Benachrichtigung', Demo: DemoBestand },
  { titel: 'Produktfinder', text: 'Zwei Fragen, eine passende Empfehlung. Wie im Fachgeschäft.', technik: 'Metaobjekte + Liquid', Demo: DemoFinder },
  { titel: 'Preise für jedes Land', text: 'Eigene Währung, Steuern und Lieferzeit für Österreich und die Schweiz.', technik: 'Shopify Markets', Demo: DemoMarkets },
  { titel: 'Abo für Verbrauchsartikel', text: 'Wiederkehrender Umsatz für Produkte, die regelmäßig nachgekauft werden.', technik: 'Shopify Subscriptions', Demo: DemoAbo },
]

export default function Features() {
  return (
    <section className="sp-features" aria-labelledby="sp-features-titel">
      <div className="sp-wrap">
        <div className="sp-kopf">
          <h2 id="sp-features-titel" className="sp-h2">Shopify-Features, die verkaufen</h2>
          <p className="sp-kopf-sub">
            Alles echte Funktionen, die ich direkt in dein Theme einbaue. Klick dich durch.
          </p>
        </div>
        <ul className="sp-feature-liste">
          {FEATURES.map(({ titel, text, technik, Demo }) => (
            <li key={titel} className="sp-feature">
              <div className="sp-feature-demo">
                <Demo />
              </div>
              <div className="sp-feature-text">
                <h3>{titel}</h3>
                <p>{text}</p>
                <span className="sp-feature-technik">{technik}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="sp-pult-hinweis">Alle Beispiele aus dem Demo-Shop Feldspur im Stil von Shopifys Standard-Theme Dawn. Den Shop und die Produkte gibt es nicht.</p>
      </div>
    </section>
  )
}
