import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BASE_URL } from '@/lib/jsonld'
import V2Footer from '@/components/V2Footer'
import AblaufLinie from '@/components/home/AblaufLinie'
import CursorLicht from '@/components/home/CursorLicht'
import DemoProduktseite from '@/components/home/DemoProduktseite'
import KippKarte from '@/components/home/KippKarte'
import Reveal from '@/components/home/Reveal'
import Schaltpult from '@/components/home/Schaltpult'
import ScrollStory, { type Station } from '@/components/home/ScrollStory'
import ShopCheckFormular from '@/components/home/ShopCheckFormular'
import Zaehler from '@/components/home/Zaehler'
import {
  IconChat,
  IconEtikett,
  IconLink,
  IconPfeil,
  IconRaster,
  IconTasche,
  IconWerkzeug,
} from '@/components/home/Icons'
import '@/components/home/home.css'

/**
 * Startseite: SEO, GEO und KI-Automatisierung für Shopify-Shops.
 *
 * Grundlage ist das Briefing „Startseite-Briefing-Claude-Code.md“ (Dezember
 * 2026). Die Seite ist eine Server Component; interaktiv sind nur die
 * kleinen Client-Bausteine in components/home/. Alle Shop-Demos zeigen den
 * erfundenen Shop „Feldspur“ und sind als Demo gekennzeichnet – deshalb gibt
 * es für sie kein Product-, Offer- oder Review-Schema.
 *
 * Stile: components/home/home.css (Präfix h-). Navigation, Footer und
 * Schrift kommen wie bisher aus dem Layout.
 *
 * Offene Platzhalter stehen als <mark className="h-platzhalter"> im Text.
 */
const TITEL = 'Shopify SEO & GEO Freelancer | Timm Schurig'
const BESCHREIBUNG =
  'Mehr Bestellungen über Google und ChatGPT: Ich optimiere Shopify-Shops für Suche, Google Shopping und KI-Antworten. Kostenloser Shop-Check.'
const OG_BILD = `${BASE_URL}/og-image-timm-schurig-zentriert.png`

export const metadata: Metadata = {
  title: TITEL,
  description: BESCHREIBUNG,
  alternates: { canonical: `${BASE_URL}/` },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: `${BASE_URL}/`,
    siteName: 'Timm Schurig – Shopify SEO & GEO',
    title: TITEL,
    description: BESCHREIBUNG,
    images: [{ url: OG_BILD, width: 1200, height: 630, alt: TITEL }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITEL,
    description: BESCHREIBUNG,
    images: [OG_BILD],
  },
}

/* ── Inhalte ───────────────────────────────────────────────────────── */

const CHIPS = ['Online Store 2.0', 'Liquid', 'Metafields', 'Shopify Markets', 'Google Merchant Center']

/* Arbeitgeber aus dem Inhouse-SEO bewusst ohne Namen. */
const VERTRAUEN = [
  'Spezialisiert auf Shopify & Shopify Plus',
  'Inhouse E-Commerce-SEO bei einem großen deutschen Händler',
  'Eigener Shopify-Shop als Praxislabor',
  'Freiberuflich seit 2021',
  'Google Search Console',
  'Merchant Center',
  'GA4',
]

const PROBLEME = [
  {
    titel: 'Kategorien ranken nicht',
    text: 'Collections sind reine Produktlisten. Für Suchen wie „Hundeleine Leder kaufen“ fehlt Google der Grund, gerade deine Seite zu zeigen.',
  },
  {
    titel: 'Produkttexte sind austauschbar',
    text: 'Kopierte Herstellertexte stehen auf hundert anderen Shops. Ohne eigene Inhalte und strukturierte Daten gibt es keine Sternchen und Preise in der Suche.',
  },
  {
    titel: 'KI empfiehlt andere Shops',
    text: 'Immer mehr Kunden fragen ChatGPT oder sehen zuerst die KI-Übersicht von Google. Wer dort nicht genannt wird, fällt aus der Auswahl.',
  },
]

