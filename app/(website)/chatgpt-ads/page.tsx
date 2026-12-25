import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BASE_URL, breadcrumbSchema } from '@/lib/jsonld'
import BuchenKnopf from '@/components/BuchenKnopf'
import V2Footer from '@/components/V2Footer'

/**
 * Leistungsseite: ChatGPT Ads.
 *
 * Verkauft die Betreuung von ChatGPT Ads: Einrichtung, Anzeigen, Landingpage,
 * Tracking und GEO aus einer Hand. Erklärt wird nur so viel, wie für die
 * Entscheidung nötig ist; die Detailfragen stehen in der FAQ.
 *
 * Grafiken sind HTML/CSS statt Bilder (Stile `.v2-ca-…` am Ende von
 * globals.css). Hero, Streifen, Kopfzeilen, Pakete, FAQ und Abschluss nutzen
 * die Klassen der GEO-Seite (`.v2-geo-…`), damit beide Seiten gleich aussehen.
 *
 * Faktenstand: STAND. Belegt mit OpenAI, Verbraucherzentrale,
 * OnlineMarketing.de, Notebookcheck und Axios; die Quellen stehen bewusst
 * nicht auf der Seite. Klickpreise und Mindestbudgets fehlen, weil OpenAI
 * dazu keine Preisliste veröffentlicht.
 *
 * ⚠️ Die Pakete haben noch keine Preise – vor dem Livegang eintragen.
 */
const TITEL = 'ChatGPT Ads Freelancer: Werbung in ChatGPT | Timm Schurig'
const BESCHREIBUNG =
  'ChatGPT Ads einrichten lassen: Anzeigen, Landingpage, Tracking und GEO aus einer Hand. Sei sichtbar, wenn deine Kunden ChatGPT fragen. Kostenloser Ads-Check.'
const URL = `${BASE_URL}/chatgpt-ads`

/* Als dateModified im Schema. Bei jeder inhaltlichen Überarbeitung hochsetzen. */
const STAND = '2026-10-27'

export const metadata: Metadata = {
  title: TITEL,
  description: BESCHREIBUNG,
  alternates: { canonical: URL },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: URL,
    title: 'ChatGPT Ads einrichten lassen | Timm Schurig',
    description: BESCHREIBUNG,
    images: [{ url: `${BASE_URL}/og-image-timm-schurig-zentriert.png`, width: 1200, height: 630, alt: 'ChatGPT Ads – Timm Schurig' }],
  },
}

/* ── Schema ────────────────────────────────────────────────────────── */

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${URL}#service`,
  name: 'ChatGPT Ads – Einrichtung, Betreuung und Landingpages',
  serviceType: 'Werbung in ChatGPT',
  description:
    'Einrichtung und Betreuung von ChatGPT Ads: Ads-Check, Werbekonto, Anzeigen, Landingpage, Tracking und monatliche Optimierung, verbunden mit GEO für Nennungen in den Antworten selbst.',
  url: URL,
  provider: { '@id': `${BASE_URL}/#person` },
  audience: { '@type': 'BusinessAudience', name: 'Selbstständige, Onlineshops und kleine Unternehmen' },
  areaServed: ['Deutschland', 'Österreich', 'Schweiz'],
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
  { name: 'ChatGPT Ads', url: URL },
])

/* ── Inhalte ───────────────────────────────────────────────────────── */

/* Unter dem Hero: was du bei mir bekommst. */
const STREIFEN = [
  { titel: 'Früh dabei', text: 'Lernen, was wirkt, bevor die Konkurrenz nachzieht.' },
  { titel: 'Landingpage inklusive', text: 'Klicks landen auf einer Seite, die überzeugt.' },
  { titel: 'Messbar', text: 'Du siehst, welche Anfragen die Anzeigen bringen.' },
  { titel: 'Ads und GEO', text: 'Unter der Antwort werben und in ihr genannt werden.' },
]

/* Chips um das Porträt im Hero – gleicher Aufbau wie auf der Langenfeld-Seite. */
const CHIPS = [
  {
    text: 'ChatGPT Ads',
    pos: 'v2-sfl-chip--1',
    icon: <path d="M12 3.2l1.9 4.6 4.6 1.9-4.6 1.9L12 16.2l-1.9-4.6L5.5 9.7l4.6-1.9zM18.4 15.6l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z" />,
  },
  {
    text: 'Landingpage',
    pos: 'v2-sfl-chip--2',
    icon: <path d="M4 5h16v14H4zM4 9h16M8 13h5" />,
  },
  {
    text: 'Messbar',
    pos: 'v2-sfl-chip--3',
    icon: <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />,
  },
  {
    text: '5,0 Sterne',
    pos: 'v2-sfl-chip--4',
    icon: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
  },
]

/* Hintergrund des Heros: schräge Wand aus ChatGPT-Elementen. Jede Spalte
   ist eine Folge aus Antwort ('a'), Anzeige ('g' = gesponsert) und
   Eingabezeile ('f' = Frage). Rein dekorativ. */
