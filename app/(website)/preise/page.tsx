import type { Metadata } from 'next'
import { BASE_URL, breadcrumbSchema } from '@/lib/jsonld'
import BuchenKnopf from '@/components/BuchenKnopf'
import V2Footer from '@/components/V2Footer'

/**
 * Preisseite: SEO-Pakete, Laufzeiten und Website zum SEO-Vertrag.
 *
 * Grundlage ist das Preismodell vom 08.11.2026 (iCloud „Preisgestaltung &
 * Content-Strategie/SEO-Retainer-Preismodell.pdf"). Übernommen ist nur, was
 * Kunden sehen sollen – die interne Einschätzung, Kapazitätsplanung und die
 * Regel für Bestandskunden bleiben draußen. Die Preise im Modell sind
 * Richtwerte; auf der Seite stehen sie als feste Zahlen mit dem Hinweis,
 * dass der Umfang im Erstgespräch festgelegt wird.
 *
 * Kopf, Abschnitte, FAQ und Abschluss nutzen die Klassen der Blog-Übersicht
 * und der GEO-Seite (`v2-bl-…`, `v2-geo-…`, `v2-faq-…`). Eigen sind nur die
 * Bausteine mit `v2-pr-…`, Stile am Ende von globals.css.
 */
const TITEL = 'Preise für SEO, GEO & Website | Timm Schurig'
const BESCHREIBUNG =
  'Transparente Preise: SEO-Betreuung ab 390 € im Monat, Website-Relaunch ab 790 € mit SEO-Vertrag. Feste Pakete, klare Laufzeiten, monatlicher Bericht.'
const URL = `${BASE_URL}/preise`

/* Als dateModified im Schema und in sitemap.ts. Bei jeder Preisänderung hochsetzen. */
const STAND = '2026-12-12'

export const metadata: Metadata = {
  title: TITEL,
  description: BESCHREIBUNG,
  alternates: { canonical: URL },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: URL,
    title: 'Preise für SEO, GEO & Website | Timm Schurig',
    description: BESCHREIBUNG,
    images: [{ url: `${BASE_URL}/og-image-timm-schurig-zentriert.png`, width: 1200, height: 630, alt: 'Preise – Timm Schurig' }],
  },
}

/* ── Inhalte ───────────────────────────────────────────────────────── */

type Leistung = { text: string; drin: boolean }

/* Output statt „SEO-Betreuung": Jede Karte sagt, was jeden Monat passiert. */
const PAKETE: {
  name: string
  preis: number
  ab: boolean
  fuer: string
  output: string
  leistungen: Leistung[]
  empfohlen: boolean
}[] = [
  {
    name: 'Sichtbar',
    preis: 390,
    ab: false,
    fuer: 'Für Solo-Selbstständige und Coaches, die lokal gefunden werden wollen.',
    output: '1 neue Seite oder 1 Artikel pro Monat',
    leistungen: [
      { text: 'Technisches SEO & Monitoring', drin: true },
      { text: 'Google-Unternehmensprofil', drin: true },
      { text: 'GEO-Basis: strukturierte Daten für KI-Suchen', drin: true },
      { text: 'Kurzer Monatsbericht', drin: true },
      { text: 'Linkaufbau & Citations', drin: false },
    ],
    empfohlen: false,
  },
  {
    name: 'Wachstum',
    preis: 690,
    ab: false,
    fuer: 'Für Berater und kleine Unternehmen, die spürbar mehr Anfragen wollen.',
    output: '2–3 neue Inhalte pro Monat',
    leistungen: [
      { text: 'Technisches SEO & Monitoring', drin: true },
      { text: 'Google-Unternehmensprofil', drin: true },
      { text: 'GEO: strukturierte Daten und Erwähnungen', drin: true },
      { text: 'Linkaufbau & Citations', drin: true },
      { text: 'Monatsbericht mit Call', drin: true },
    ],
    empfohlen: true,
  },
  {
    name: 'Dominanz',
    preis: 990,
    ab: true,
    fuer: 'Für KMU mit mehreren Standorten oder Angeboten.',
    output: '4 und mehr neue Inhalte pro Monat',
    leistungen: [
      { text: 'Technisches SEO & Monitoring', drin: true },
      { text: 'Google-Unternehmensprofil', drin: true },
      { text: 'GEO inklusive Tracking in ChatGPT & Perplexity', drin: true },
      { text: 'Linkaufbau & Citations', drin: true },
      { text: 'Monatsbericht mit Strategie-Call', drin: true },
    ],
    empfohlen: false,
  },
]

