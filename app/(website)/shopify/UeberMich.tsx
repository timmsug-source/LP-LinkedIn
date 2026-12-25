import Image from 'next/image'
import { BUCHUNG_URL } from '@/components/BuchenKnopf'

/* Über mich: links Text und Eckdaten, rechts das Foto im Anzug.
   Zahlen wie auf der Startseite (5+ Jahre, 5,0 Sterne aus 15+ Bewertungen). */

const WA_HREF =
  'https://wa.me/4915229515030?text=' +
  encodeURIComponent('Hallo Timm, ich habe einen Shopify-Shop und würde gerne über SEO sprechen.')

const FAKTEN = [
  { wert: '5+ Jahre', text: 'Erfahrung mit SEO und Webdesign' },
  { wert: '5,0 ★', text: 'aus 15+ Bewertungen auf Fiverr und Google' },
  { wert: '1:1', text: 'du arbeitest direkt mit mir, ohne Weitergabe' },
]

function IconPfeil() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function UeberMich() {
  return (
    <section className="sp-um" id="ueber-mich" aria-labelledby="sp-um-titel">
      <div className="sp-wrap sp-um-grid">
        <div className="sp-um-text">
          <h2 id="sp-um-titel" className="sp-h2">
            Ich bin Timm. <span className="sp-gruen">Dein direkter Draht für Shopify-SEO.</span>
          </h2>
          <p>
            Ich bin Freelancer aus Langenfeld, ohne Team, Büro oder Agentur im Rücken. Seit über fünf Jahren bringe
            ich Websites und Onlineshops bei Google nach vorn, inzwischen auch in die Antworten von ChatGPT und
            Perplexity.
          </p>
          <p>
            Shopify kenne ich nicht nur von außen. Ich baue Shops auch selbst und weiß, wo Themes, Apps und
            Collections die Sichtbarkeit ausbremsen. Und ich schaue danach in die Zahlen, ob die Arbeit wirklich
            Besucher und Bestellungen bringt.
          </p>
          <p>
            Wer mit mir spricht, spricht mit dem, der die Arbeit am Ende auch macht. Keine Übergabe an Junioren,
            kein Ticketsystem.
          </p>

          <ul className="sp-um-fakten">
            {FAKTEN.map((f) => (
              <li key={f.wert}>
                <p className="sp-um-wert">{f.wert}</p>
                <p className="sp-um-fakt">{f.text}</p>
              </li>
            ))}
          </ul>

          <div className="sp-knoepfe">
            <a href={BUCHUNG_URL} className="sp-knopf sp-knopf--primaer" target="_blank" rel="noopener noreferrer">
              Lern mich im Erstgespräch kennen <IconPfeil />
            </a>
            <a href={WA_HREF} className="sp-knopf sp-knopf--sekundaer" target="_blank" rel="noopener noreferrer">
              Auf WhatsApp schreiben
            </a>
          </div>
        </div>

        <div className="sp-um-bild">
          <span className="sp-um-schein" aria-hidden="true" />
          <Image
            src="/bilder/timm/TS-Anzug-Website.webp"
            alt="Timm Schurig im Anzug"
            width={1086}
            height={1448}
            sizes="(max-width: 1080px) 80vw, 480px"
          />
          <div className="sp-um-schild">
            <p className="sp-um-name">Timm Schurig</p>
            <p>Shopify SEO &amp; GEO · Langenfeld</p>
          </div>
        </div>
      </div>
    </section>
  )
}
