import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BASE_URL, breadcrumbSchema } from '@/lib/jsonld'
import BuchenKnopf from '@/components/BuchenKnopf'
import KontaktBuchung from '@/components/KontaktBuchung'
import Kundenwebsites from '@/components/Kundenwebsites'
import V2Footer from '@/components/V2Footer'
import './ueber-mich.css'

/**
 * Über-mich-Seite.
 *
 * Alle Angaben stammen aus vorhandenen Texten: Startseite, GEO-Seite und den
 * archivierten Seiten (archiv/components/About.tsx, archiv/app/bewerbung).
 * Nichts zur Person ergänzen, was Timm nicht selbst geliefert hat.
 *
 * Klassen mit Präfix ub-, Stile in ueber-mich.css.
 */
const TITEL = 'Über mich: Timm Schurig, SEO & Webdesign Freelancer'
const BESCHREIBUNG =
  'Ich bin Timm Schurig, Freelancer für SEO, GEO und Webdesign aus Langenfeld. Seit 2021 selbstständig, 5,0 Sterne aus 15+ Bewertungen. Wer mit mir spricht, spricht mit dem, der umsetzt.'
const URL = `${BASE_URL}/ueber-mich`
const LINKEDIN = 'https://www.linkedin.com/in/timm-schurig/'

/* Als dateModified im Schema und in sitemap.ts. Bei Änderungen hochsetzen. */
const STAND = '2026-12-25'

export const metadata: Metadata = {
  title: TITEL,
  description: BESCHREIBUNG,
  alternates: { canonical: URL },
  openGraph: {
    type: 'profile',
    locale: 'de_DE',
    url: URL,
    title: TITEL,
    description: BESCHREIBUNG,
    images: [{ url: `${BASE_URL}/og-image-timm-schurig-zentriert.png`, width: 1200, height: 630, alt: 'Timm Schurig' }],
  },
}

const STATIONEN = [
  {
    zeit: 'Seit 2021',
    titel: 'Selbstständig als Freelancer',
    text: 'Angefangen auf Fiverr: Onpage-Optimierungen, Keyword-Recherchen und technische Audits für Kunden aus Deutschland, Österreich und der Schweiz. Später kam Webdesign dazu.',
  },
  {
    zeit: 'Seit über 2 Jahren',
    titel: 'SEO-Werkstudent bei toom Baumarkt in Köln',
    text: 'Ratgeber, Kategorieseiten im Shop und Digital PR, auf einer Domain mit Millionen Besuchern im Monat. Dort lerne ich, wie SEO in einem großen Unternehmen funktioniert.',
  },
  {
    zeit: 'Seit Dezember 2024',
    titel: 'Onlineshop für SHS Spürhundesport',
    text: 'Mit Shopify von null aufgebaut, SEO und GEO von Anfang an dabei. Zwölf Monate Search Console: 26.977 Impressionen und 4.975 Klicks.',
  },
  {
    zeit: 'Heute',
    titel: 'Website, SEO und GEO aus einer Hand',
    text: 'Ich arbeite mit Handwerksbetrieben, Coaches und kleinen Onlineshops. Remote in ganz Deutschland, im Rheinland auch gern persönlich.',
  },
]

const GRUNDSAETZE = [
  {
    titel: 'Du sprichst mit dem, der umsetzt',
    text: 'Kein Projektmanager dazwischen, keine Übergabe. Was wir besprechen, setze ich selbst um.',
  },
  {
    titel: 'Ich zeige dir Zahlen',
    text: 'Was eine Seite bringt, steht in der Search Console. Du siehst, was es gebracht hat, und nicht nur, was getan wurde.',
  },
  {
    titel: 'Ich sage dir, wenn es sich nicht lohnt',
    text: 'Wenn SEO oder GEO für dich gerade nicht der richtige Schritt ist, hörst du das im Erstgespräch von mir.',
  },
]

/* Wortlaut wie in der jeweiligen Bewertung, nicht glätten. */
const STIMMEN = [
  {
    text: 'Timm ist individuell auf mich eingegangen und hat mir mit meiner Homepage super geholfen. Danke dir und kann ich nur weiterempfehlen.',
    quelle: 'Bewertung auf Google',
  },
  {
    text: 'Danke Timm, es war mir eine Freude. Es war genau das, wonach ich gesucht habe. Kann Timm nur weiterempfehlen!',
    quelle: 'Bewertung auf Fiverr',
  },
  {
    text: 'Netter Kontakt, schnelle und zuverlässige Lieferung – alles bestens. Danke Timm!',
    quelle: 'Bewertung auf Fiverr',
  },
]

const PROFIL_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': URL,
  url: URL,
  name: TITEL,
  description: BESCHREIBUNG,
  inLanguage: 'de-DE',
  dateModified: STAND,
  isPartOf: { '@id': `${BASE_URL}/#website` },
  mainEntity: { '@id': `${BASE_URL}/#person` },
}