const LAUFZEITEN = [
  {
    titel: '6 Monate',
    wert: 'Standardpreis',
    text: 'Die Mindestlaufzeit. SEO braucht 3 bis 6 Monate, bis es wirkt. Dazu kommt eine einmalige Onboarding-Gebühr von 290 bis 490 € für Audit, Keyword-Recherche und Strategie.',
    hervorgehoben: false,
  },
  {
    titel: '12 Monate',
    wert: '10–15 % günstiger',
    text: 'Pro Monat günstiger oder alternativ der Website-Bonus. Die Onboarding-Gebühr entfällt.',
    hervorgehoben: true,
  },
  {
    titel: 'Danach',
    wert: 'monatlich kündbar',
    text: 'Nach der Mindestlaufzeit bleibst du, weil es sich lohnt, nicht weil ein Vertrag dich hält.',
    hervorgehoben: false,
  },
]

/* Die Website wird mit SEO-Vertrag zum Einstiegsangebot – der Rabatt ist sichtbar. */
const WEBSITE = [
  { titel: 'Ohne SEO-Vertrag', preis: '2.000–2.500 €', zusatz: 'regulärer Preis', hervorgehoben: false },
  { titel: 'Mit 6 Monaten SEO', preis: '1.290 €', zusatz: 'einmalig', hervorgehoben: false },
  { titel: 'Mit 12 Monaten SEO', preis: '790 €', zusatz: 'einmalig', hervorgehoben: true },
]

const KPIS = ['Sichtbarkeit', 'Klicks', 'Anfragen', 'KI-Erwähnungen']

const FAQ = [
  {
    q: 'Warum beträgt die Mindestlaufzeit 6 Monate?',
    a: 'SEO braucht 3 bis 6 Monate, bis es wirkt. Bei 3 Monaten würdest du genau dann aufhören, wenn es anfängt zu greifen. Außerdem ist der erste Monat der aufwendigste: Audit, Struktur und Technik.',
  },
  {
    q: 'Was passiert nach der Mindestlaufzeit?',
    a: 'Danach ist die Betreuung monatlich kündbar. Im Halbjahres-Review schauen wir gemeinsam auf die Zahlen und entscheiden, ob und wie es weitergeht.',
  },
  {
    q: 'Warum ist die Website mit SEO-Vertrag günstiger?',
    a: 'Weil sich eine Website erst lohnt, wenn sie gefunden wird. Mit einem SEO-Vertrag wird sie zum Einstieg: 1.290 € bei 6 Monaten, 790 € bei 12 Monaten statt regulär 2.000 bis 2.500 €.',
  },
  {
    q: 'Gibt es eine Ranking-Garantie?',
    a: 'Nein, seriös kann das niemand versprechen. Du bekommst aber jeden Monat klare Zahlen zu Sichtbarkeit, Klicks, Anfragen und KI-Erwähnungen und siehst genau, was sich bewegt.',
  },
  {
    q: 'Was muss ich selbst beisteuern?',
    a: 'Die Zugänge in der ersten Woche, Infos zu deinem Angebot und deiner Zielgruppe und Freigaben innerhalb von 5 Werktagen. Sonst verschiebt sich der Plan.',
  },
  {
    q: 'Kommt auf die Preise noch Umsatzsteuer?',
    a: 'Nein. Als Kleinunternehmer nach § 19 UStG berechne ich keine Umsatzsteuer, die genannten Preise sind Endpreise.',
  },
]