const STATIONEN: Station[] = [
  { titel: 'Google-Suche', text: 'Kunden suchen mit Kaufabsicht. Die richtigen Keywords entscheiden, ob dein Shop überhaupt auftaucht.' },
  { titel: 'Suchergebnis', text: 'Sterne, Preis und Verfügbarkeit direkt im Ergebnis, über sauberes Product-, Review- und Offer-Schema.' },
  { titel: 'KI-Antwort', text: 'GEO: Inhalte, Produktdaten und Erwähnungen, damit ChatGPT, Perplexity und Googles KI-Übersicht deinen Shop nennen.' },
  { titel: 'Kategorieseite', text: 'Suchintention im Titel, ein kurzer Einstieg, Filter ohne doppelte URLs und Ratgeber-Inhalte unter dem Raster.' },
  { titel: 'Produktseite', text: 'Eigene Produkttexte, Bewertungen, klare Lieferinfos. Damit aus dem Besuch eine Entscheidung wird.' },
  { titel: 'Warenkorb', text: 'Versandschwelle und passende Ergänzungen erhöhen den Warenkorbwert.' },
]

const LEISTUNGEN = [
  {
    icon: IconRaster,
    titel: 'Kategorie- und Collection-SEO',
    text: 'Keyword-Recherche mit Kaufabsicht, Struktur, Texte und interne Verlinkung für die Seiten, die am meisten Umsatz bringen können.',
    link: { href: '/seo-freelancer-langenfeld', text: 'Mehr über meine SEO-Arbeit' },
  },
  {
    icon: IconEtikett,
    titel: 'Produktseiten und strukturierte Daten',
    text: 'Eigene Produkttexte, Bewertungen und Preise als Rich Snippets, saubere Bilder und Alt-Texte.',
  },
  {
    icon: IconWerkzeug,
    titel: 'Technisches Shopify-SEO',
    text: 'Doppelte URLs, Filterseiten, Ladezeit, App-Ballast und Indexierung. Die Shopify-typischen Baustellen, die kaum jemand anfasst.',
  },
  {
    icon: IconChat,
    titel: 'GEO: Sichtbarkeit in KI-Antworten',
    text: 'Ich prüfe, ob ChatGPT, Perplexity und Googles KI-Übersicht deinen Shop nennen, und baue die Inhalte und Erwähnungen auf, die das ändern.',
    link: { href: '/geo-freelancer', text: 'Mehr über GEO' },
    dunkel: true,
  },
]

const SCHRITTE = [
  {
    titel: 'Kostenloser Shop-Check',
    text: 'Du bekommst ein persönliches Video mit den größten Hebeln in deinem Shop. Danach entscheidest du, ob wir zusammenarbeiten.',
  },
  {
    titel: 'Fundament in 30 Tagen',
    text: 'Technik aufräumen, Tracking einrichten, die wichtigsten Kategorien optimieren. Die schnellen Gewinne zuerst.',
  },
  {
    titel: 'Monatliches Wachstum',
    text: 'Jeden Monat neue Inhalte und Optimierungen, ein Dashboard mit Umsatz aus SEO und ein gemeinsamer Call.',
  },
]

/* Echte Zahlen aus der Search Console von SHS Spürhundesport, dieselben wie
   auf /geo-freelancer: letzte zwölf Monate, KI-Impressionen über drei Monate. */
const KENNZAHLEN = [
  { wert: 4975, label: 'Organische Klicks' },
  { wert: 26977, label: 'Impressionen in der Google-Suche' },
  { wert: 18.4, nachkomma: 1, suffix: ' %', label: 'Klickrate' },
  { wert: 430, label: 'Impressionen in KI-Antworten' },
]

/* Preise der Stufen 2 und 3 sind noch offen – siehe Platzhalter. */
const STUFEN = [
  { titel: 'Kostenloser Shop-Check', text: 'Persönliches Video-Audit: SEO, GEO und ein KI-Quick-Win.', preis: 'kostenlos' },
  {
    titel: 'KI-Sichtbarkeits-Report',
    text: 'Monatlicher Bericht, ob ChatGPT, Perplexity und Google deinen Shop nennen und was sich verändert hat.',
    platzhalter: true,
    preisVor: '',
    preisNach: ' € / Monat',
  },
  {
    titel: 'SEO- & GEO-Betreuung',
    text: 'Technisches Shopify-SEO, Kategorien, Produktseiten, strukturierte Daten, GEO, Reporting und Calls.',
    platzhalter: true,
    preisVor: 'ab ',
    preisNach: ' € / Monat',
    empfohlen: true,
  },
  {
    titel: 'KI-Automatisierung',
    text: 'Produkttexte im großen Stil mit Qualitätskontrolle, Produktdaten und Merchant-Feed, Service-Assistent.',
    preis: 'auf Anfrage',
  },
]

