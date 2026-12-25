import { IconBlitz, IconChat, IconEtikett, IconHaken, IconRaster, IconWarenkorb, IconWerkzeug } from '@/components/home/Icons'

/**
 * Leistungen für Shopify-Shops. Die sechs Karten antworten in derselben
 * Reihenfolge auf die sechs Probleme aus Probleme.tsx.
 */
const LEISTUNGEN = [
  {
    icon: IconRaster,
    titel: 'Kategorie- und Collection-SEO',
    text: 'Collections, die für Suchbegriffe mit Kaufabsicht ranken, statt nur Produkte aufzulisten.',
    punkte: ['Keyword-Recherche mit Kaufabsicht', 'Texte, FAQ und Filter-Logik', 'Interne Verlinkung'],
  },
  {
    icon: IconWerkzeug,
    titel: 'Technisches Shopify-SEO',
    text: 'Die Shopify-typischen Baustellen, die Rankings kosten und kaum jemand anfasst.',
    punkte: ['Doppelte URLs und Canonicals', 'Ladezeit und App-Ballast', 'Indexierung und Weiterleitungen'],
  },
  {
    icon: IconEtikett,
    titel: 'Strukturierte Daten',
    text: 'Sterne, Preis und Verfügbarkeit direkt im Suchergebnis und in Google Shopping.',
    punkte: ['Product- und Review-Schema', 'Google Merchant Center', 'Saubere Produktfeeds'],
  },
  {
    icon: IconChat,
    titel: 'GEO: Sichtbarkeit in KI-Antworten',
    text: 'Damit ChatGPT, Perplexity und Googles KI-Übersicht deinen Shop empfehlen.',
    punkte: ['Analyse, wer genannt wird', 'Inhalte, die KI zitieren kann', 'Erwähnungen auf anderen Seiten'],
  },
  {
    icon: IconWarenkorb,
    titel: 'Produktseiten und Conversion',
    text: 'Aus Besuchern Käufer machen, mit Inhalten und Features, die Vertrauen schaffen.',
    punkte: ['Eigene Produkttexte', 'Bewertungen und Vertrauenssignale', 'Features direkt im Theme'],
  },
  {
    icon: IconBlitz,
    titel: 'KI-Automatisierung',
    text: 'Wiederkehrende Arbeit abgeben, damit du dich um Sortiment und Kunden kümmern kannst.',
    punkte: ['KI-Assistent für Kundenfragen', 'Produkttexte mit KI, von Hand geprüft', 'Automatische Abläufe mit Shopify Flow'],
  },
]

export default function Leistungen() {
  return (
    <section className="sp-leistungen" id="leistungen" aria-labelledby="sp-leistungen-titel">
      <div className="sp-wrap">
        <div className="sp-kopf">
          <h2 id="sp-leistungen-titel" className="sp-h2">Was ich für deinen Shop mache</h2>
          <p className="sp-kopf-sub">
            Für jedes der Probleme oben gibt es eine Lösung. Du bekommst alles aus einer Hand,
            ohne Agentur-Overhead.
          </p>
        </div>
        <ul className="sp-leistung-liste">
          {LEISTUNGEN.map((l) => {
            const Icon = l.icon
            return (
              <li key={l.titel} className="sp-leistung">
                <span className="sp-leistung-icon" aria-hidden="true"><Icon groesse={22} /></span>
                <h3>{l.titel}</h3>
                <p>{l.text}</p>
                <ul className="sp-leistung-punkte">
                  {l.punkte.map((p) => (
                    <li key={p}><IconHaken groesse={15} /> {p}</li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