/* ── Schema ────────────────────────────────────────────────────────── */

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${URL}#service`,
  name: 'SEO- und GEO-Betreuung',
  serviceType: 'Suchmaschinenoptimierung',
  url: URL,
  provider: { '@id': `${BASE_URL}/#person` },
  areaServed: ['Langenfeld', 'Düsseldorf', 'Köln', 'NRW', 'Deutschland'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'SEO-Pakete',
    itemListElement: PAKETE.map((p) => ({
      '@type': 'Offer',
      name: `SEO-Paket ${p.name}`,
      description: `${p.output}. ${p.fuer}`,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: p.preis,
        priceCurrency: 'EUR',
        unitText: 'Monat',
        ...(p.ab ? { minPrice: p.preis } : {}),
      },
    })),
  },
}

const WEBPAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': URL,
  url: URL,
  name: TITEL,
  description: BESCHREIBUNG,
  inLanguage: 'de-DE',
  dateModified: STAND,
  isPartOf: { '@id': `${BASE_URL}/#website` },
  about: { '@id': `${URL}#service` },
  author: { '@id': `${BASE_URL}/#person` },
}

const BREADCRUMB_SCHEMA = breadcrumbSchema([
  { name: 'Startseite', url: BASE_URL },
  { name: 'Preise', url: URL },
])

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

/* ── Bausteine ─────────────────────────────────────────────────────── */

function Haken() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
  )
}

function Strich() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M6 12h12" /></svg>
  )
}

const euro = (n: number) => `${n.toLocaleString('de-DE')} €`

/* ── Seite ─────────────────────────────────────────────────────────── */

