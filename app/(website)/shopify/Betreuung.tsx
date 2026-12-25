import type { ReactNode } from 'react'
import { BUCHUNG_URL } from '@/components/BuchenKnopf'

/* Zwei Sektionen: was in der Betreuung steckt, und für wen sie sich lohnt. */

const s = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

const INHALTE: { icon: ReactNode; titel: string; text: string }[] = [
  {
    icon: <svg {...s}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4Z" /></svg>,
    titel: 'Technisches SEO für Shopify',
    text: 'Ladezeit, Indexierung und doppelte URLs durch Collections, Varianten und Filter. Dazu laufendes Monitoring, damit nach Theme-Updates und neuen Apps nichts kaputtgeht.',
  },
  {
    icon: <svg {...s}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>,
    titel: 'Kategorieseiten, die ranken',
    text: 'Collections mit Text, Struktur und interner Verlinkung, damit sie für Suchbegriffe mit Kaufabsicht gefunden werden.',
  },
  {
    icon: <svg {...s}><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" /><circle cx="7.5" cy="7.5" r="1.2" /></svg>,
    titel: 'Produktseiten und Produktdaten',
    text: 'Titel, Beschreibungen, Metafields und Bilder so, dass Google, Google Shopping und KI-Suche verstehen, was du verkaufst.',
  },
  {
    icon: <svg {...s}><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><path d="m12 8 1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2Z" /></svg>,
    titel: 'Strukturierte Daten und GEO',
    text: 'Schema für Produkte, Preise, Bewertungen und Verfügbarkeit. Dazu Inhalte und Erwähnungen, damit ChatGPT und Co. deinen Shop empfehlen.',
  },
  {
    icon: <svg {...s}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>,
    titel: 'Neue Inhalte jeden Monat',
    text: 'Ratgeber, Kaufberatungen und neue Kategorieseiten für Suchanfragen, bei denen dein Shop noch fehlt. Wie viele, hängt vom Paket ab.',
  },
  {
    icon: <svg {...s}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>,
    titel: 'Monatsbericht und direkter Draht',
    text: 'Jeden Monat klare Zahlen zu Sichtbarkeit, Klicks und KI-Erwähnungen. Fragen klärst du direkt mit mir, per WhatsApp oder Call.',
  },
]

const PASST = [
  'Dein Shop läuft schon und macht regelmäßig Umsatz.',
  'Du willst weniger abhängig von bezahlter Werbung sein.',
  'Deine Produkte werden gesucht, bei Google oder in ChatGPT.',
  'Du willst einen festen Ansprechpartner statt wechselnder Leute in einer Agentur.',
  'Du kannst SEO ein halbes Jahr geben, bis es richtig wirkt.',
]

const PASST_NICHT = [
  'Du brauchst nächste Woche mehr Umsatz. Dann sind Anzeigen der schnellere Weg.',
  'Dein Shop ist noch nicht live oder hat erst eine Handvoll Produkte.',
  'Niemand sucht nach deinen Produkten, weil es sie so noch nicht gibt.',
  'Du willst nur einmal kurz drüberschauen lassen. Dafür ist der kostenlose Shop-Check da.',
]

function IconHaken() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5 9-10" />
    </svg>
  )
}

function IconKreuz() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function BetreuungInhalt() {
  return (
    <section className="sp-inhalt" aria-labelledby="sp-inhalt-titel">
      <div className="sp-wrap">
        <div className="sp-kopf">
          <h2 id="sp-inhalt-titel" className="sp-h2">
            Das beinhaltet <span className="sp-gruen">die Betreuung.</span>
          </h2>
          <p className="sp-kopf-sub">
            Kein Baukasten aus Einzelleistungen. Ich kümmere mich um alles, was deinen Shop bei Google und in
            KI-Antworten sichtbar macht.
          </p>
        </div>
        <ul className="sp-inhalt-liste">
          {INHALTE.map((i) => (
            <li key={i.titel} className="sp-inhalt-karte">
              <span className="sp-inhalt-icon">{i.icon}</span>
              <h3>{i.titel}</h3>
              <p>{i.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function BetreuungPasst() {
  return (
    <section className="sp-passt" aria-labelledby="sp-passt-titel">
      <div className="sp-wrap">
        <div className="sp-kopf">
          <h2 id="sp-passt-titel" className="sp-h2">
            Eine Betreuung macht Sinn, <span className="sp-gruen">wenn …</span>
          </h2>
          <p className="sp-kopf-sub">
            SEO ist nicht für jeden Shop der richtige nächste Schritt. Ehrlich gesagt:
          </p>
        </div>

        <div className="sp-passt-grid">
          <div className="sp-passt-spalte sp-passt-spalte--ja">
            <h3>Passt gut, wenn …</h3>
            <ul>
              {PASST.map((t) => (
                <li key={t}><span className="sp-passt-icon"><IconHaken /></span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="sp-passt-spalte sp-passt-spalte--nein">
            <h3>Eher nicht, wenn …</h3>
            <ul>
              {PASST_NICHT.map((t) => (
                <li key={t}><span className="sp-passt-icon"><IconKreuz /></span>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sp-passt-fuss">
          <p>Nicht sicher, auf welcher Seite du stehst? Das klären wir in 30 Minuten.</p>
          <a href={BUCHUNG_URL} className="sp-knopf sp-knopf--primaer" target="_blank" rel="noopener noreferrer">
            Kostenlosen Shop-Check buchen
          </a>
        </div>
      </div>
    </section>
  )
}