const WAND = [
  ['a', 'g', 'f', 'a', 'g'],
  ['f', 'a', 'g', 'a', 'f'],
  ['g', 'a', 'f', 'g', 'a'],
  ['a', 'f', 'a', 'g', 'f'],
]

function WandKarte({ art }: { art: string }) {
  if (art === 'f') {
    return (
      <div className="v2-ca-wand-frage">
        <span>Frag ChatGPT …</span>
        <i />
      </div>
    )
  }
  if (art === 'g') {
    return (
      <div className="v2-ca-wand-anzeige">
        <span className="v2-ca-wand-label">Gesponsert</span>
        <div>
          <b />
          <span><i /><i /><i className="kurz" /></span>
        </div>
      </div>
    )
  }
  return (
    <div className="v2-ca-wand-antwort">
      <i className="blase" />
      <i /><i /><i /><i className="kurz" />
    </div>
  )
}

/* Warum jetzt: drei Gründe, groß gesetzt. */
const GRUENDE = [
  {
    zahl: '800 Mio.',
    titel: 'Menschen pro Woche',
    text: 'So viele nutzten ChatGPT laut OpenAI schon im Oktober 2025. Viele davon fragen dort, bevor sie kaufen oder anfragen.',
  },
  {
    zahl: 'Seit Aug.',
    titel: 'live in Deutschland',
    text: 'Seit dem 24. August 2026 laufen Anzeigen, seit dem 31. August kannst du sie selbst buchen. Wer jetzt testet, sammelt Erfahrung, bevor die Konkurrenz nachzieht.',
  },
  {
    zahl: '1 Moment',
    titel: 'der zählt',
    text: 'Deine Anzeige erscheint genau dann, wenn jemand nach deinem Thema fragt. Nicht beim Scrollen, sondern bei der Entscheidung.',
  },
]

/* Leistungen: sechs Bausteine, alles inklusive. */
type Karte = { titel: string; text: string; icon: ReactNode }
const LEISTUNGEN: Karte[] = [
  {
    titel: 'Ads-Check und Strategie',
    text: 'Ich finde heraus, welche Fragen deine Kunden ChatGPT stellen, ob Wettbewerber schon werben und mit welchem Budget sich ein Test lohnt.',
    icon: <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.2 15.2 21 21" />,
  },
  {
    titel: 'Werbekonto und Einrichtung',
    text: 'Konto anlegen, Firma verifizieren, Abrechnung einrichten. Du behältst die volle Kontrolle über Konto und Budget.',
    icon: <path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6zM9 12l2 2 4-4" />,
  },
  {
    titel: 'Anzeigen, die zur Frage passen',
    text: 'Titel, Text und Bild, geschrieben für den Moment der Frage. Mehrere Varianten, damit wir sehen, welche wirkt.',
    icon: <path d="M4 5h16v10H8l-4 4zM8 9h8M8 12h5" />,
  },
  {
    titel: 'Landingpage, die überzeugt',
    text: 'Wer klickt, will eine Antwort, keine Startseite. Ich baue die Zielseite selbst, schnell und genau auf die Anzeige zugeschnitten.',
    icon: <path d="M4 5h16v14H4zM4 9h16M8 13h5" />,
  },
  {
    titel: 'Tracking mit Einwilligung',
    text: 'Messung über Pixel oder Conversions-Schnittstelle, sauber mit Cookie-Einwilligung. So siehst du Anfragen und Verkäufe, nicht nur Klicks.',
    icon: <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />,
  },
  {
    titel: 'Optimierung und GEO',
    text: 'Monatlich nachsteuern, was nicht wirkt, abschalten. Parallel sorge ich dafür, dass ChatGPT dich auch in der Antwort selbst nennt.',
    icon: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />,
  },
]

/* Anatomie: die vier Zonen der Beispiel-Antwort, aus Sicht des Kunden. */
const ZONEN = [
  { n: '1', titel: 'Die Frage deines Kunden', text: 'Sie bestimmt, welche Anzeige erscheint. Deshalb starten wir mit den Fragen, die deine Kunden wirklich stellen.' },
  { n: '2', titel: 'Die Antwort', text: 'Hier kann man sich nicht einkaufen. Hier wirst du genannt, wenn Website und Profile stimmen. Das erledige ich über GEO.' },
  { n: '3', titel: 'Gesponsert', text: 'Eine Linie trennt Antwort und Anzeige. Klar gekennzeichnet, das schafft Vertrauen.' },
  { n: '4', titel: 'Deine Anzeige', text: 'Marke, Titel, Text, Bild und Link zu deiner Landingpage. Die buchen und optimieren wir gemeinsam.' },
]

/* Der Unterschied zur typischen Ads-Agentur. */
const UNTERSCHIED = [
  { titel: 'Ich baue die Zielseite selbst', text: 'Keine Abstimmung zwischen Agentur, Webdesigner und Texter. Anzeige und Seite kommen aus einem Guss.' },
  { titel: 'Ads und GEO zusammen gedacht', text: 'Du stehst unter der Antwort und in ihr. Viele Anbieter machen nur eins von beidem.' },
  { titel: 'Du sprichst mit dem, der umsetzt', text: 'Kein Account-Manager, keine Weitergabe. Entscheidungen oft am selben Tag.' },
]

