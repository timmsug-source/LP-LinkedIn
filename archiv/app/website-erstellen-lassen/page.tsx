import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BASE_URL, breadcrumbSchema } from '@/lib/jsonld'
import AblaufStapel from '@/components/AblaufStapel'
import BuchenKnopf from '@/components/BuchenKnopf'
import Kundenwebsites from '@/components/Kundenwebsites'
import V2Footer from '@/components/V2Footer'

/**
 * Leistungsseite: Website erstellen lassen, für Selbstständige und Coaches.
 *
 * Hauptkeyword „Website erstellen lassen“, Nebenkeywords „website erstellen
 * lassen“ und „professionelle website erstellen“. Die meisten Treffer sind
 * Preis-Ratgeber oder Baukästen; diese Seite verkauft stattdessen das
 * Ergebnis: eine Website, über die Selbstständige gebucht werden.
 *
 * Grafiken sind HTML/CSS (Stile `.v2-we-…` am Ende von globals.css). Streifen,
 * Kopfzeilen, Karten, FAQ, Über mich und Redesign-Vergleich nutzen die Klassen
 * der übrigen Leistungsseiten, der Hero den Aufbau der Langenfeld-Seite.
 *
 * ⚠️ Die Pakete haben noch keine Preise: Die Website hat bisher keinen festen
 * Einstiegspreis. Die Spanne in der FAQ ist der Marktwert, nicht dein Preis.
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

const STREIFEN = [
  { titel: 'Gebaut, um gebucht zu werden', text: 'Jede Seite führt zu einem klaren nächsten Schritt.' },
  { titel: 'Festpreis', text: 'Du weißt vor dem Start, was deine Website kostet.' },
  { titel: 'SEO von Anfang an', text: 'Bei Google gefunden, ohne teures Nachbessern.' },
  { titel: 'Direkter Draht', text: 'Du sprichst mit dem, der deine Website baut.' },
]

/* Was eine professionelle Website ausmacht, nummeriert wie in der Grafik. */
const ZONEN = [
  { n: '1', titel: 'Klare Überschrift', text: 'In drei Sekunden ist klar, was du anbietest, für wen und was es bringt.' },
  { n: '2', titel: 'Ein klarer nächster Schritt', text: 'Ein Knopf, der direkt in deinen Kalender führt. Kein Kontaktformular mit zehn Feldern.' },
  { n: '3', titel: 'Vertrauen auf den ersten Blick', text: 'Dein echtes Foto und echte Stimmen zählen mehr als jedes Stockbild.' },
  { n: '4', titel: 'Angebote, die man versteht', text: 'Klare Pakete nehmen die Unsicherheit. Interessenten sehen sofort, was zu ihnen passt.' },
]

type Karte = { titel: string; text: ReactNode; icon: ReactNode }
const LEISTUNGEN: Karte[] = [
  {
    titel: 'Positionierung und Texte',
    text: 'Wir schärfen, wofür du stehst und für wen. Daraus entstehen Texte, die wie du klingen und überzeugen.',
    icon: <path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4" />,
  },
  {
    titel: 'Design, das zu dir passt',
    text: 'Kein Template von der Stange. Deine Website sieht nach dir aus und hebt sich von anderen ab.',
    icon: <path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4-4-7-9-7z" />,
  },
  {
    titel: 'Online-Terminbuchung',
    text: 'Interessenten buchen direkt ihr Erstgespräch. Du sparst dir das Hin und Her per E-Mail.',
    icon: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4" />,
  },
  {
    titel: 'SEO von der ersten Zeile an',
    text: 'Struktur, Texte und Technik sind so angelegt, dass Google und KI-Suchen dich finden und verstehen.',
    icon: <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.2 15.2 21 21" />,
  },
  {
    titel: 'Schnell und fürs Handy gebaut',
    text: 'Viele deiner Besucher kommen vom Smartphone. Deine Website lädt schnell und funktioniert dort genauso gut.',
    icon: <path d="M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2" />,
  },
  {
    titel: 'Betreuung nach dem Start',
    text: 'Auf Wunsch kümmere ich mich auch danach um Technik, Updates und Sichtbarkeit. Du bleibst bei deinen Kunden.',
    icon: <path d="M12 21s7-3.5 7-10V5l-7-2-7 2v6c0 6.5 7 10 7 10zM9 12l2 2 4-4" />,
  },
]