const FAQ: { q: string; a: string; platzhalter?: boolean }[] = [
  {
    q: 'Wann sehe ich Ergebnisse?',
    a: 'Technische Verbesserungen wirken oft nach wenigen Wochen. Neue Rankings brauchen meist drei bis sechs Monate.',
  },
  {
    q: 'Muss ich mein Theme wechseln?',
    a: 'Nein. Ich arbeite mit deinem bestehenden Shopify-Theme und passe nur an, was für SEO nötig ist.',
  },
  {
    q: 'Ist SEO durch KI nicht bald überflüssig?',
    a: 'Kaufsuchen landen weiter auf Shops. KI-Tools greifen dafür auf gut strukturierte Seiten zurück. Deshalb optimiere ich für beides.',
  },
  {
    q: 'Was kostet der Shop-Check?',
    a: 'Nichts. Du bekommst das Video auch dann, wenn wir am Ende nicht zusammenarbeiten.',
  },
  { q: 'Arbeitest du nur mit Shopify?', a: '[ANTWORT TIMM]', platzhalter: true },
]

/* ── Schema ────────────────────────────────────────────────────────── */

/* Ergänzt den globalen ProfessionalService (lib/jsonld.ts, gleiche @id) um
   die Shopify-Leistungen. Kein Product-Schema für die Feldspur-Demos. */
const LEISTUNG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${BASE_URL}/#business`,
  name: 'Timm Schurig – Shopify SEO & GEO',
  url: `${BASE_URL}/`,
  logo: `${BASE_URL}/favicon.svg`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Langenfeld (Rheinland)',
    addressRegion: 'Nordrhein-Westfalen',
    addressCountry: 'DE',
  },
  founder: { '@id': `${BASE_URL}/#person` },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Leistungen für Shopify-Shops',
    itemListElement: [
      'SEO für Shopify-Shops',
      'GEO: Sichtbarkeit in KI-Antworten für Shopify-Shops',
      'KI-Automatisierung für Shopify-Shops',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name, provider: { '@id': `${BASE_URL}/#person` } },
    })),
  },
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  /* Fragen mit offener Antwort bleiben draußen, bis der Text steht. */
  mainEntity: FAQ.filter((f) => !f.platzhalter).map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

/* ── Bausteine ─────────────────────────────────────────────────────── */

function Platzhalter({ children }: { children: React.ReactNode }) {
  return <mark className="h-platzhalter">{children}</mark>
}

function CheckKnopf({ text = 'Kostenlosen Shop-Check anfordern', klein = false }: { text?: string; klein?: boolean }) {
  return (
    <a href="#check" className={`h-knopf h-knopf--primaer${klein ? ' h-knopf--klein' : ''}`}>
      {text} <IconPfeil groesse={16} />
    </a>
  )
}

/* ── Seite ─────────────────────────────────────────────────────────── */