/* Vergleich der drei Wege, als Skizze, wo man erscheint. */
const VERGLEICH = [
  {
    id: 'google',
    name: 'Google Ads',
    kurz: 'Anzeige über den Suchergebnissen',
    zeilen: [
      { k: 'Auslöser', v: 'Suchbegriff' },
      { k: 'Stärke', v: 'Große Reichweite, genaue Ortsausrichtung' },
      { k: 'Endet', v: 'sobald das Budget stoppt' },
    ],
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT Ads',
    kurz: 'Anzeige unter der KI-Antwort',
    zeilen: [
      { k: 'Auslöser', v: 'Thema des Gesprächs' },
      { k: 'Stärke', v: 'Neuer Kanal, Anzeige im Moment der Frage' },
      { k: 'Endet', v: 'sobald das Budget stoppt' },
    ],
  },
  {
    id: 'geo',
    name: 'GEO',
    kurz: 'Nennung in der KI-Antwort selbst',
    zeilen: [
      { k: 'Auslöser', v: 'Frage, auf die du die beste Antwort bist' },
      { k: 'Stärke', v: 'Vertrauen, keine Klickkosten, auch lokal' },
      { k: 'Endet', v: 'wirkt weiter, solange die Grundlage stimmt' },
    ],
  },
]

/* Drei Beispiel-Landingpages als Vorlagen (eigene Seiten unter app/(beispiele)). */
const BEISPIELE = [
  {
    href: '/chatgpt-ads-beispiel-1',
    bild: '/bilder/beispiele/chatgpt-ads/lp-1.png',
    art: 'Software',
    marke: 'Stundenwerk',
    frage: 'Welches Tool eignet sich für Zeiterfassung im Team?',
    text: 'SaaS-Seite, die das Produkt sofort zeigt: App-Ansicht, drei Vorteile, ein Preis, ein Knopf.',
    ziel: 'Testkonto',
    bausteine: ['App-Ansicht', 'Kundenstimme', 'Preis'],
    farbe: 'lila',
  },
  {
    href: '/chatgpt-ads-beispiel-2',
    bild: '/bilder/beispiele/chatgpt-ads/lp-2.png',
    art: 'Onlineshop',
    marke: 'Mahlgut',
    frage: 'Welche Kaffeemühle lohnt sich für Einsteiger?',
    text: 'Ein Produkt statt Shop-Startseite: Preis, Vergleich und Bewertungen, Kaufleiste immer im Blick.',
    ziel: 'Kauf',
    bausteine: ['Vergleich', 'Bewertungen', 'Starter-Set'],
    farbe: 'braun',
  },
  {
    href: '/chatgpt-ads-beispiel-3',
    bild: '/bilder/beispiele/chatgpt-ads/lp-3.png',
    art: 'B2B mit Quiz',
    marke: 'Belegklar',
    frage: 'Wer hilft uns bei der Umstellung auf E-Rechnung?',
    text: 'Quiz als Gespräch mit einer Beraterin: drei Fragen, persönliche Frist, dann erst die Kontaktdaten.',
    ziel: 'Anfrage',
    bausteine: ['Quiz', 'Fristen', 'Fahrplan'],
    farbe: 'petrol',
  },
]

/* Ablauf in vier Schritten – als Zeitstrahl. */
const ABLAUF = [
  { wann: '30 Min.', titel: 'Kostenloser Ads-Check', text: 'Wir prüfen, ob ChatGPT Ads für dich passen und was ein Test kosten würde.' },
  { wann: 'Woche 1', titel: 'Einrichtung', text: 'Konto, Tracking und Strategie stehen, Anzeigen sind geschrieben.' },
  { wann: 'Woche 2', titel: 'Landingpage und Start', text: 'Die Zielseite ist live, die ersten Anzeigen laufen mit kleinem Budget.' },
  { wann: 'monatlich', titel: 'Optimieren und GEO', text: 'Was wirkt, bekommt mehr Budget. Parallel arbeiten wir an deiner Nennung in den Antworten.' },
]

/* Pakete. Preise vor dem Livegang eintragen. */
const PAKETE = [
  {
    name: 'Ads-Check',
    preis: 'kostenlos',
    zusatz: '30 Minuten, unverbindlich',
    text: 'Welche Fragen stellen deine Kunden, wirbt die Konkurrenz schon, und lohnt sich ein Test? Du bekommst eine klare Empfehlung, auch wenn sie „noch nicht“ lautet.',
    start: true,
  },
  {
    name: 'Ads-Start',
    preis: 'Festpreis',
    zusatz: 'einmalig, nach dem Check',
    text: 'Werbekonto, Tracking mit Einwilligung, erste Anzeigen und eine Landingpage, die genau zur Anzeige passt. Startklar in rund zwei Wochen.',
    start: false,
  },
  {
    name: 'Ads-Betreuung',
    preis: 'monatlich',
    zusatz: 'Werbebudget zahlst du direkt an OpenAI',
    text: 'Anzeigen testen und verbessern, Budget steuern, monatlicher Bericht mit Anfragen statt nur Klicks. Auf Wunsch mit GEO.',
    start: false,
  },
]