/* Vergleich: Wer sitzt zwischen dir und deiner Website? */
const WEGE = [
  {
    id: 'baukasten',
    name: 'Selbst mit Baukasten',
    kurz: 'Günstig, aber deine Zeit',
    kette: ['Du', 'Support-Chat'],
    zeilen: [
      { k: 'Aufwand für dich', v: 'hoch: Texte, Design und Technik selbst' },
      { k: 'Ergebnis', v: 'sieht schnell nach Vorlage aus' },
      { k: 'Bei Google', v: 'liegt ganz bei dir' },
    ],
  },
  {
    id: 'ich',
    name: 'Mit mir',
    kurz: 'Alles aus einer Hand',
    kette: ['Du', 'Timm'],
    zeilen: [
      { k: 'Aufwand für dich', v: 'gering: Gespräch, Feedback, Freigabe' },
      { k: 'Ergebnis', v: 'individuell und auf Anfragen ausgelegt' },
      { k: 'Bei Google', v: 'von der ersten Zeile an mitgedacht' },
    ],
  },
  {
    id: 'agentur',
    name: 'Agentur',
    kurz: 'Stark, aber aufwendig',
    kette: ['Du', 'Projektleitung', 'Design', 'Entwicklung'],
    zeilen: [
      { k: 'Aufwand für dich', v: 'mittel: viele Abstimmungsrunden' },
      { k: 'Ergebnis', v: 'hochwertig, oft für größere Firmen gedacht' },
      { k: 'Bei Google', v: 'meist ein Zusatzauftrag' },
    ],
  },
]

/* Pakete. Preise vor dem Livegang eintragen. */
const PAKETE = [
  {
    name: 'One-Pager',
    preis: 'Festpreis',
    zusatz: 'für den schnellen Start',
    text: 'Eine starke Seite mit allem, was zählt: Angebot, Über mich, Stimmen und Terminbuchung.',
    start: false,
  },
  {
    name: 'Website',
    preis: 'Festpreis',
    zusatz: 'für die meisten Selbstständigen',
    text: 'Mehrere Seiten für deine Angebote, mit Texten, individuellem Design, Terminbuchung und SEO-Grundlagen.',
    start: true,
  },
  {
    name: 'Website + Sichtbarkeit',
    preis: 'Festpreis',
    zusatz: 'plus Betreuung auf Wunsch',
    text: 'Alles aus „Website“, dazu laufendes SEO, Blog und Sichtbarkeit in ChatGPT und anderen KI-Suchen.',
    start: false,
  },
]

