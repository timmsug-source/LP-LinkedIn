import type { Metadata } from 'next'
import Image from 'next/image'
import { BASE_URL, breadcrumbSchema } from '@/lib/jsonld'
import BuchenKnopf from '@/components/BuchenKnopf'
import V2Footer from '@/components/V2Footer'

/**
 * Leistungsseite: Website erstellen lassen, für Selbstständige und Coaches.
 *
 * Hauptkeyword „Website erstellen lassen“, Nebenkeywords „website erstellen
 * lassen“ und „professionelle website erstellen“.
 *
 * Aktuell nur der Hero. Die frühere volle Fassung (Bento-Grid, Vergleich,
 * Pakete, FAQ …) liegt in archiv/app/website-erstellen-lassen/.
 */
const TITEL = 'Website erstellen lassen: für Selbstständige & Coaches'
const BESCHREIBUNG =
  'Professionelle Website erstellen lassen, die Anfragen bringt: Design, Texte, Online-Buchung und SEO aus einer Hand. Für Selbstständige und Coaches, zum Festpreis.'
const URL = `${BASE_URL}/website-erstellen-lassen`

/* Als dateModified im Schema. Bei jeder inhaltlichen Überarbeitung hochsetzen. */
const STAND = '2026-10-30'

export const metadata: Metadata = {
  title: TITEL,
  description: BESCHREIBUNG,
  alternates: { canonical: URL },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: URL,
    title: 'Website erstellen lassen | Timm Schurig',
    description: BESCHREIBUNG,
    images: [{ url: `${BASE_URL}/og-image-timm-schurig-zentriert.png`, width: 1200, height: 630, alt: 'Website erstellen lassen – Timm Schurig' }],
  },
}

/* ── Schema ────────────────────────────────────────────────────────── */

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${URL}#service`,
  name: 'Website erstellen lassen für Selbstständige und Coaches',
  serviceType: 'Webdesign',
  description:
    'Professionelle Websites für Selbstständige und Coaches: Positionierung, Texte, Design, Online-Terminbuchung, SEO und Technik aus einer Hand.',
  url: URL,
  provider: { '@id': `${BASE_URL}/#person` },
  audience: { '@type': 'BusinessAudience', name: 'Selbstständige, Coaches, Berater und Trainer' },
  areaServed: ['Langenfeld', 'Düsseldorf', 'Köln', 'NRW', 'Deutschland'],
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
  { name: 'Website erstellen lassen', url: URL },
])

/* ── Inhalte ───────────────────────────────────────────────────────── */

const CHIPS = [
  {
    text: 'Design',
    pos: 'v2-sfl-chip--1',
    icon: <path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4-4-7-9-7zM7.5 12h.01M9.5 8h.01M14.5 8h.01" />,
  },
  {
    text: 'Bei Google gefunden',
    pos: 'v2-sfl-chip--2',
    icon: <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.2 15.2 21 21" />,
  },
  {
    text: 'Online buchbar',
    pos: 'v2-sfl-chip--3',
    icon: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />,
  },
  {
    text: '5,0 Sterne',
    pos: 'v2-sfl-chip--4',
    icon: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
  },
]

/* ── Bausteine ─────────────────────────────────────────────────────── */

function Haken() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
  )
}

/* ── Seite ─────────────────────────────────────────────────────────── */

export default function WebsiteErstellenLassen() {
  return (
    <div className="v2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      {/* 1. Hero – Aufbau der Langenfeld-Seite, Hintergrund aus Website-Screens. */}
      <div className="v2-buehne">
        <section className="v2-hero v2-we-hero">
          <Image
            src="/bilder/hintergruende/Beispiel-Websites-Hero-Hintergrund.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="v2-hero-bild"
          />
          <div className="wrap v2-hero-grid">
            <div className="v2-hero-text">
              <h1 className="v2-hero-h1">
                Website erstellen lassen, die dir <span className="hl">Kunden bringt</span>
              </h1>
              <p className="v2-hero-sub">
                Für Selbstständige und Coaches: Ich baue deine professionelle Website, mit der du
                gefunden wirst, Vertrauen aufbaust und direkt gebucht wirst.
              </p>
              <ul className="v2-hero-punkte">
                <li><Haken />Texte, Design und Technik aus einer Hand</li>
                <li><Haken />Bei Google und in KI-Suchen sichtbar</li>
                <li><Haken />Festpreis statt Stundenzettel</li>
              </ul>
              <div className="v2-hero-cta">
                <BuchenKnopf />
                <span className="v2-hero-cta-hinweis">30 Minuten · unverbindlich · direkt im Kalender</span>
              </div>
            </div>

            <div className="v2-hero-portrait v2-sfl-portrait">
              <span className="v2-sfl-bildrahmen">
                <Image
                  src="/bilder/timm/TS-Anzug-Website.webp"
                  alt="Timm Schurig, Webdesigner für Selbstständige und Coaches"
                  width={1086}
                  height={1448}
                  priority
                  sizes="(max-width: 1024px) 80vw, 460px"
                />
                <ul className="v2-sfl-chips" aria-label="Schwerpunkte">
                  {CHIPS.map((c) => (
                    <li key={c.text} className={`v2-sfl-chip ${c.pos}`}>
                      <span className="v2-sfl-chip-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{c.icon}</svg>
                      </span>
                      {c.text}
                    </li>
                  ))}
                </ul>
              </span>
            </div>
          </div>
        </section>
      </div>

      <V2Footer basis="/" />
    </div>
  )
}