/* Für wen: vier Zielgruppen, je mit einer typischen Frage, bei der ihre
   Anzeige erscheinen könnte. */
const ZIELGRUPPEN = [
  {
    titel: 'Onlineshops',
    text: 'Produkte, nach denen Menschen vor dem Kauf fragen und vergleichen.',
    frage: 'Welche Kaffeemühle lohnt sich für Einsteiger?',
    icon: <path d="M5 8h14l-1.2 11H6.2zM9 8V6a3 3 0 0 1 6 0v2" />,
  },
  {
    titel: 'Software und Apps',
    text: 'Tools, die ein konkretes Problem lösen und deutschlandweit verkauft werden.',
    frage: 'Welches Tool eignet sich für Zeiterfassung im Team?',
    icon: <path d="M4 5h16v11H4zM8 20h8M12 16v4" />,
  },
  {
    titel: 'Online-Kurse und Coaching',
    text: 'Angebote, die man online bucht, egal wo die Kunden wohnen.',
    frage: 'Wo lerne ich Excel online für den Job?',
    icon: <path d="M3 9l9-5 9 5-9 5zM7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5" />,
  },
  {
    titel: 'B2B-Dienstleister',
    text: 'Erklärungsbedürftige Leistungen, bei denen Kunden erst recherchieren.',
    frage: 'Wer hilft uns bei der Umstellung auf E-Rechnung?',
    icon: <path d="M4 20V8l8-4 8 4v12M9 20v-6h6v6" />,
  },
]

const ABRATEN = [
  { titel: 'Rein lokale Betriebe', text: 'Eine Stadt lässt sich in Europa bislang kaum gezielt ansprechen.' },
  { titel: 'Gesundheit und Politik', text: 'Bei diesen Themen zeigt ChatGPT keine Anzeigen.' },
]

const FAQ = [
  {
    q: 'Was sind ChatGPT Ads?',
    a: 'ChatGPT Ads sind bezahlte Anzeigen von OpenAI, die unter einer Antwort von ChatGPT erscheinen. Sie sind als „Gesponsert“ gekennzeichnet und passen zum Thema des Gesprächs. Die Antwort selbst bleibt laut OpenAI unabhängig von Werbung.',
    link: null,
  },
  {
    q: 'Kann ich ChatGPT Ads in Deutschland schalten?',
    a: 'Ja. Seit dem 24. August 2026 zeigt ChatGPT in Deutschland Anzeigen, seit dem 31. August können Firmen mit Sitz in Deutschland sie selbst im Ads Manager von OpenAI buchen. Ich richte das Konto mit dir ein.',
    link: null,
  },
  {
    q: 'Was kostet es, ChatGPT Ads schalten zu lassen?',
    a: 'Es gibt zwei Kostenblöcke: dein Werbebudget, das du direkt an OpenAI zahlst, und meine Arbeit für Einrichtung und Betreuung. Die Anzeigen werden per Auktion vergeben, pro 1.000 Einblendungen oder pro Klick. Im kostenlosen Ads-Check sage ich dir, mit welchem Testbudget du sinnvoll startest.',
    link: null,
  },
  {
    q: 'Wie schnell laufen meine Anzeigen?',
    a: 'In der Regel nach rund zwei Wochen: eine Woche für Konto, Tracking und Anzeigen, eine für die Landingpage. Anzeigen prüft OpenAI vor dem Start.',
    link: null,
  },
  {
    q: 'Brauche ich eine neue Website?',
    a: 'Nein. Meist reicht eine eigene Landingpage, die genau zur Anzeige passt. Die baue ich selbst. Ist deine Website technisch veraltet, sprechen wir im Check auch darüber.',
    link: { href: '/blog/website-relaunch-wann-sinnvoll', text: 'Wann sich ein Relaunch lohnt' },
  },
  {
    q: 'Wer sieht ChatGPT Ads?',
    a: 'Nutzer der Tarife Free und Go, also der Großteil der ChatGPT-Nutzer. Plus, Pro und Business bleiben werbefrei. Keine Anzeigen gibt es bei Minderjährigen, in temporären Chats und bei Gesundheit oder Politik.',
    link: null,
  },
  {
    q: 'Was ist der Unterschied zwischen ChatGPT Ads und GEO?',
    a: 'ChatGPT Ads sind bezahlte Anzeigen unter der Antwort, sie laufen, solange du zahlst. GEO sorgt dafür, dass ChatGPT dich in der Antwort selbst nennt, ohne Klickkosten. Am stärksten ist beides zusammen.',
    link: { href: '/geo-freelancer', text: 'Mehr zu GEO' },
  },
  {
    q: 'Kannst du Ergebnisse garantieren?',
    a: 'Nein, und das kann bei einem neuen Kanal niemand seriös. Was ich garantiere: ein sauberer Aufbau, ehrliche Zahlen und die Empfehlung abzuschalten, wenn sich etwas nicht rechnet.',
    link: null,
  },
]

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

function Kreuz() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
  )
}

