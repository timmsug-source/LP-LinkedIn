import Image from 'next/image'
import Link from 'next/link'
import './leistungswahl.css'

/**
 * Leistungsübersicht auf der Startseite: SEO für Shopify groß als Teaser,
 * daneben die drei anderen Leistungen. Jede Karte führt auf ihre Seite.
 *
 * Preise müssen zu /preise passen. Webdesign führt auf den Website-Abschnitt
 * von /preise, solange /website-erstellen-lassen offline ist (archiv/).
 */
const LEISTUNGEN = [
  {
    titel: 'SEO',
    text: 'Deine Kunden suchen schon bei Google. Ich sorge dafür, dass sie dich finden und nicht die Konkurrenz.',
    preis: 'Ab 390 € im Monat',
    href: '/seo-freelancer-langenfeld',
  },
  {
    titel: 'GEO',
    text: 'ChatGPT und Perplexity nennen oft nur wenige Anbieter. Ich arbeite daran, dass du dazugehörst.',
    preis: 'Ab 390 € im Monat',
    href: '/geo-freelancer',
  },
  {
    titel: 'Webdesign',
    text: 'Eine schnelle Website, die zu dir passt, Anfragen bringt und von Anfang an auf Google ausgelegt ist.',
    preis: 'Ab 790 € mit SEO-Vertrag',
    href: '/preise#website',
  },
]

function Mehr() {
  return (
    <span className="lw-mehr">
      Ansehen
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
    </span>
  )
}

export default function Leistungswahl() {
  return (
    <section className="lw" id="leistungen">
      <div className="wrap">
        <div className="lw-kopf">
          <h2>Wobei kann ich <span className="hl">dir helfen?</span></h2>
          <p>Such dir aus, was gerade zu dir passt. Vieles davon greift ineinander, und du hast für alles denselben Ansprechpartner.</p>
        </div>

        <div className="lw-raster">
          <Link href="/shopify" className="lw-gross">
            <div className="lw-bild">
              <Image src="/bilder/Hero-Shopify.webp" alt="" fill sizes="(max-width: 900px) 160vw, 1000px" />
            </div>
            <div className="lw-gross-text">
              <h3>SEO für Shopify</h3>
              <p>
                Dein Shop steht, aber die Bestellungen kommen nur über Anzeigen? Ich bringe deine Produkte und
                Kategorien bei Google und in KI-Antworten nach vorn.
              </p>
              <div className="lw-fuss"><span>Ab 390 € im Monat</span><Mehr /></div>
            </div>
          </Link>

          <ul className="lw-liste">
            {LEISTUNGEN.map((l) => (
              <li key={l.titel}>
                <Link href={l.href} className="lw-zeile">
                  <h3>{l.titel}</h3>
                  <p>{l.text}</p>
                  <div className="lw-fuss"><span>{l.preis}</span><Mehr /></div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