const FAQ = [
  {
    q: 'Was kostet es, eine Website erstellen zu lassen?',
    a: 'Für eine Website mit fünf bis zehn Seiten liegen Freelancer am Markt meist bei 1.500 bis 5.000 €, Agenturen oft deutlich darüber. Der genaue Preis hängt von Umfang, Texten und Funktionen ab. Bei mir bekommst du nach dem kostenlosen Erstgespräch einen Festpreis, ohne Stundenzettel.',
    link: null,
  },
  {
    q: 'Wie lange dauert es, bis meine Website online ist?',
    a: 'Das hängt vor allem vom Umfang ab und davon, wie schnell Inhalte und Feedback vorliegen. Den genauen Zeitplan bekommst du zusammen mit dem Konzept, bevor wir starten.',
    link: null,
  },
  {
    q: 'Brauche ich fertige Texte und Fotos?',
    a: 'Nein. Die Texte entwickeln wir gemeinsam aus unserem Gespräch. Echte Fotos von dir wirken am besten. Wenn du noch keine hast, sagen wir dir, welche du brauchst.',
    link: null,
  },
  {
    q: 'Kann ich meine Website danach selbst ändern?',
    a: 'Ja, wenn du das möchtest. Dann baue ich die Seite so, dass du Texte und Bilder selbst pflegen kannst, zum Beispiel mit Webflow. Oder ich übernehme das für dich.',
    link: null,
  },
  {
    q: 'Wird meine Website bei Google gefunden?',
    a: 'Struktur, Texte und Technik lege ich von Anfang an auf Sichtbarkeit aus. Eine Garantie für Platz 1 kann niemand seriös geben. Wie schnell es geht, hängt von deinem Thema und deinem Wettbewerb ab.',
    link: { href: '/seo-freelancer-langenfeld', text: 'Mehr zu SEO' },
  },
  {
    q: 'Ich habe schon eine Website. Lohnt sich ein Neubau?',
    a: 'Nicht immer. Manchmal reichen klarere Texte und eine bessere Struktur. Ist die Technik veraltet oder die Seite kaum zu pflegen, ist ein Relaunch meist der schnellere Weg. Das sage ich dir im Erstgespräch ehrlich.',
    link: { href: '/blog/website-relaunch-wann-sinnvoll', text: 'Wann sich ein Relaunch lohnt' },
  },
  {
    q: 'Was macht eine professionelle Website aus?',
    a: 'Besucher verstehen in wenigen Sekunden, was du anbietest, vertrauen dir und wissen, was sie als Nächstes tun sollen. Dazu kommen schnelle Ladezeiten, eine gute Darstellung auf dem Handy und eine saubere Technik.',
    link: { href: '/blog/aufbau-unternehmenswebsite', text: 'So ist eine gute Website aufgebaut' },
  },
  {
    q: 'Arbeitest du nur im Rheinland?',
    a: 'Nein. Ich sitze in Langenfeld zwischen Düsseldorf und Köln und arbeite remote mit Selbstständigen in ganz Deutschland.',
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

function Browser({ adresse, children, klasse = '' }: { adresse: string; children: ReactNode; klasse?: string }) {
  return (
    <div className={`v2-we-browser ${klasse}`.trim()}>
      <div className="v2-we-browser-leiste" aria-hidden="true">
        <i /><i /><i />
        <span>{adresse}</span>
      </div>
      {children}
    </div>
  )
}

/* Probleme als Bento-Grid: jede Kachel mit einer Mini-Ansicht im echten Look. */
function ProblemGoogle() {
  return (
    <div className="v2-we-serp" aria-hidden="true">
      <p className="v2-we-serp-suche">Coach Düsseldorf</p>
      <p className="v2-we-serp-treffer"><strong>Wettbewerber A</strong><span>Platz 1</span></p>
      <p className="v2-we-serp-treffer"><strong>Wettbewerber B</strong><span>Platz 2</span></p>
      <p className="v2-we-serp-treffer"><strong>Wettbewerber C</strong><span>Platz 3</span></p>
      <p className="v2-we-serp-du"><strong>Deine Website</strong><span>Seite 4</span></p>
    </div>
  )
}

function ProblemText() {
  return (
    <Browser adresse="deine-website.de">
      <div className="v2-we-alt" aria-hidden="true">
        <strong>Herzlich willkommen auf meiner Website!</strong>
        <p>Schön, dass du da bist. Ich begleite Menschen auf ihrem Weg …</p>
        <span>Mehr lesen</span>
      </div>
    </Browser>
  )
}

function ProblemKontakt() {
  return (
    <div className="v2-we-form" aria-hidden="true">
      <strong>Kontaktformular</strong>
      {['Vorname *', 'Nachname *', 'Firma *', 'Telefon *'].map((f) => <i key={f}>{f}</i>)}
      <span>Absenden</span>
    </div>
  )
}

function ProblemHandy() {
  return (
    <div className="v2-we-handy" aria-hidden="true">
      <div className="v2-we-handy-rahmen">
        <b>Willkommen bei meiner Web</b>
        <i /><i /><i className="kurz" />
        <span>Kontakt</span>
      </div>
    </div>
  )
}

function ProblemBaukasten() {
  return (
    <div className="v2-we-vorlagen" aria-hidden="true">
      {['Coach A', 'Coach B', 'Du'].map((n) => (
        <div key={n} className={n === 'Du' ? 'du' : undefined}>
          <b />
          <i /><i className="kurz" />
          <span>{n}</span>
        </div>
      ))}
    </div>
  )
}

function ProblemLadezeit() {
  return (
    <div className="v2-we-laden" aria-hidden="true">
      <p><span>Ladezeit am Handy</span><strong>8,4 s</strong></p>
      <div className="v2-we-laden-balken"><i /></div>
      <p className="v2-we-laden-text">Besucher warten nicht. Sie gehen zurück zu Google.</p>
    </div>
  )
}

function ProblemKi() {
  return (
    <div className="v2-we-ki" aria-hidden="true">
      <p className="v2-we-ki-frage">Welchen Coach für Führungskräfte empfiehlst du in Düsseldorf?</p>
      <p className="v2-we-ki-antwort">Gute Anlaufstellen sind <b>Wettbewerber A</b> und <b>Wettbewerber B</b>. Beide arbeiten mit Führungskräften …</p>
      <p className="v2-we-ki-fehlt"><span>✕</span>Deine Website wird nicht genannt</p>
    </div>
  )
}

function ProblemEmpfehlung() {
  const monate = [
    { m: 'Jan', h: 78 }, { m: 'Feb', h: 18 }, { m: 'Mär', h: 12 }, { m: 'Apr', h: 92 },
    { m: 'Mai', h: 22 }, { m: 'Jun', h: 8 }, { m: 'Jul', h: 60 }, { m: 'Aug', h: 14 },
  ]
  return (
    <div className="v2-we-anfragen" aria-hidden="true">
      <p>Anfragen pro Monat</p>
      <div className="v2-we-anfragen-balken">
        {monate.map((x) => (
          <div key={x.m}>
            <i style={{ height: `${x.h}%` }} />
            <span>{x.m}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const PROBLEME = [
  {
    titel: 'Neue Kunden finden dich nicht',
    text: 'Wer dich noch nicht kennt, sucht bei Google und landet bei anderen.',
    loesung: 'SEO von der ersten Zeile an',
    grafik: <ProblemGoogle />,
    groesse: 'gross',
  },
  {
    titel: 'Keiner versteht, was du anbietest',
    text: 'Ein Willkommenstext sagt niemandem, warum er bleiben soll.',
    loesung: 'Klare Botschaft in drei Sekunden',
    grafik: <ProblemText />,
    groesse: 'mittel',
  },
  {
    titel: 'Der Weg zur Anfrage ist zu lang',
    text: 'Lange Formulare kosten dich Menschen, die schon interessiert waren.',
    loesung: 'Direkt online buchbar',
    grafik: <ProblemKontakt />,
    groesse: 'klein',
  },
  {
    titel: 'Am Handy fällt alles auseinander',
    text: 'Abgeschnittene Texte und winzige Knöpfe wirken unprofessionell.',
    loesung: 'Zuerst fürs Handy gebaut',
    grafik: <ProblemHandy />,
    groesse: 'klein',
  },
  {
    titel: 'Du siehst aus wie alle anderen',
    text: 'Mit einer Vorlage gehst du neben deiner Konkurrenz unter.',
    loesung: 'Design, das zu dir passt',
    grafik: <ProblemBaukasten />,
    groesse: 'klein',
  },
  {
    titel: 'Deine Seite lädt zu langsam',
    text: 'Jede Sekunde Wartezeit kostet Besucher und Vertrauen.',
    loesung: 'Schnelle, saubere Technik',
    grafik: <ProblemLadezeit />,
    groesse: 'mittel',
  },
  {
    titel: 'ChatGPT empfiehlt deine Konkurrenz',
    text: 'Immer mehr Menschen fragen zuerst die KI. Wer dort fehlt, wird nicht gebucht.',
    loesung: 'Sichtbar in KI-Antworten',
    grafik: <ProblemKi />,
    groesse: 'gross',
  },
  {
    titel: 'Deine Anfragen hängen an Empfehlungen',
    text: 'Mal zu viel, mal gar nichts. So lässt sich kein Geschäft planen.',
    loesung: 'Planbare Anfragen über deine Website',
    grafik: <ProblemEmpfehlung />,
    groesse: 'breit',
  },
]

/* Beispiel-Startseite eines Coachings mit nummerierten Zonen. */
function AnatomieGrafik() {
  const N = ({ n }: { n: string }) => <span className="v2-we-nr" aria-hidden="true">{n}</span>
  return (
    <figure className="v2-we-anatomie-bild">
      <figcaption className="v2-we-marke">Beispiel</figcaption>
      <Browser adresse="dein-coaching.de">
        <div className="v2-we-seite" aria-hidden="true">
          <div className="v2-we-seite-nav">
            <strong>Dein Name</strong>
            <span>Angebote</span><span>Über mich</span>
            <em>Termin buchen</em>
          </div>
          <div className="v2-we-seite-hero">
            <div>
              <div className="v2-we-zone">
                <N n="1" />
                <h3>Mehr Klarheit im Job. In 8 Wochen.</h3>
                <p>Coaching für Führungskräfte, die wieder Luft haben wollen.</p>
              </div>
              <div className="v2-we-zone">
                <N n="2" />
                <span className="v2-we-seite-knopf">Kennenlernen buchen →</span>
              </div>
            </div>
            <div className="v2-we-zone v2-we-seite-foto">
              <N n="3" />
              <span className="v2-we-avatar">DN</span>
              <small><b>★★★★★</b> Echte Stimmen</small>
            </div>
          </div>
          <div className="v2-we-zone v2-we-seite-pakete">
            <N n="4" />
            <span><b>Klarheits-Gespräch</b>1 Termin</span>
            <span><b>8-Wochen-Coaching</b>Dein Programm</span>
            <span><b>Team-Workshop</b>1 Tag</span>
          </div>
        </div>
      </Browser>
    </figure>
  )
}

function Pfeil() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
  )
}

function ZgKopf({ n, icon }: { n: string; icon: ReactNode }) {
  return (
    <div className="v2-zg-kopf">
      <span className="v2-zg-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
      </span>
      <span className="v2-zg-n" aria-hidden="true">{n}</span>
    </div>
  )
}

/* Zielgruppen im selben Bento wie auf der GEO-Seite (Klassen `.v2-zg…`). */
function Zielgruppen() {
  return (
    <ul className="v2-zg">
      <li className="v2-zg-karte v2-zg-karte--breit">
        <div className="v2-zg-inhalt">
          <ZgKopf n="01" icon={<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0" />} />
          <h3>Coaches</h3>
          <p>Deine Kunden kaufen dich als Person. Deine Website zeigt, wer du bist und wem du hilfst, schon bevor ihr das erste Mal sprecht.</p>
          <ul className="v2-zg-chips" aria-label="Schwerpunkte">
            <li>Deine Geschichte</li><li>Kundenstimmen</li><li>Kennenlern-Termin</li>
          </ul>
        </div>
        <div className="v2-zg-panel" aria-hidden="true">
          <p className="v2-zg-panel-label">Das fragt sich dein Besucher</p>
          <p className="v2-zg-frage">„Passt dieser Coach zu mir und meinem Thema?“</p>
          <p className="v2-zg-antwort">Deine Website antwortet: <strong>[Dein Name]</strong> hilft neuen Führungskräften, souverän aufzutreten. Kennenlernen in 20 Minuten.</p>
        </div>
      </li>

      <li className="v2-zg-karte">
        <div className="v2-zg-inhalt">
          <ZgKopf n="02" icon={<path d="M4 7h16v13H4zM9 7V4h6v3M4 13h16" />} />
          <h3>Berater und Trainer</h3>
          <p>Komplexe Leistung, einfach erklärt. Klare Angebote sorgen dafür, dass die richtigen Kunden auf dich zukommen.</p>
          <div className="v2-zg-botschaft" aria-hidden="true">
            <span>Dein Wissen</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            <span>Dein Angebot</span>
            <strong>klar erklärt</strong>
          </div>
          <ul className="v2-zg-chips" aria-label="Schwerpunkte">
            <li>Klare Pakete</li><li>Referenzen</li><li>Fachartikel</li>
          </ul>
        </div>
      </li>

      <li className="v2-zg-karte">
        <div className="v2-zg-inhalt">
          <ZgKopf n="03" icon={<path d="M12 21s-7.5-4.6-9.2-9.2C1.6 8.4 3.7 5 7 5c2 0 3.7 1 5 3 1.3-2 3-3 5-3 3.3 0 5.4 3.4 4.2 6.8C19.5 16.4 12 21 12 21z" />} />
          <h3>Therapeuten und Praxen</h3>
          <p>Menschen, die Hilfe suchen, wollen schnell wissen, ob sie bei dir richtig sind. Ruhig, klar und vertrauensvoll.</p>
          <p className="v2-zg-frage v2-zg-frage--zeile" aria-hidden="true">„Bin ich hier richtig, und wie bekomme ich einen Termin?“</p>
          <a href="#beispiel" className="v2-zg-link">Beispiel: Resilient durchs Leben <Pfeil /></a>
        </div>
      </li>

      <li className="v2-zg-karte v2-zg-karte--breit">
        <div className="v2-zg-inhalt">
          <ZgKopf n="04" icon={<path d="M3 21h18M5 21V8l7-5 7 5v13M10 21v-6h4v6" />} />
          <h3>Selbstständige Dienstleister</h3>
          <p>Raus aus der Abhängigkeit von Empfehlungen. Deine Website erklärt, überzeugt und nimmt Termine an, auch wenn du gerade bei Kunden bist.</p>
          <Link href="/blog/aufbau-unternehmenswebsite" className="v2-zg-link">So ist eine gute Website aufgebaut <Pfeil /></Link>
        </div>
        <div className="v2-zg-panel" aria-hidden="true">
          <p className="v2-zg-panel-label">Was deine Website dir abnimmt</p>
          <dl className="v2-zg-daten">
            <div><dt>Angebot erklären</dt><dd>jederzeit</dd></div>
            <div><dt>Vertrauen aufbauen</dt><dd>schon vorab</dd></div>
            <div><dt>Termine buchen</dt><dd>online</dd></div>
            <div className="v2-zg-daten-ergebnis"><dt>Ergebnis</dt><dd>mehr Zeit</dd></div>
          </dl>
        </div>
      </li>
    </ul>
  )
}

/* ── Seite ─────────────────────────────────────────────────────────── */

export default function WebsiteErstellenLassen() {
  return (
    <div className="v2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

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

      {/* 2. Belege zuerst: die drei Kundenwebsites und ein Aufruf. */}
      <section className="v2-ergebnisse" aria-label="Kundenwebsites">
        <div className="wrap">
          <div className="v2-geo-kopf v2-we-kopf-eng">
            <h2 className="v2-geo-h2">
              Websites, die ich für <span className="hl">Selbstständige</span> gebaut habe
            </h2>
          </div>
        </div>
        <Kundenwebsites />
      </section>

      {/* 3. Problem als Bento-Grid: acht Probleme, jedes mit grüner Lösungszeile. */}
      <section className="v2-geo-sektion" id="probleme">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Eine Website allein <span className="hl">bringt noch keine Kunden</span>
            </h2>
            <p className="v2-geo-sub">
              Viele Selbstständige sind richtig gut in dem, was sie tun. Ihre Website zeigt das nur
              nicht. Erkennst du dich wieder? Für jedes dieser Probleme gibt es eine Lösung.
            </p>
          </div>
          <ul className="v2-we-bento">
            {PROBLEME.map((p) => (
              <li key={p.titel} className={`v2-we-kachel v2-we-kachel--${p.groesse}`}>
                <div className="v2-we-kachel-text">
                  <h3>{p.titel}</h3>
                  <p>{p.text}</p>
                  <p className="v2-we-loesung"><Haken />{p.loesung}</p>
                </div>
                <div className="v2-we-kachel-bild">{p.grafik}</div>
              </li>
            ))}

            {/* Abschluss der Sektion: die Kachel in der vollen Akzentfarbe. */}
            <li className="v2-we-kachel v2-we-kachel--akzent">
              <div>
                <h3>Du schickst den Link zu deiner Website lieber nicht raus?</h3>
                <p>Dann wird es Zeit für eine Seite, auf die du stolz bist.</p>
              </div>
              <BuchenKnopf label="Erstgespräch buchen" className="v2-we-knopf-dunkel" />
            </li>
          </ul>
        </div>
      </section>

      {/* 4. Was eine professionelle Website ausmacht: Grafik mit Zonen. */}
      <section className="v2-geo-sektion" id="professionelle-website">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Was eine <span className="hl">professionelle Website</span> ausmacht
            </h2>
            <p className="v2-geo-sub">
              Schönes Design ist die Pflicht. Entscheidend ist, dass aus Besuchern Anfragen werden.
            </p>
          </div>
          <div className="v2-we-anatomie">
            <AnatomieGrafik />
            <ol className="v2-we-zonen">
              {ZONEN.map((z) => (
                <li key={z.n}>
                  <span className="v2-we-nr" aria-hidden="true">{z.n}</span>
                  <div>
                    <h3>{z.titel}</h3>
                    <p>{z.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Leistungen */}
      <section className="v2-geo-sektion" id="leistungen">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Das bekommst du, wenn du deine <span className="hl">Website erstellen lässt</span>
            </h2>
            <p className="v2-geo-sub">Alles aus einer Hand, damit du dich nicht um Technik kümmern musst.</p>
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
          <div className="v2-fw-fuss v2-we-aufruf">
            <p>Du willst wissen, was bei deiner Website am meisten bringt? Im Erstgespräch schauen wir uns das gemeinsam an.</p>
            <BuchenKnopf label="Erstgespräch buchen" />
          </div>
        </div>
      </section>

      {/* 6. Vorher/Nachher – echtes Kundenprojekt aus dem Coaching-Umfeld. */}
      <section className="v2-zahlen" id="beispiel">
        <div className="wrap">
          <div className="v2-za-kopf">
            <h2 className="v2-za-h2">
              Vorher, nachher: <span className="hl">Resilient durchs Leben</span>
            </h2>
            <p className="v2-za-sub">Psychotherapie und Coaching: gleiche Person, völlig neuer erster Eindruck.</p>
          </div>
          <article className="v2-fall v2-rd">
            <div className="v2-rd-vergleich">
              <figure className="v2-rd-panel">
                <figcaption>
                  <span className="v2-rd-stand">Vorher</span>
                  <span className="v2-rd-hinweis">Alter Stand</span>
                </figcaption>
                <div className="v2-rd-bild">
                  <Image
                    src="/bilder/referenzen/Redesign-Resilient-vorher.webp"
                    alt="Alte Startseite von Resilient durchs Leben: gebogene Menüschrift auf rotem Holzbild, Kontakt nur als kleiner Link"
                    width={1600}
                    height={851}
                    sizes="(max-width: 900px) 92vw, 560px"
                  />
                </div>
              </figure>
              <span className="v2-rd-pfeil" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </span>
              <figure className="v2-rd-panel v2-rd-panel--nachher">
                <figcaption>
                  <span className="v2-rd-stand">Nachher</span>
                  <span className="v2-rd-hinweis">Optimiert</span>
                </figcaption>
                <div className="v2-rd-bild">
                  <Image
                    src="/bilder/referenzen/Redesign-Resilient-nachher.webp"
                    alt="Neue Startseite von Resilient durchs Leben: Navigationsleiste, Leistungen im Titel und zwei Buttons im ersten Bildschirm"
                    width={1600}
                    height={774}
                    sizes="(max-width: 900px) 92vw, 560px"
                  />
                </div>
              </figure>
            </div>
          </article>
        </div>
      </section>

      {/* 7. Für wen – dasselbe Bento wie auf der GEO-Seite. */}
      <section className="v2-geo-sektion" id="fuer-wen">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Für wen ich <span className="hl">Websites erstelle</span>
            </h2>
            <p className="v2-geo-sub">Für alle, die als Person gebucht werden. Dann muss deine Website genau das zeigen.</p>
          </div>
          <Zielgruppen />
        </div>
      </section>

      {/* 8. Vergleich – Wer sitzt zwischen dir und deiner Website? */}
      <section className="v2-geo-sektion" id="vergleich">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Website selbst bauen <span className="hl">oder erstellen lassen?</span>
            </h2>
            <p className="v2-geo-sub">Ehrlich verglichen: Der Weg hängt davon ab, wie viel Zeit du selbst investieren willst.</p>
          </div>
          <div className="v2-we-wege">
            {WEGE.map((w) => (
              <article key={w.id} className={`v2-we-weg${w.id === 'ich' ? ' v2-we-weg--ich' : ''}`}>
                {w.id === 'ich' && <span className="v2-we-weg-marke">Mein Weg</span>}
                <h3>{w.name}</h3>
                <p className="v2-we-weg-kurz">{w.kurz}</p>
                <div className="v2-we-kette" aria-label={`Ansprechpartner: ${w.kette.join(', dann ')}`}>
                  {w.kette.map((k, i) => <span key={k} className={i === 0 ? 'du' : undefined}>{k}</span>)}
                </div>
                <dl>
                  {w.zeilen.map((z) => (
                    <div key={z.k}>
                      <dt>{z.k}</dt>
                      <dd>{z.v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Ablauf – gestapelte Karten wie auf der Startseite. */}
      <AblaufStapel sub="Von der ersten Idee bis zur fertigen Website. Du weißt jederzeit, wo wir stehen." />

      {/* 10. Pakete – Preise fehlen noch, siehe Hinweis oben. */}
      <section className="v2-geo-sektion" id="preise">
        <div className="wrap">
          <div className="v2-geo-kopf">
            <h2 className="v2-geo-h2">
              Was kostet es, eine <span className="hl">Website erstellen zu lassen?</span>
            </h2>
            <p className="v2-geo-sub">
              Feste Pakete statt Agenturstunden. Nach dem Erstgespräch bekommst du ein klares Angebot
              zum Festpreis.
            </p>
          </div>
          <ul className="v2-geo-pakete v2-we-pakete">
            {PAKETE.map((p) => (
              <li key={p.name} className={`v2-geo-paket${p.start ? ' v2-geo-paket--start' : ''}`}>
                {p.start && <span className="v2-geo-paket-marke">Empfehlung</span>}
                <h3>{p.name}</h3>
                <p className="v2-geo-paket-preis">{p.preis}</p>
                <p className="v2-geo-paket-zusatz">{p.zusatz}</p>
                <p className="v2-geo-paket-text">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="v2-we-knopf-mitte">
            <BuchenKnopf />
          </div>
        </div>
      </section>

      {/* 11. Über mich – gleicher Aufbau wie auf den anderen Seiten. */}
      <section className="v2-uebermich" id="ueber-mich">
        <div className="wrap">
          <div className="v2-um-kopf">
            <h2 className="v2-um-h2">
              Timm Schurig,<br />
              <span className="hl">dein Webdesigner aus Langenfeld</span>
            </h2>
            <p className="v2-um-sub">5,0 Sterne aus 15+ Bewertungen auf Fiverr und Google.</p>
          </div>
          <div className="v2-um-buehne">
            <div className="v2-um-spalte v2-um-links">
              <span className="v2-um-mini">Seit 2021 selbstständig</span>
              <article className="v2-um-karte">
                <h3>Wer ich bin</h3>
                <p>
                  Ich bin selbst Freelancer und weiß, wie wichtig jede Anfrage ist. Deshalb baue ich
                  Websites nicht nur schön, sondern so, dass sie etwas bringen.
                </p>
              </article>
              <span className="v2-um-mini">Aus dem Rheinland</span>
            </div>
            <span className="v2-um-glow" aria-hidden="true" />
            <div className="v2-um-bild">
              <Image
                src="/bilder/timm/TS-Anzug-Website.webp"
                alt="Timm Schurig"
                width={1086}
                height={1448}
                sizes="(max-width: 900px) 72vw, 420px"
              />
            </div>
            <div className="v2-um-spalte v2-um-rechts">
              <span className="v2-um-mini">Website, SEO &amp; GEO</span>
              <article className="v2-um-karte">
                <h3>Wie ich arbeite</h3>
                <p>
                  Kein Team, keine Agentur: Wer mit mir spricht, spricht mit dem, der umsetzt. Ich
                  arbeite remote mit Kunden in ganz Deutschland, im Rheinland auch gern persönlich.
                </p>
              </article>
              <span className="v2-um-mini">15+ Bewertungen</span>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="v2-faq" id="haeufige-fragen">
        <div className="wrap">
          <div className="v2-faq-kopf">
            <h2 className="v2-faq-h2">
              Häufige Fragen, wenn du eine <span className="hl">Website erstellen lässt</span>
            </h2>
            <p className="v2-faq-sub">Deine Frage ist nicht dabei? Schreib mir, die Antwort kommt meist am selben Tag.</p>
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

      {/* 13. Abschluss */}
      <section className="v2-geo-abschluss" id="anfrage">
        <div className="wrap">
          <div className="v2-geo-abschluss-box">
            <h2 className="v2-geo-h2">
              Bereit für eine Website, <span className="hl">die für dich arbeitet?</span>
            </h2>
            <p>
              Im kostenlosen Erstgespräch schauen wir, wo du stehst und was deine Website leisten
              soll. Danach weißt du, was es kostet und wie es weitergeht. 30 Minuten, unverbindlich.
            </p>
            <div className="v2-geo-abschluss-knoepfe">
              <BuchenKnopf />
            </div>
            <p className="v2-geo-vertrauen">
              <span><span className="v2-geo-sterne" aria-hidden="true">★★★★★</span> 5,0 aus 15+ Bewertungen auf Fiverr &amp; Google</span>
            </p>
          </div>
        </div>
      </section>

      <V2Footer
        sprungmarken={[
          { href: '#professionelle-website', text: 'Professionelle Website' },
          { href: '#leistungen', text: 'Leistungen' },
          { href: '#vergleich', text: 'Selbst oder erstellen lassen' },
          { href: '#ablauf', text: 'Ablauf' },
          { href: '#preise', text: 'Preise' },
          { href: '#haeufige-fragen', text: 'Häufige Fragen' },
        ]}
      />
    </div>
  )
}
