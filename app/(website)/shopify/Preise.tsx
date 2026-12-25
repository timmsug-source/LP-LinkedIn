import type { ReactNode } from 'react'
import { BUCHUNG_URL } from '@/components/BuchenKnopf'

/* Zwei Angebote nebeneinander: kostenloser Shop-Check und laufende Betreuung.
   Zahlen wie auf /preise und im Preisbalken. Kleinunternehmer: Endpreise ohne USt. */

const s = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

const ICONS: Record<string, ReactNode> = {
  ziel: <svg {...s}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg>,
  ehrlich: <svg {...s}><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>,
  video: <svg {...s}><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" /></svg>,
  frei: <svg {...s}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 7.5-2" /></svg>,
  draht: <svg {...s}><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5Z" /></svg>,
  ki: <svg {...s}><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><path d="m12 8 1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2Z" /></svg>,
  bericht: <svg {...s}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>,
  paket: <svg {...s}><path d="M21 8 12 3 3 8v8l9 5 9-5Z" /><path d="m3 8 9 5 9-5M12 13v8" /></svg>,
}

type Angebot = {
  titel: string
  sub: string
  text: string[]
  punkte: { icon: string; titel: string; text: string }[]
  preis: string
  einheit: string
  fuss: string
  knopf: string
}

const ANGEBOTE: Angebot[] = [
  {
    titel: 'Kostenloser Shop-Check',
    sub: 'Eine ehrliche Einschätzung, bevor du investierst',
    text: [
      'Du willst wissen, ob SEO für deinen Shop überhaupt etwas bringt. In 30 Minuten schauen wir gemeinsam auf deinen Shop: Technik, Kategorien, Produktseiten und wie sichtbar du bei Google und in KI-Antworten bist.',
      'Danach weißt du, wo die größten Hebel liegen und ob sich eine Betreuung für dich lohnt.',
    ],
    punkte: [
      { icon: 'ziel', titel: 'Konkret', text: 'Die größten Hebel für deinen Shop, nicht allgemeine SEO-Tipps.' },
      { icon: 'ehrlich', titel: 'Ehrlich', text: 'Lohnt sich SEO für dich nicht, sage ich dir das.' },
      { icon: 'video', titel: 'Per Google Meet', text: 'Termin aussuchen, der Link kommt automatisch.' },
      { icon: 'frei', titel: 'Unverbindlich', text: 'Kein Verkaufsgespräch, keine Verpflichtung.' },
    ],
    preis: '0 €',
    einheit: 'für 30 Minuten mit mir',
    fuss: 'Du suchst dir den Termin selbst aus. Passt dein Shop nicht zu mir, sage ich es dir direkt.',
    knopf: 'Termin auswählen',
  },
  {
    titel: 'SEO- und GEO-Betreuung',
    sub: 'Ein Ansprechpartner für Google und KI-Suche',
    text: [
      'Du willst, dass dein Shop dauerhaft gefunden wird. Ich kümmere mich jeden Monat um Technik, Kategorien, Produktdaten und neue Inhalte und sorge dafür, dass KI-Assistenten deinen Shop kennen.',
      'Jeden Monat zeige ich dir an deinen Zahlen, was sich bewegt hat und was als Nächstes kommt.',
    ],
    punkte: [
      { icon: 'draht', titel: 'Direkter Draht', text: 'Du schreibst mir per WhatsApp oder rufst an. Kein Ticketsystem.' },
      { icon: 'ki', titel: 'GEO ohne Aufpreis', text: 'Sichtbarkeit in ChatGPT, Perplexity und Googles KI-Übersicht ist dabei.' },
      { icon: 'bericht', titel: 'Monatsbericht', text: 'Klare Zahlen zu Sichtbarkeit, Klicks und KI-Erwähnungen.' },
      { icon: 'paket', titel: 'Feste Pakete', text: 'Du weißt vorher, was es kostet und was du dafür bekommst.' },
    ],
    preis: 'ab 390 €',
    einheit: 'im Monat',
    fuss: 'Mindestlaufzeit 6 Monate, danach monatlich kündbar. Einmaliges Onboarding 290–490 € für Audit, Keyword-Recherche und Strategie, bei 12 Monaten entfällt es. Endpreise, keine Umsatzsteuer nach § 19 UStG.',
    knopf: 'Kostenloses Erstgespräch buchen',
  },
]

function IconPfeil() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function Preise() {
  return (
    <section className="sp-preise" id="preise" aria-labelledby="sp-preise-titel">
      <div className="sp-wrap">
        <div className="sp-kopf">
          <h2 id="sp-preise-titel" className="sp-h2">
            Was es kostet, <span className="sp-gruen">ohne Kleingedrucktes.</span>
          </h2>
          <p className="sp-kopf-sub">
            Erst eine ehrliche Einschätzung, dann eine feste Betreuung. Du weißt vorher genau, was du zahlst.
          </p>
        </div>

        <div className="sp-preise-grid">
          {ANGEBOTE.map((a) => (
            <article key={a.titel} className="sp-angebot">
              <h3 className="sp-angebot-titel">{a.titel}</h3>
              <p className="sp-angebot-sub">{a.sub}</p>
              <div className="sp-angebot-text">
                {a.text.map((t) => <p key={t}>{t}</p>)}
              </div>

              <ul className="sp-angebot-punkte">
                {a.punkte.map((p) => (
                  <li key={p.titel}>
                    <span className="sp-angebot-icon">{ICONS[p.icon]}</span>
                    <div>
                      <p className="sp-angebot-punkt-titel">{p.titel}</p>
                      <p>{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="sp-angebot-preis">
                <p className="sp-angebot-betrag">
                  {a.preis} <span>{a.einheit}</span>
                </p>
                <p className="sp-angebot-fuss">{a.fuss}</p>
                <a href={BUCHUNG_URL} className="sp-knopf sp-knopf--primaer" target="_blank" rel="noopener noreferrer">
                  {a.knopf} <IconPfeil />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