export default function Preise() {
  return (
    <div className="v2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      {/* 1. Kopf – schlicht wie die Blog-Übersicht: Wer Preise sucht, will Zahlen. */}
      <section className="v2-bl-hero">
        <div className="wrap">
          <h1 className="v2-bl-h1">
            Preise für <span className="hl">SEO, GEO &amp; Website</span>
          </h1>
          <p className="v2-bl-sub">
            Feste Monatspakete statt Stundenzettel. Du weißt vorher, was es kostet und was du
            jeden Monat dafür bekommst.
          </p>
          <span className="v2-bl-anzahl">Endpreise, keine Umsatzsteuer nach § 19 UStG</span>
        </div>
      </section>

      {/* 2. SEO-Pakete */}
      <section className="v2-geo-sektion v2-pr-pakete-sektion" id="pakete">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              SEO-Betreuung <span className="hl">mit System</span>
            </h2>
            <p className="v2-geo-sub">
              Drei Pakete für Sichtbarkeit in Google und KI-Suchen. Alle mit technischer Pflege,
              Unternehmensprofil und Monatsbericht. Der Unterschied liegt im Tempo.
            </p>
          </div>

          <ul className="v2-pr-pakete">
            {PAKETE.map((p) => (
              <li key={p.name} className={`v2-pr-paket${p.empfohlen ? ' v2-pr-paket--empfohlen' : ''}`}>
                {p.empfohlen && <span className="v2-pr-marke">Empfohlen</span>}
                <h3 className="v2-pr-name">{p.name}</h3>
                <p className="v2-pr-fuer">{p.fuer}</p>
                <p className="v2-pr-preis">
                  {p.ab && <span className="v2-pr-ab">ab </span>}
                  {euro(p.preis)}
                  <span className="v2-pr-einheit"> / Monat</span>
                </p>
                <p className="v2-pr-output">{p.output}</p>
                <ul className="v2-pr-leistungen">
                  {p.leistungen.map((l) => (
                    <li key={l.text} className={l.drin ? '' : 'v2-pr-fehlt'}>
                      {l.drin ? <Haken /> : <Strich />}
                      <span>{l.text}{!l.drin && <span className="sr-only"> (nicht enthalten)</span>}</span>
                    </li>
                  ))}
                </ul>
                <BuchenKnopf label="Erstgespräch buchen" className={p.empfohlen ? '' : 'v2-pr-knopf-leise'} />
              </li>
            ))}
          </ul>

          <p className="v2-geo-hinweis v2-pr-hinweis">
            <strong>Richtpreise:</strong> Den genauen Umfang legen wir im kostenlosen Erstgespräch
            fest. Keine Ranking-Garantie, aber jeden Monat klare Zahlen zu{' '}
            {KPIS.join(', ').replace(/, ([^,]*)$/, ' und $1')}.
          </p>
        </div>
      </section>

      {/* 3. Laufzeiten */}
      <section className="v2-geo-sektion" id="laufzeiten">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Laufzeiten, die <span className="hl">zu SEO passen</span>
            </h2>
            <p className="v2-geo-sub">
              SEO wirkt nach 3 bis 6 Monaten. Deshalb starten alle Pakete mit 6 Monaten, wer
              länger plant, zahlt weniger.
            </p>
          </div>

          <ul className="v2-pr-laufzeiten">
            {LAUFZEITEN.map((l) => (
              <li key={l.titel} className={`v2-pr-laufzeit${l.hervorgehoben ? ' v2-pr-laufzeit--akzent' : ''}`}>
                <h3>{l.titel}</h3>
                <p className="v2-pr-laufzeit-wert">{l.wert}</p>
                <p className="v2-pr-laufzeit-text">{l.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Website zum SEO-Vertrag */}
      <section className="v2-geo-sektion" id="website">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Deine Website, <span className="hl">günstiger mit SEO</span>
            </h2>
            <p className="v2-geo-sub">
              Eine neue Website lohnt sich erst, wenn sie gefunden wird. Mit einem SEO-Vertrag
              wird der Neubau oder Relaunch deshalb deutlich günstiger.
            </p>
          </div>

          <ul className="v2-pr-website">
            {WEBSITE.map((w) => (
              <li key={w.titel} className={`v2-pr-wkarte${w.hervorgehoben ? ' v2-pr-wkarte--akzent' : ''}`}>
                <h3>{w.titel}</h3>
                <p className="v2-pr-wpreis">{w.preis}</p>
                <p className="v2-pr-wzusatz">{w.zusatz}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="v2-faq" id="haeufige-fragen">
        <div className="wrap">
          <div className="v2-faq-kopf">
            <h2 className="v2-faq-h2">
              Häufige Fragen zu den <span className="hl">Preisen</span>
            </h2>
            <p className="v2-faq-sub">
              Deine Frage ist nicht dabei? Schreib mir, die Antwort kommt meist am selben Tag.
            </p>
          </div>

          <div className="v2-faq-liste">
            {FAQ.map((f) => (
              <details key={f.q} className="v2-faq-item">
                <summary>
                  {f.q}
                  <span className="v2-faq-plus" aria-hidden="true" />
                </summary>
                <div className="v2-faq-antwort">
                  <p>{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Abschluss – führt wie alle Knöpfe zur Terminbuchung. */}
      <section className="v2-geo-abschluss" id="anfrage">
        <div className="wrap">
          <div className="v2-geo-abschluss-box">
            <h2 className="v2-geo-h2">
              Welches Paket <span className="hl">passt zu dir?</span>
            </h2>
            <p>
              Im kostenlosen Erstgespräch schauen wir auf deine Website und deine Ziele, und ich
              sage dir ehrlich, welcher Umfang sich lohnt. 30 Minuten, unverbindlich.
            </p>
            <div className="v2-geo-abschluss-knoepfe">
              <BuchenKnopf />
            </div>
          </div>
        </div>
      </section>

      <V2Footer
        sprungmarken={[
          { href: '#pakete', text: 'SEO-Pakete' },
          { href: '#laufzeiten', text: 'Laufzeiten' },
          { href: '#website', text: 'Website' },
          { href: '#haeufige-fragen', text: 'Häufige Fragen' },
          { href: '#anfrage', text: 'Erstgespräch' },
        ]}
      />
    </div>
  )
}