const BREADCRUMB_SCHEMA = breadcrumbSchema([
  { name: 'Startseite', url: BASE_URL },
  { name: 'Über mich', url: URL },
])

const SPRUNGMARKEN = [
  { href: '#warum', text: 'Warum ich das mache' },
  { href: '#weg', text: 'Mein Weg' },
  { href: '#projekte', text: 'Projekte' },
  { href: '#anfrage', text: 'Erstgespräch' },
]

export default function UeberMich() {
  return (
    <div className="v2 ub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFIL_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      {/* 1. Hero: freigestelltes Foto im Anzug vor grünem Schein. */}
      <section className="ub-hero">
        <div className="wrap ub-hero-grid">
          <div className="ub-hero-text">
            <h1 className="ub-h1">
              Hi, ich bin Timm. <span className="hl">Ich baue Websites und mache sie sichtbar.</span>
            </h1>
            <p className="ub-lead">
              Ich bin Freelancer für SEO, GEO und Webdesign aus Langenfeld, zwischen Düsseldorf und Köln.
              Kein Team, keine Agentur im Rücken: Jedes Projekt setze ich selbst um.
            </p>
            <div className="ub-knoepfe">
              <BuchenKnopf />
              <a href={LINKEDIN} className="ub-link" target="_blank" rel="noopener noreferrer">Auf LinkedIn vernetzen</a>
            </div>
            <ul className="ub-fakten">
              <li><strong>Seit 2021</strong> selbstständig</li>
              <li><strong>5,0 Sterne</strong> aus 15+ Bewertungen auf Fiverr und Google</li>
            </ul>
          </div>
          <div className="ub-hero-bild">
            <Image
              src="/bilder/timm/TS-Anzug-Website.webp"
              alt="Timm Schurig im Anzug"
              width={1086}
              height={1448}
              priority
              sizes="(max-width: 960px) 90vw, 560px"
            />
          </div>
        </div>
      </section>

      {/* 2. Antrieb */}
      <section className="ub-warum" id="warum">
        <div className="wrap ub-warum-grid">
          <div className="ub-warum-bild">
            <Image
              src="/bilder/timm/timm.png"
              alt="Porträt von Timm Schurig"
              width={1122}
              height={1402}
              sizes="(max-width: 960px) 90vw, 520px"
            />
          </div>
          <div className="ub-warum-text">
            <h2 className="ub-h2">Warum ich das mache</h2>
            <p className="ub-gross">
              Für den Moment, in dem eine Website, an der ich gearbeitet habe, auf Seite 1 landet. Und mein Kunde
              deswegen morgens Anfragen im Postfach hat.
            </p>
            <p>
              Checklisten abzuarbeiten reicht mir dafür nicht. Ich will verstehen, warum die eine Seite gefunden wird
              und die andere nicht. Deshalb schaue ich auch nach dem Launch in die Search Console und prüfe, ob du in
              den Antworten von ChatGPT und Perplexity auftauchst.
            </p>
            <p>
              Dass ich Websites selbst baue, hilft dabei. Finde ich ein technisches Problem, schreibe ich dir keine
              Liste für deinen Entwickler. Ich behebe es.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Stationen */}
      <section className="ub-weg" id="weg">
        <div className="wrap">
          <h2 className="ub-h2">Mein Weg bis hierher</h2>
          <dl className="ub-stationen">
            {STATIONEN.map((s) => (
              <div key={s.titel} className="ub-station">
                <dt>{s.zeit}</dt>
                <dd>
                  <h3>{s.titel}</h3>
                  <p>{s.text}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. Zusammenarbeit */}
      <section className="ub-arbeit">
        <div className="wrap">
          <h2 className="ub-h2">Worauf du dich verlassen kannst</h2>
          <ul className="ub-grundsaetze">
            {GRUNDSAETZE.map((g) => (
              <li key={g.titel}>
                <h3>{g.titel}</h3>
                <p>{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Projekte und Stimmen */}
      <section className="ub-projekte" id="projekte">
        <div className="wrap">
          <h2 className="ub-h2">Projekte, die ich gebaut habe</h2>
        </div>
        <Kundenwebsites />
        <div className="wrap">
          <ul className="ub-stimmen">
            {STIMMEN.map((s) => (
              <li key={s.text}>
                <figure>
                  <blockquote>„{s.text}“</blockquote>
                  <figcaption>{s.quelle}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="ub-mehr">
            Was die Zusammenarbeit kostet, steht offen auf der <Link href="/preise">Preisseite</Link>.
          </p>
        </div>
      </section>

      <KontaktBuchung />
      <V2Footer sprungmarken={SPRUNGMARKEN} />
    </div>
  )
}