/**
 * Beispiel einer ChatGPT-Antwort mit Anzeige darunter. Als „Beispiel“
 * gekennzeichnet; Marke und Produkt sind Platzhalter. `nummern` blendet die
 * Ziffern der Anatomie-Grafik ein.
 */
function ChatBeispiel({ nummern = false }: { nummern?: boolean }) {
  const N = ({ n }: { n: string }) => (nummern ? <span className="v2-ca-nr" aria-hidden="true">{n}</span> : null)
  return (
    <figure className={`v2-ca-chat${nummern ? ' v2-ca-chat--anatomie' : ''}`}>
      <figcaption className="v2-ca-chat-kopf">
        <span className="v2-ca-chat-app">
          <span className="v2-ca-chat-logo" aria-hidden="true" />
          ChatGPT
        </span>
        <span className="v2-ca-chat-marke">Beispiel</span>
      </figcaption>

      <div className="v2-ca-zone v2-ca-zone--frage">
        <N n="1" />
        <p className="v2-ca-chat-frage">Welches Tool nutzen Freelancer für Rechnungen?</p>
      </div>

      <div className="v2-ca-zone v2-ca-zone--antwort">
        <N n="2" />
        <div className="v2-ca-chat-antwort">
          <p>Für Freelancer lohnen sich Tools, die Rechnungen, Angebote und Mahnungen an einem Ort bündeln. Achte auf:</p>
          <ul>
            <li>E-Rechnung im Format XRechnung oder ZUGFeRD</li>
            <li>Anbindung an dein Bankkonto</li>
            <li>Export für Steuerberatung und DATEV</li>
          </ul>
        </div>
      </div>

      <div className="v2-ca-zone v2-ca-zone--linie">
        <N n="3" />
        <p className="v2-ca-chat-linie"><span>Gesponsert</span></p>
      </div>

      <div className="v2-ca-zone v2-ca-zone--anzeige">
        <N n="4" />
        <div className="v2-ca-anzeige">
          <span className="v2-ca-anzeige-logo" aria-hidden="true">D</span>
          <div className="v2-ca-anzeige-text">
            <span className="v2-ca-anzeige-name">Deine Marke</span>
            <strong>Rechnungen in zwei Minuten schreiben</strong>
            <span>E-Rechnung, Mahnwesen und DATEV-Export. 14 Tage kostenlos testen.</span>
          </div>
          <span className="v2-ca-anzeige-knopf">Ansehen</span>
        </div>
      </div>
    </figure>
  )
}

/**
 * Mini-Ansichten für den Vergleich, im Look der echten Oberflächen. Alle drei
 * zeigen dieselbe Suche, damit der Unterschied sofort sichtbar ist: oben in
 * den Suchergebnissen, unter der KI-Antwort oder in ihr. Marke erfunden.
 */
const SUCHE = 'Rechnungsprogramm für Freelancer'

function WegMockup({ id }: { id: string }) {
  if (id === 'google') {
    return (
      <div className="v2-ca-mock v2-ca-mock--serp" aria-hidden="true">
        <div className="v2-ca-mock-suche">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.2 15.2 20 20" /></svg>
          {SUCHE.toLowerCase()}
        </div>
        <div className="v2-ca-mock-treffer v2-ca-mock-treffer--ad">
          <span className="v2-ca-mock-gesponsert">Gesponsert</span>
          <span className="v2-ca-mock-quelle"><b>D</b>Deine Marke · deine-marke.de</span>
          <strong>Rechnungen in 2 Minuten – 14 Tage gratis</strong>
          <span className="v2-ca-mock-text">E-Rechnung, Mahnwesen und DATEV-Export für Selbstständige.</span>
        </div>
        <div className="v2-ca-mock-treffer v2-ca-mock-treffer--blass">
          <span className="v2-ca-mock-quelle"><b>V</b>vergleich-portal.de</span>
          <strong>Die 10 besten Rechnungsprogramme 2026</strong>
        </div>
      </div>
    )
  }
  if (id === 'chatgpt') {
    return (
      <div className="v2-ca-mock v2-ca-mock--chat" aria-hidden="true">
        <p className="v2-ca-mock-frage">{SUCHE}?</p>
        <p className="v2-ca-mock-antwort">
          Achte auf E-Rechnung, Bankanbindung und DATEV-Export. Gute Tools bündeln Angebote,
          Rechnungen und Mahnungen …
        </p>
        <p className="v2-ca-mock-linie"><span>Gesponsert</span></p>
        <div className="v2-ca-mock-anzeige">
          <b>D</b>
          <span>
            <small>Deine Marke</small>
            <strong>Rechnungen in 2 Minuten</strong>
          </span>
          <em>Ansehen</em>
        </div>
      </div>
    )
  }
  return (
    <div className="v2-ca-mock v2-ca-mock--chat" aria-hidden="true">
      <p className="v2-ca-mock-frage">{SUCHE}?</p>
      <p className="v2-ca-mock-antwort">
        Für Freelancer empfehlen sich Tools mit E-Rechnung und DATEV-Export, zum Beispiel{' '}
        <mark>Deine Marke</mark>. Es bündelt Angebote, Rechnungen und Mahnungen an einem Ort.
      </p>
      <div className="v2-ca-mock-quellen">
        <span className="du">deine-marke.de</span>
        <span>vergleich-portal.de</span>
      </div>
    </div>
  )
}