export default function Startseite() {
  return (
    <div className="h-start">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LEISTUNG_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      {/* Hero – Text links, Demo-Produktseite rechts. Text und Knöpfe hängen
          nicht von JavaScript ab; das LCP-Element ist die H1. */}
      <section className="h-hero h-dunkel">
        <CursorLicht />
        <div className="h-wrap h-hero-grid">
          <div className="h-hero-text">
            <p className="h-pill"><IconTasche groesse={15} /> SEO &amp; GEO für Shopify-Shops</p>
            <h1 className="h-h1">
              Mehr Bestellungen über Google und ChatGPT. <span className="h-gruen">Ohne mehr Werbebudget.</span>
            </h1>
            <p className="h-hero-sub">
              Ich optimiere Shopify-Shops so, dass Kategorien und Produkte in der Google-Suche, in
              Google Shopping und in KI-Antworten auftauchen. Und dass aus Besuchern Bestellungen
              werden.
            </p>
            <div className="h-hero-knoepfe">
              <CheckKnopf />
              <a href="#story" className="h-knopf h-knopf--sekundaer">Beispiele ansehen</a>
            </div>
            <ul className="h-chips" aria-label="Technik, mit der ich arbeite">
              {CHIPS.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>

          <div className="h-hero-demo">
            <DemoProduktseite />
            <p className="h-demo-hinweis">Demo-Produktseite zum Ausprobieren: Farbe, Größe und Menge sind klickbar.</p>
          </div>
        </div>
      </section>

      {/* Vertrauens-Laufband – zweite Kopie nur für die Endlosschleife. */}
      <div className="h-band" aria-label="Erfahrung und Werkzeuge">
        <div className="h-band-spur">
          {[0, 1].map((kopie) => (
            <ul key={kopie} aria-hidden={kopie === 1 || undefined}>
              {VERTRAUEN.map((v) => <li key={v}>{v}</li>)}
            </ul>
          ))}
        </div>
      </div>

      {/* Problem */}
      <section className="h-sektion h-hell">
        <div className="h-wrap">
          <div className="h-kopf">
            <h2 className="h-h2">Dein Shop hat gute Produkte. Google zeigt trotzdem die Konkurrenz.</h2>
            <p className="h-sub">Die meisten kleinen Shopify-Shops verlieren organischen Umsatz an denselben drei Stellen.</p>
          </div>
          <ul className="h-probleme">
            {PROBLEME.map((p, i) => (
              <Reveal as="li" key={p.titel} verzoegerung={i * 120} className="h-problem">
                <span className="h-problem-nr" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.titel}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Scroll-Story */}
      <section className="h-sektion h-hell h-hell--2" id="story">
        <div className="h-wrap">
          <div className="h-kopf">
            <p className="h-eyebrow">Was ich in deinem Shop baue</p>
            <h2 className="h-h2">Vom Suchergebnis bis zur Kasse</h2>
          </div>
          <ScrollStory stationen={STATIONEN} />
          <div className="h-mitte"><CheckKnopf /></div>
        </div>
      </section>

      {/* Conversion-Schaltpult */}
      <section className="h-sektion h-hell">
        <div className="h-wrap">
          <div className="h-kopf">
            <h2 className="h-h2">Probier es selbst: Was verkauft mehr?</h2>
            <p className="h-sub">Schalte Shopify-Features an und sieh, wie sich die Produktseite verändert.</p>
          </div>
          <Schaltpult />
          <p className="h-hinweis-klein">Demo. Welche Features in deinem Shop Sinn ergeben, zeigt der Shop-Check.</p>
        </div>
      </section>

      {/* Leistungen */}
      <section className="h-sektion h-hell h-hell--2" id="leistungen">
        <div className="h-wrap">
          <div className="h-kopf">
            <p className="h-eyebrow">Leistungen</p>
            <h2 className="h-h2">SEO, das auf Bestellungen zielt, nicht auf Rankings.</h2>
          </div>
          <div className="h-leistungen">
            {LEISTUNGEN.map((l, i) => {
              const Icon = l.icon
              return (
                <Reveal key={l.titel} verzoegerung={(i % 2) * 120}>
                  <KippKarte className={`h-leistung${l.dunkel ? ' h-leistung--dunkel' : ''}`}>
                    <span className="h-leistung-icon"><Icon groesse={22} /></span>
                    <h3>{l.titel}</h3>
                    <p>{l.text}</p>
                    {l.link && (
                      <Link href={l.link.href} className="h-textlink">
                        {l.link.text} <IconPfeil groesse={15} />
                      </Link>
                    )}
                  </KippKarte>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Ablauf – die Linie füllt sich beim Scrollen. */}
      <section className="h-sektion h-hell" id="ablauf">
        <div className="h-wrap">
          <div className="h-kopf">
            <h2 className="h-h2">In drei Schritten zu mehr organischem Umsatz</h2>
          </div>
          <AblaufLinie>
            {SCHRITTE.map((s, i) => (
              <li key={s.titel} className="h-schritt">
                <span className="h-schritt-nr" aria-hidden="true">{i + 1}</span>
                <h3>{s.titel}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </AblaufLinie>
        </div>
      </section>

      {/* Case – echte Zahlen aus der Search Console. */}
      <section className="h-sektion h-dunkel" id="case">
        <div className="h-wrap">
          <div className="h-case">
            <div className="h-case-text">
              <p className="h-eyebrow h-eyebrow--dunkel">Case</p>
              <h2 className="h-h2">SHS Spürhundesport: Nischen-Shop mit eigener Produktion</h2>
              <p>
                Ausrüstung für den Spürhundesport, aufgebaut und betreut auf Shopify. Hier teste ich
                jede Maßnahme, bevor ich sie Kunden empfehle.
              </p>
              <a href="https://shs-spuerhundesport.de" className="h-textlink h-textlink--dunkel" target="_blank" rel="noopener">
                Shop ansehen <IconLink groesse={15} />
              </a>
            </div>
            <Reveal className="h-case-bild">
              <Image
                src="/bilder/referenzen/Rezension-Hero-SHS-neu.webp"
                alt="Startseite des Shopify-Shops von SHS Spürhundesport"
                width={1670}
                height={912}
                sizes="(max-width: 960px) 92vw, 600px"
              />
            </Reveal>
          </div>
          <ul className="h-kennzahlen">
            {KENNZAHLEN.map((k) => (
              <li key={k.label}>
                <strong><Zaehler wert={k.wert} nachkommastellen={k.nachkomma} suffix={k.suffix} /></strong>
                <span>{k.label}</span>
              </li>
            ))}
          </ul>
          <p className="h-quelle">Google Search Console, letzte zwölf Monate · KI-Impressionen über drei Monate · Shop seit Dezember 2024</p>
        </div>
      </section>

      {/* Über mich */}
      <section className="h-sektion h-hell" id="ueber-mich">
        <div className="h-wrap h-ueber">
          <Reveal className="h-ueber-bild">
            <Image
              src="/bilder/timm/TS-Anzug-Website.webp"
              alt="Timm Schurig, Shopify-SEO-Freelancer aus Langenfeld"
              width={1086}
              height={1448}
              sizes="(max-width: 960px) 70vw, 380px"
            />
          </Reveal>
          <div className="h-ueber-text">
            <p className="h-eyebrow">Über mich</p>
            <h2 className="h-h2">Konzern-Know-how, Freelancer-Tempo</h2>
            <p>
              Ich bin Timm. Im Inhouse-SEO eines großen deutschen Händlers arbeite ich täglich an
              Kategorieseiten, Produktdaten und Sichtbarkeit in KI-Suchen. Dieses Wissen bringe ich zu
              kleinen Shopify-Shops, die sich keine Agentur leisten wollen.
            </p>
            <p>
              Du hast einen festen Ansprechpartner, keine Account-Manager-Kette und keine
              Knebelverträge.
            </p>
            <Link href="/blog" className="h-textlink">
              Was ich dabei lerne, steht im Blog <IconPfeil groesse={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Angebot */}
      <section className="h-sektion h-hell h-hell--2" id="angebot">
        <div className="h-wrap">
          <div className="h-kopf">
            <h2 className="h-h2">So arbeiten wir zusammen</h2>
          </div>
          <ol className="h-stufen">
            {STUFEN.map((s, i) => (
              <Reveal as="li" key={s.titel} verzoegerung={i * 100} className={`h-stufe${s.empfohlen ? ' h-stufe--empfohlen' : ''}`}>
                {s.empfohlen && <span className="h-stufe-marke">Empfohlen</span>}
                <span className="h-stufe-nr">Stufe {i + 1}</span>
                <h3>{s.titel}</h3>
                <p className="h-stufe-text">{s.text}</p>
                <p className="h-stufe-preis">
                  {s.platzhalter ? <>{s.preisVor}<Platzhalter>[PREIS]</Platzhalter>{s.preisNach}</> : s.preis}
                </p>
                <CheckKnopf text="Shop-Check anfordern" klein />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="h-sektion h-hell" id="faq">
        <div className="h-wrap h-faq-wrap">
          <div className="h-kopf">
            <h2 className="h-h2">Häufige Fragen</h2>
          </div>
          <div className="h-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<span className="h-faq-plus" aria-hidden="true" /></summary>
                <p>{f.platzhalter ? <Platzhalter>{f.a}</Platzhalter> : f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Abschluss mit Formular. #anfrage bleibt als Sprungmarke für alte Links. */}
      <section className="h-sektion h-hell h-abschluss" id="check">
        <span id="anfrage" className="h-anker" aria-hidden="true" />
        <div className="h-wrap">
          <div className="h-check h-dunkel">
            <div className="h-check-text">
              <h2 className="h-h2">Wo verliert dein Shop gerade Umsatz?</h2>
              <p>
                Schick mir deine Shop-URL. Du bekommst in 48 Stunden ein Video mit den drei größten
                Hebeln.
              </p>
            </div>
            <ShopCheckFormular />
          </div>
        </div>
      </section>

      <V2Footer
        sprungmarken={[
          { href: '#story', text: 'Beispiele' },
          { href: '#leistungen', text: 'Leistungen' },
          { href: '#case', text: 'Case' },
          { href: '#angebot', text: 'Angebot' },
          { href: '#check', text: 'Shop-Check' },
        ]}
      />
    </div>
  )
}
