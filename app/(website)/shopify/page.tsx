import { BUCHUNG_URL } from '@/components/BuchenKnopf'
import type { Metadata } from 'next'
import Image from 'next/image'
import Probleme from './Probleme'
import KiSektion from './KiSektion'
import BeispielShop from './BeispielShop'
import UeberMich from './UeberMich'
import Preise from './Preise'
import Rechner from './Rechner'
import { BetreuungInhalt, BetreuungPasst } from './Betreuung'
import Ablauf from './Ablauf'
import Faq from './Faq'
import V2Footer from '@/components/V2Footer'
import './shopify.css'

/* Shopify-Seite, im Aufbau. Bleibt auf noindex, bis die Inhalte stehen. */
export const metadata: Metadata = {
  title: 'Shopify SEO Freelancer | Timm Schurig',
  description:
    'Shopify SEO und GEO vom Freelancer: Ich bringe Shopify-Shops in die Google-Suche und in KI-Antworten, damit mehr Bestellungen ohne Werbebudget reinkommen.',
  robots: { index: false, follow: true },
}

const WA_HREF =
  'https://wa.me/4915229515030?text=' +
  encodeURIComponent('Hallo Timm, ich habe einen Shopify-Shop und würde gerne über SEO sprechen.')

/* Preisbalken unter dem Hero. Zahlen wie auf /preise (Paket „Sichtbar“ ab
   390 €, 6 Monate Mindestlaufzeit). Kleinunternehmer: Endpreise ohne USt. */
const ECKDATEN = [
  { wert: 'ab 390 €', titel: 'SEO-Betreuung', text: 'pro Monat, GEO inklusive' },
  { wert: '6 Monate', titel: 'Mindestlaufzeit', text: 'danach monatlich kündbar' },
  { wert: 'SEO + GEO', titel: 'Ein Ansprechpartner', text: 'Sichtbar bei Google und in KI-Antworten' },
  { wert: '0 €', titel: 'Shop-Check', text: 'und erste Einschätzung, direkt mit mir' },
]

/* Footer-Spalte „Auf dieser Seite“ mit den Sektionen der Shopify-Seite */
const SPRUNGMARKEN = [
  { href: '#beispiel-shop', text: 'Beispiel-Shop' },
  { href: '#ueber-mich', text: 'Über mich' },
  { href: '#preise', text: 'Preise' },
  { href: '#rechner', text: 'Rechner' },
  { href: '#ablauf', text: 'Ablauf' },
  { href: '#faq', text: 'Häufige Fragen' },
]

function IconPfeil() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function ShopifySeite() {
  return (
    <>
      <div className="sp">
        <section className="sp-hero">
          {/* Hintergrundbild: links dunkle Fläche für den Text, rechts Shopify-Tasche mit Google und KI */}
          <Image
            src="/bilder/Hero-Shopify.webp"
            alt=""
            width={1983}
            height={793}
            priority
            sizes="(max-width: 1180px) 100vw, 90vw"
            className="sp-hero-bg"
          />
          <div className="sp-wrap sp-hero-grid">
            <div className="sp-hero-text">
              <h1 className="sp-h1">
                Mehr Bestellungen für deinen <span className="sp-nobr">Shopify-Shop.</span>{' '}
                <span className="sp-gruen">Über Google und <span className="sp-nobr">KI-Suche.</span></span>
              </h1>
              <p className="sp-sub">
                Ich optimiere Shopify-Shops so, dass Kategorien und Produkte bei Google, in Google Shopping und in
                Antworten von ChatGPT auftauchen. Mit sauberer Technik, starken Kategorieseiten und Produktdaten, die
                Suchmaschinen verstehen.
              </p>
              <div className="sp-knoepfe">
                <a href={BUCHUNG_URL} target="_blank" rel="noopener noreferrer" className="sp-knopf sp-knopf--primaer">
                  Kostenlosen Shop-Check anfordern <IconPfeil />
                </a>
                <a href={WA_HREF} className="sp-knopf sp-knopf--sekundaer" target="_blank" rel="noopener noreferrer">
                  Auf WhatsApp schreiben
                </a>
              </div>
            </div>

          </div>
        </section>

        <section className="sp-eckdaten" aria-label="Preise und Konditionen">
          <div className="sp-wrap">
            <ul className="sp-eckdaten-liste">
              {ECKDATEN.map((e) => (
                <li key={e.titel}>
                  <p className="sp-eckdaten-wert">{e.wert}</p>
                  <p className="sp-eckdaten-titel">{e.titel}</p>
                  <p className="sp-eckdaten-text">{e.text}</p>
                </li>
              ))}
            </ul>
            <p className="sp-eckdaten-fuss">
              Endpreise, keine Umsatzsteuer nach § 19 UStG. Einmaliges Onboarding 290–490 €.
            </p>
          </div>
        </section>

        <Probleme />
        <KiSektion />
        <BeispielShop />
        <UeberMich />
        <Preise />
        <Rechner />
        <BetreuungInhalt />
        <Ablauf />
        <BetreuungPasst />
        <Faq />
      </div>
      <V2Footer sprungmarken={SPRUNGMARKEN} />
    </>
  )
}