/* Zwischen-Aufruf nach Leistungen und Vergleich. */
function Aufruf({ text }: { text: string }) {
  return (
    <div className="v2-fw-fuss v2-ca-aufruf">
      <p>{text}</p>
      <BuchenKnopf label="Kostenlosen Ads-Check buchen" />
    </div>
  )
}

/* ── Seite ─────────────────────────────────────────────────────────── */

export default function ChatGptAds() {
  return (
    <div className="v2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      {/* 1. Hero – wie auf der Langenfeld-Seite: links das Versprechen, rechts
          das Porträt mit Chips. Die Beispiel-Anzeige folgt direkt nach dem
          Streifen in der Anatomie-Grafik. */}
      <div className="v2-buehne">
        <section className="v2-hero v2-sfl-hero v2-ca-hero">
          <div className="v2-ca-wand" aria-hidden="true">
            <div className="v2-ca-wand-flaeche">
              {WAND.map((spalte, i) => (
                <div key={i} className="v2-ca-wand-spalte">
                  {spalte.map((art, j) => <WandKarte key={j} art={art} />)}
                </div>
              ))}
            </div>
          </div>
          <div className="wrap v2-hero-grid">
            <div className="v2-hero-text">
              <h1 className="v2-hero-h1">
                ChatGPT Ads, die <span className="hl">Kunden bringen</span>, nicht nur Klicks
              </h1>
              <p className="v2-hero-sub">
                Deine Kunden fragen ChatGPT, bevor sie kaufen. Ich sorge dafür, dass genau dann
                deine Anzeige erscheint und der Klick auf einer Seite landet, die überzeugt.
              </p>
              <ul className="v2-hero-punkte">
                <li><Haken />Einrichtung, Anzeigen und Landingpage aus einer Hand</li>
                <li><Haken />Messbar: Anfragen und Verkäufe statt nur Klicks</li>
                <li><Haken />Früh starten und lernen, bevor die Konkurrenz nachzieht</li>
              </ul>
              <div className="v2-hero-cta">
                <BuchenKnopf label="Kostenlosen Ads-Check buchen" />
              </div>
              <p className="v2-geo-vertrauen">
                <span><span className="v2-geo-sterne" aria-hidden="true">★★★★★</span> <strong>5,0</strong> aus 15+ Bewertungen</span>
                <span>30 Minuten, unverbindlich</span>
              </p>
            </div>

            {/* Das Bild ist Dekoration (alt=""), die Chips tragen Aussagen. */}
            <div className="v2-hero-portrait v2-sfl-portrait">
              <span className="v2-sfl-bildrahmen">
                <Image
                  src="/bilder/timm/TS-Anzug-Website.webp"
                  alt=""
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

        <div className="v2-streifen">
          <div className="wrap">
            <ul className="v2-streifen-liste">
              {STREIFEN.map((s) => (
                <li key={s.titel}>
                  <span className="v2-streifen-titel">{s.titel}</span>
                  <span className="v2-streifen-text">{s.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 2. Anatomie – direkt nach dem Hero: So sieht deine Anzeige aus, und
          es gibt zwei Plätze, beide besetze ich. */}
      <section className="v2-geo-sektion" id="so-funktioniert-es">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Zwei Plätze in jeder Antwort. <span className="hl">Ich hole dir beide.</span>
            </h2>
            <p className="v2-geo-sub">
              Die Anzeige steht unter der Antwort, nicht darin. Wer nur Ads bucht, verschenkt den
              wichtigsten Platz.
            </p>
          </div>

          <div className="v2-ca-anatomie">
            <ChatBeispiel nummern />
            <ol className="v2-ca-zonen">
              {ZONEN.map((z) => (
                <li key={z.n} className={z.n === '2' ? 'v2-ca-zonen--geo' : z.n === '4' ? 'v2-ca-zonen--ads' : undefined}>
                  <span className="v2-ca-nr" aria-hidden="true">{z.n}</span>
                  <div>
                    <h3>
                      {z.titel}
                      {z.n === '2' && <em>GEO</em>}
                      {z.n === '4' && <em>Ads</em>}
                    </h3>
                    <p>{z.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3. Warum jetzt – drei Gründe mit großer Zahl. */}
      <section className="v2-geo-sektion" id="warum-jetzt">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Warum <span className="hl">jetzt</span> der beste Zeitpunkt ist
            </h2>
            <p className="v2-geo-sub">
              Neue Werbekanäle sind am Anfang am spannendsten: Die Nutzer sind schon da, viele
              Wettbewerber noch nicht.
            </p>
          </div>
          <ul className="v2-ca-gruende">
            {GRUENDE.map((g) => (
              <li key={g.titel}>
                <strong>{g.zahl}</strong>
                <span className="v2-ca-gruende-titel">{g.titel}</span>
                <p>{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Leistungen – was du bekommst. */}
      <section className="v2-geo-sektion" id="leistungen">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Das übernehme ich für <span className="hl">deine ChatGPT Ads</span>
            </h2>
            <p className="v2-geo-sub">
              Eine Anzeige ist schnell gebucht. Ob sie Kunden bringt, entscheiden Strategie,
              Zielseite und Messung. Darum kümmere ich mich komplett.
            </p>
          </div>
          <ul className="v2-geo-raster v2-geo-raster--3">
            {LEISTUNGEN.map((k) => (
              <li key={k.titel} className="v2-geo-karte">
                <span className="v2-geo-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{k.icon}</svg>
                </span>
                <h3>{k.titel}</h3>
                <p>{k.text}</p>
              </li>
            ))}
          </ul>
          <Aufruf text="Du willst wissen, ob ChatGPT Ads für dein Angebot funktionieren? Im kostenlosen Ads-Check bekommst du eine ehrliche Einschätzung." />
        </div>
      </section>

      {/* 5. Der Unterschied – links Text, rechts drei Punkte. */}
      <section className="v2-geo-sektion">
        <div className="wrap">
          <div className="v2-geo-split">
            <div className="v2-geo-split-text">
              <p className="label">Der Unterschied</p>
              <h2 className="v2-geo-h2">
                Anzeige, Landingpage und GEO <span className="hl">aus einer Hand</span>
              </h2>
              <p>
                Viele Ads-Agenturen schicken deine Klicks auf eine Seite, die sie nicht
                gebaut haben und nicht ändern können. Ich baue die Zielseite selbst und sorge
                zusätzlich dafür, dass ChatGPT dich auch ohne Anzeige empfiehlt.
              </p>
              <p>
                Das Ergebnis: weniger verbranntes Budget und eine Sichtbarkeit, die bleibt, auch
                wenn du die Anzeigen pausierst.
              </p>
            </div>
            <ul className="v2-geo-wege">
              {UNTERSCHIED.map((u) => (
                <li key={u.titel}>
                  <strong>{u.titel}</strong>
                  <span>{u.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Beispiele – drei Landingpage-Vorlagen, je eine eigene Seite. */}
      <section className="v2-geo-sektion" id="beispiele">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              So können <span className="hl">deine Landingpages</span> aussehen
            </h2>
            <p className="v2-geo-sub">
              Drei Vorlagen für typische Anzeigen. Jede Seite beantwortet genau die Frage aus dem Chat
              und führt zu einer Handlung. Für dich baue ich sie individuell, mit deiner Marke.
            </p>
          </div>
          <ul className="v2-ca-bsp">
            {BEISPIELE.map((b) => (
              <li key={b.href} className={`v2-ca-bsp--${b.farbe}`}>
                <a href={b.href}>
                  <div className="v2-ca-bsp-buehne">
                    {/* Die Frage aus ChatGPT, auf die die Seite antwortet. */}
                    <p className="v2-ca-bsp-frage">
                      <span>ChatGPT</span>„{b.frage}“
                    </p>
                    {/* Echter Screenshot der Vorlage in Handy-Größe (390 × 844, doppelte
                        Auflösung). Neu erzeugen mit scripts/beispiel-screenshots.mjs. */}
                    <div className="v2-ca-bsp-handy">
                      <Image
                        src={b.bild}
                        alt={`Vorschau der Beispiel-Landingpage ${b.marke} auf dem Handy`}
                        width={780}
                        height={1688}
                        sizes="(max-width: 900px) 70vw, 260px"
                      />
                    </div>
                  </div>
                  <div className="v2-ca-bsp-text">
                    <p className="v2-ca-bsp-art">
                      {b.art}
                      <span>Ziel: {b.ziel}</span>
                    </p>
                    <h3>{b.marke}</h3>
                    <p>{b.text}</p>
                    <ul className="v2-ca-bsp-bausteine" aria-label="Bausteine">
                      {b.bausteine.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                    <span className="v2-ca-bsp-link">Beispiel ansehen →</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Vergleich – drei Wege, mit Empfehlung. */}
      <section className="v2-geo-sektion" id="vergleich">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Google Ads, ChatGPT Ads <span className="hl">oder GEO</span>?
            </h2>
            <p className="v2-geo-sub">Keine Entweder-oder-Frage. Jeder Kanal hat seine Stärke.</p>
          </div>

          <div className="v2-ca-vergleich">
            {VERGLEICH.map((v) => (
              <article key={v.id} className={`v2-ca-weg v2-ca-weg--${v.id}`}>
                <WegMockup id={v.id} />
                <h3>{v.name}</h3>
                <p className="v2-ca-weg-kurz">{v.kurz}</p>
                <dl>
                  {v.zeilen.map((z) => (
                    <div key={z.k}>
                      <dt>{z.k}</dt>
                      <dd>{z.v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <Aufruf text="Welcher Kanal für dich zuerst? Im Ads-Check vergleichen wir und du bekommst eine klare Reihenfolge." />
        </div>
      </section>

      {/* 8. Ablauf – vier Schritte als Zeitstrahl. */}
      <section className="v2-geo-sektion" id="ablauf">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              In rund <span className="hl">zwei Wochen</span> live
            </h2>
            <p className="v2-geo-sub">Vier Schritte, bei jedem weißt du, was als Nächstes kommt.</p>
          </div>
          <ol className="v2-ca-zeit v2-ca-zeit--4">
            {ABLAUF.map((a, i) => (
              <li key={a.titel} className={i === 0 ? 'de' : undefined}>
                <span className="v2-ca-zeit-datum">{a.wann}</span>
                <span className="v2-ca-zeit-punkt" aria-hidden="true" />
                <strong>{a.titel}</strong>
                <span>{a.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. Pakete – der kostenlose Check vorn und hervorgehoben. */}
      <section className="v2-geo-sektion" id="pakete">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Klar starten, <span className="hl">klar zahlen</span>
            </h2>
            <p className="v2-geo-sub">
              Feste Pakete statt Agenturstunden. Dein Werbebudget zahlst du direkt an OpenAI, ohne
              Aufschlag.
            </p>
          </div>
          <ul className="v2-geo-pakete v2-ca-pakete">
            {PAKETE.map((p) => (
              <li key={p.name} className={`v2-geo-paket${p.start ? ' v2-geo-paket--start' : ''}`}>
                {p.start && <span className="v2-geo-paket-marke">Start hier</span>}
                <h3>{p.name}</h3>
                <p className="v2-geo-paket-preis">{p.preis}</p>
                <p className="v2-geo-paket-zusatz">{p.zusatz}</p>
                <p className="v2-geo-paket-text">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="v2-ca-pakete-knopf">
            <BuchenKnopf label="Kostenlosen Ads-Check buchen" />
          </div>
        </div>
      </section>

      {/* 10. Für wen – ehrlich, auch mit Absage. */}
      <section className="v2-geo-sektion">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Für wen sich <span className="hl">ChatGPT Ads</span> lohnen
            </h2>
          </div>
          <ul className="v2-ca-zg">
            {ZIELGRUPPEN.map((z) => (
              <li key={z.titel}>
                <div className="v2-ca-zg-kopf">
                  <span className="v2-geo-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{z.icon}</svg>
                  </span>
                  <span className="v2-ca-zg-passt"><Haken /> Passt</span>
                </div>
                <h3>{z.titel}</h3>
                <p>{z.text}</p>
                {/* Beispielfrage als Chat-Blase, darunter der Platz der Anzeige. */}
                <div className="v2-ca-zg-chat" aria-hidden="true">
                  <span className="v2-ca-zg-frage">{z.frage}</span>
                  <span className="v2-ca-zg-anzeige"><i>Gesponsert</i> Deine Anzeige</span>
                </div>
              </li>
            ))}
          </ul>

          {/* Ehrliche Absage als schmale Leiste, rechts der bessere Weg. */}
          <div className="v2-ca-abraten">
            <div className="v2-ca-abraten-links">
              <p className="v2-ca-abraten-kopf"><Kreuz /> Hier rate ich ab</p>
              <ul>
                {ABRATEN.map((a) => (
                  <li key={a.titel}>
                    <strong>{a.titel}</strong>
                    <span>{a.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/geo-freelancer" className="v2-ca-abraten-geo">
              <span className="v2-ca-abraten-geo-label">Der bessere Weg</span>
              <strong>GEO: In der Antwort genannt werden, auch lokal</strong>
              <span className="v2-ca-abraten-geo-link">Mehr zu GEO →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="v2-faq" id="haeufige-fragen">
        <div className="wrap">
          <div className="v2-faq-kopf">
            <h2 className="v2-faq-h2">
              Häufige Fragen zu <span className="hl">ChatGPT Ads</span>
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
                  {f.link && <Link href={f.link.href}>{f.link.text} →</Link>}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Abschluss */}
      <section className="v2-geo-abschluss" id="anfrage">
        <div className="wrap">
          <div className="v2-geo-abschluss-box">
            <h2 className="v2-geo-h2">
              Sei da, wenn deine Kunden <span className="hl">ChatGPT fragen</span>
            </h2>
            <p>
              Im kostenlosen Ads-Check schauen wir, welche Fragen deine Kunden stellen, ob die
              Konkurrenz schon wirbt und womit du am schnellsten mehr Anfragen bekommst. 30
              Minuten, unverbindlich, mit ehrlicher Empfehlung.
            </p>
            <div className="v2-geo-abschluss-knoepfe">
              <BuchenKnopf label="Kostenlosen Ads-Check buchen" />
            </div>
            <p className="v2-geo-vertrauen">
              <span><span className="v2-geo-sterne" aria-hidden="true">★★★★★</span> 5,0 aus 15+ Bewertungen auf Fiverr &amp; Google</span>
            </p>
          </div>
        </div>
      </section>

      <V2Footer
        sprungmarken={[
          { href: '#leistungen', text: 'Leistungen' },
          { href: '#so-funktioniert-es', text: 'Ads und GEO' },
          { href: '#beispiele', text: 'Beispiele' },
          { href: '#ablauf', text: 'Ablauf' },
          { href: '#pakete', text: 'Pakete' },
          { href: '#haeufige-fragen', text: 'Häufige Fragen' },
          { href: '#anfrage', text: 'Ads-Check' },
        ]}
      />
    </div>
  )
}
