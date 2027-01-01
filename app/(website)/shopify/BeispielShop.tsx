import Image from 'next/image'
import { BASIS, KARLO_SEITE, KATEGORIE } from '@/components/katzenmass/daten'

/* Beispiel-Shop „Katzenmaß“: drei Karten führen auf die drei gebauten Seiten.
   Der Shop ist ausgedacht und läuft nicht auf Shopify – das nicht behaupten.
   Die Vorschaubilder sind Screenshots; nach Änderungen am Beispiel-Shop neu
   aufnehmen (1280 × 800 px, auf 960 × 600 px verkleinert). */

const SEITEN = [
  {
    titel: 'Startseite',
    text: 'Der Einstieg läuft über das Gewicht der Katze. So landen Besucher schneller bei Produkten, die wirklich passen.',
    href: BASIS,
    bild: 'startseite',
    alt: 'Startseite des Beispiel-Shops Katzenmaß mit drei Kratzbäumen vor einer blauen Wand',
  },
  {
    titel: 'Kategorieseite',
    text: 'Filter, Vergleichstabelle und Antworten auf Kauffragen. Google bekommt damit mehr als ein reines Produktraster.',
    href: KATEGORIE,
    bild: 'kategorieseite',
    alt: 'Kategorieseite mit vier Kratzbäumen im gleichen Maßstab, daneben je eine gezeichnete Katze',
  },
  {
    titel: 'Produktseite',
    text: 'Varianten, Maßtabelle, Größenvergleich mit Katze und häufige Fragen stehen zusammen auf einer Seite.',
    href: KARLO_SEITE,
    bild: 'produkt',
    alt: 'Produktseite des Kratzbaums Karlo mit Bildergalerie, Höhen- und Farbauswahl',
  },
]

function IconPfeil() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function BeispielShop() {
  return (
    <section className="sp-beispiel" id="beispiel-shop" aria-labelledby="sp-beispiel-titel">
      <div className="sp-wrap">
        <div className="sp-kopf">
          <h2 id="sp-beispiel-titel" className="sp-h2">
            So würde ich <span className="sp-gruen">deinen Shop aufbauen.</span>
          </h2>
          <p className="sp-kopf-sub">
            Katzenmaß ist ein ausgedachter Shop für Katzenbedarf. Klick dich durch und sieh dir an, wie Startseite,
            Kategorie und Produktseite bei mir aussehen.
          </p>
        </div>

        <ul className="sp-beispiel-liste">
          {SEITEN.map((s) => (
            <li key={s.titel}>
              <a href={s.href} target="_blank" rel="noopener" className="sp-beispiel-karte">
                <span className="sp-beispiel-bild">
                  <Image
                    src={`/bilder/beispiele/katzenmass/vorschau-${s.bild}.webp`}
                    alt={s.alt}
                    width={960}
                    height={600}
                    sizes="(max-width: 1080px) 92vw, 390px"
                  />
                </span>
                <div className="sp-beispiel-text">
                  <h3>{s.titel}</h3>
                  <p>{s.text}</p>
                  <span className="sp-beispiel-link">Ansehen <IconPfeil /></span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
