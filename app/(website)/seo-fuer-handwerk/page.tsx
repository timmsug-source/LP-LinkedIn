import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BASE_URL } from '@/lib/jsonld'
import BuchenKnopf from '@/components/BuchenKnopf'
import Kundenwebsites from '@/components/Kundenwebsites'
import V2Footer from '@/components/V2Footer'
import AblaufStapel from '@/components/AblaufStapel'
import KontaktBuchung from '@/components/KontaktBuchung'

/**
 * Branchenseite: SEO fürs Handwerk.
 *
 * Gleicher Aufbau und gleiche Klassen wie /seo-freelancer-langenfeld – nur die
 * Inhalte sind auf Handwerksbetriebe zugeschnitten. Hauptkeyword „SEO Handwerk"
 * bzw. „SEO fürs Handwerk". Der Blogbeitrag /blog/seo-fuer-handwerker ist der
 * ausführliche Leitfaden dazu (informativ), diese Seite das Angebot – beide
 * verlinken aufeinander, statt um dieselbe Suche zu konkurrieren.
 */
const TITEL = 'SEO fürs Handwerk – mehr Aufträge über Google & KI'
const BESCHREIBUNG =
  'SEO fürs Handwerk: Ich sorge dafür, dass dein Betrieb bei Google, in Google Maps und in ChatGPT gefunden wird – mit mehr passenden Anfragen aus deiner Region.'
const URL = `${BASE_URL}/seo-fuer-handwerk`

export const metadata: Metadata = {
  title: TITEL,
  description: BESCHREIBUNG,
  alternates: { canonical: URL },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: URL,
    title: TITEL,
    description:
      'Suchmaschinenoptimierung für Handwerksbetriebe: lokale Sichtbarkeit, Google-Unternehmensprofil, Leistungsseiten pro Gewerk. Feste Preise, ein Ansprechpartner.',
    images: [{ url: `${BASE_URL}/og-image-timm-schurig-zentriert.png`, width: 1200, height: 630, alt: 'SEO fürs Handwerk – Timm Schurig' }],
  },
}

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${URL}#service`,
  name: 'SEO fürs Handwerk',
  serviceType: 'Suchmaschinenoptimierung für Handwerksbetriebe',
  description:
    'Suchmaschinenoptimierung für Handwerksbetriebe: lokales SEO, Google-Unternehmensprofil, Leistungsseiten pro Gewerk, technisches SEO und Sichtbarkeit in KI-Suchen.',
  url: URL,
  provider: { '@id': `${BASE_URL}/#person` },
  audience: { '@type': 'BusinessAudience', name: 'Handwerksbetriebe' },
  areaServed: ['Langenfeld', 'Monheim am Rhein', 'Hilden', 'Leverkusen', 'Solingen', 'Düsseldorf', 'Köln', 'Deutschland'],
}

/* Unter dem Hero: was ein Handwerksbetrieb vom Gegenüber wissen will. */
const STREIFEN = [
  { titel: 'Gefunden im Einzugsgebiet', text: 'Bei Google, in Google Maps und dort, wo du wirklich arbeitest.' },
  { titel: 'Ein Ansprechpartner', text: 'Du sprichst mit dem, der auch umsetzt – ohne Account Manager.' },
  { titel: 'Kein Fachchinesisch', text: 'Du bekommst klare Ergebnisse statt Berichte voller Kennzahlen.' },
  { titel: 'Deine Daten bleiben deine', text: 'Search Console, Profil und Inhalte gehören dir – auch danach.' },
]

/* Chips um das Porträt – die vier Stellen, an denen ein Betrieb gefunden wird. */
const CHIPS = [
  {
    text: 'Google Maps',
    pos: 'v2-sfl-chip--1',
    icon: <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11zM12 12.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z" />,
  },
  {
    text: 'Google',
    pos: 'v2-sfl-chip--2',
    icon: <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.2 15.2 21 21" />,
  },
  {
    text: 'ChatGPT & Co.',
    pos: 'v2-sfl-chip--3',
    icon: <path d="M12 3.2l1.9 4.6 4.6 1.9-4.6 1.9L12 16.2l-1.9-4.6L5.5 9.7l4.6-1.9zM18.4 15.6l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z" />,
  },
  {
    text: 'Bewertungen',
    pos: 'v2-sfl-chip--4',
    icon: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
  },
]

/* Für welchen Betrieb SEO passt. Im Handwerk ist selten „zu wenig Arbeit" das
   Problem, sondern die falsche – deshalb steht das an erster Stelle. */
const PASST = [
  { titel: 'Du willst die richtigen Aufträge', text: 'Lieber die Badsanierung als den tropfenden Wasserhahn – SEO steuert, wofür du gefunden wirst.' },
  { titel: 'Du hast ein festes Einzugsgebiet', text: 'Wer im Umkreis von 30 Kilometern arbeitet, konkurriert nur mit den Betrieben vor Ort – nicht mit ganz Deutschland.' },
  { titel: 'Ein Auftrag ist dir viel wert', text: 'Bei Aufträgen im vier- oder fünfstelligen Bereich hat sich SEO oft schon mit einer einzigen Anfrage bezahlt gemacht.' },
  { titel: 'Du suchst Fachkräfte und Azubis', text: 'Wer bei Google gut dasteht, wird auch von Bewerbern gefunden – ein Vorteil, den Anzeigen nicht bieten.' },
  { titel: 'Du willst unabhängig von Portalen sein', text: 'Statt für jede Anfrage bei MyHammer & Co. zu zahlen, kommen die Kunden direkt zu dir.' },
]

const PASST_NICHT = [
  { titel: 'Du brauchst nächste Woche Aufträge', text: 'Die ersten Ergebnisse kommen nach Wochen bis Monaten. Kurzfristig helfen Anzeigen schneller.' },
  { titel: 'Du bist auf Monate ausgebucht', text: 'Und das soll so bleiben? Dann investiere erst, wenn du wachsen oder dich neu ausrichten willst.' },
  { titel: 'Du hast keine Website', text: 'Und willst auch keine. Ein Unternehmensprofil allein hilft, trägt aber nur begrenzt.' },
  { titel: 'Du suchst eine einmalige Optimierung', text: 'SEO ist laufende Arbeit. Einmal aufgesetzt und nie wieder angefasst bringt wenig.' },
]

/* Gewerke für die Wischleiste – jedes mit einer Suche, wie sie Kunden wirklich
   eintippen. Bilder gibt es bisher nur für drei Gewerke, der Rest zeigt bis
   dahin den Platzhalter mit Symbol (gleiches Format wie die Branchenbilder:
   900 × 675, WebP). */
const GEWERKE: { name: string; bild?: string; beispiel: string; icon: ReactNode }[] = [
  { name: 'Elektriker', beispiel: '„Elektriker Notdienst Düsseldorf"', icon: <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13z" /> },
  { name: 'Sanitär & Heizung', beispiel: '„Wärmepumpe Installateur Köln"', icon: <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" /> },
  { name: 'Tischler & Schreiner', bild: '/bilder/branchen/Branche-Handwerk.webp', beispiel: '„Einbauschrank nach Maß Hilden"', icon: <path d="M14.7 6.3a4 4 0 0 0 5.2 5.2l-8.4 8.4a2.5 2.5 0 0 1-3.5-3.5zM4 4l3.5 3.5M4 9h4" /> },
  { name: 'Dachdecker', beispiel: '„Dachdecker Langenfeld"', icon: <path d="M3 12 12 4l9 8M6 10v10h12V10" /> },
  { name: 'Maler & Lackierer', beispiel: '„Malerbetrieb Leverkusen"', icon: <path d="M4 4h13v5H4zM17 6.5h3v5l-8 1.5V16M10.5 16h3v5h-3z" /> },
  { name: 'Fliesenleger', beispiel: '„Badsanierung Monheim"', icon: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /> },
  { name: 'Garten- & Landschaftsbau', bild: '/bilder/branchen/Branche-Garten.webp', beispiel: '„Gartenbau Solingen"', icon: <path d="M12 21v-7M12 14c0-3.9 3.1-7 7-7 0 3.9-3.1 7-7 7zM12 14c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6z" /> },
  { name: 'Kfz-Werkstatt', bild: '/bilder/branchen/Branche-Autowerkstatt.webp', beispiel: '„Werkstatt in meiner Nähe"', icon: <path d="M4 16v-3l2-5h12l2 5v3M4 16h16M7 16v2M17 16v2M7.5 12.5h2M14.5 12.5h2" /> },
  { name: 'Fenster & Türen', beispiel: '„Fenster austauschen Kosten"', icon: <path d="M5 3h14v18H5zM12 3v18M5 12h14" /> },
  { name: 'Schlüsseldienst', beispiel: '„Schlüsseldienst in der Nähe"', icon: <path d="M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 11h10M18 11v3M21 11v2" /> },
]

/* Leistungen – dieselben Kartenmotive wie auf der Langenfeld-Seite, Texte und
   Suchbegriffe aufs Handwerk umgeschrieben. */
const PFEIL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
)

const STERN = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
)

/* Weg von der Suche bis zur Anfrage – wie auf der Langenfeld-Seite, nur mit
   einem Handwerksbeispiel in Suchfeld und Treffer. */
const WEG = [
  {
    stufe: 'Sichtbarkeit',
    titel: 'Gefunden werden',
    text: 'Dein Betrieb taucht dort auf, wo gesucht wird: bei Google, in Google Maps und in KI-Antworten.',
    grafik: (
      <div className="v2-cj v2-cj--suche">
        <svg className="v2-cj-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        <span className="v2-cj-text">
          Elektriker in der Nähe
          <i className="v2-cj-cursor" aria-hidden="true" />
        </span>
        <span className="v2-cj-knopf" aria-hidden="true">{PFEIL}</span>
      </div>
    ),
  },
  {
    stufe: 'Sichtbarkeit',
    titel: 'Angeklickt werden',
    text: 'Zwischen den Betrieben in der Karte entscheiden Bewertungen, Fotos und ein klarer Titel, wer angerufen wird.',
    grafik: (
      <div className="v2-cj v2-cj--treffer">
        <span className="v2-cj-rang" aria-hidden="true">1</span>
        <div className="v2-cj-treffer-text">
          <span className="v2-cj-titel">Dein Betrieb – Elektriker vor Ort</span>
          <span className="v2-cj-zeile" aria-hidden="true" />
        </div>
        <svg className="v2-cj-zeiger" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" /></svg>
      </div>
    ),
  },
  {
    stufe: 'Kundengewinnung',
    titel: 'Überzeugt werden',
    text: 'Referenzfotos, echte Bewertungen und ein klares Leistungsgebiet zeigen: Der Betrieb kann das – und kommt auch zu mir.',
    grafik: (
      <div className="v2-cj v2-cj--bewertung">
        <svg className="v2-cj-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
        <span className="v2-cj-trenner" aria-hidden="true" />
        <span className="v2-cj-sterne" aria-hidden="true">{[0, 1, 2, 3, 4].map((n) => <span key={n}>{STERN}</span>)}</span>
        <span className="v2-cj-note">4,9</span>
      </div>
    ),
  },
  {
    stufe: 'Kundengewinnung',
    titel: 'Anfrage bekommen',
    text: 'Anruf, WhatsApp oder ein kurzes Formular mit Fotoupload – vom Handy aus in unter einer Minute erledigt.',
    grafik: (
      <div className="v2-cj v2-cj--anfrage">
        <svg className="v2-cj-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
        <span className="v2-cj-text">Jetzt anrufen</span>
        <span className="v2-cj-knopf" aria-hidden="true">{PFEIL}</span>
      </div>
    ),
  },
]

/* Häufige Fragen von Handwerksbetrieben. Preise wie auf der Langenfeld-Seite. */
const FAQ = [
  {
    q: 'Lohnt sich SEO fürs Handwerk überhaupt?',
    a: 'In den meisten Gewerken ja. Wer einen Handwerker braucht, sucht heute zuerst bei Google oder in Google Maps – und ruft meist einen der ersten drei Betriebe an. Bei Auftragswerten im vier- oder fünfstelligen Bereich hat sich die Arbeit oft schon mit wenigen zusätzlichen Aufträgen bezahlt gemacht.',
    link: null,
  },
  {
    q: 'Was kostet SEO für einen Handwerksbetrieb?',
    a: 'Meine laufende Betreuung startet bei 390 € im Monat, mit 6 Monaten Mindestlaufzeit und danach monatlich kündbar. Im kostenlosen Erstgespräch klären wir, ob sich das für deinen Betrieb schon lohnt.',
    link: { href: '/blog/was-kostet-seo', text: 'Ausführliche Einordnung: Was kostet SEO' },
  },
  {
    q: 'Wie schnell bekomme ich über Google mehr Anfragen?',
    a: 'Verbesserungen im Google-Unternehmensprofil wirken oft schon nach zwei bis vier Wochen. Für gute Platzierungen mit der Website rechne mit drei bis sechs Monaten – je nachdem, wie viele Betriebe in deinem Gewerk und deiner Region schon aktiv sind.',
    link: null,
  },
  {
    q: 'Reicht nicht ein Google-Unternehmensprofil?',
    a: 'Für den Anfang hilft es viel, auf Dauer reicht es selten. Das Profil bringt dich in die Karte, die Website entscheidet aber mit darüber, wie weit oben du dort stehst – und sie ist der Ort, an dem aus einem Klick eine Anfrage wird.',
    link: null,
  },
  {
    q: 'Wie wichtig sind Google-Bewertungen für Handwerker?',
    a: 'Sehr wichtig. Anzahl, Durchschnitt und Aktualität der Bewertungen beeinflussen, ob du in der Karte auftauchst und ob Kunden dich anrufen. Ich zeige dir, wie du nach jedem Auftrag ohne Aufwand um eine Bewertung bittest.',
    link: null,
  },
  {
    q: 'Brauche ich für jede Leistung eine eigene Seite?',
    a: 'Für die Leistungen, mit denen du dein Geld verdienen willst: ja. Eine eigene Seite für Badsanierung, eine für Wärmepumpen – so versteht Google genau, wofür du der richtige Betrieb bist, statt dich nur unter „Sanitär" einzuordnen.',
    link: null,
  },
  {
    q: 'Arbeitest du nur mit Handwerkern aus Langenfeld?',
    a: 'Nein. Ich sitze in Langenfeld und kann im Rheinland gerne vorbeikommen, die Zusammenarbeit läuft aber größtenteils per Telefon und Video. Betriebe aus ganz Deutschland sind kein Problem.',
    link: null,
  },
  {
    q: 'Wie viel Zeit muss ich selbst investieren?',
    a: 'Wenig. Ich brauche am Anfang ein Gespräch über deine Leistungen und dein Einzugsgebiet, ab und zu Fotos von abgeschlossenen Aufträgen und eine kurze Freigabe für neue Texte. Den Rest übernehme ich.',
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

function Haken() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
  )
}

export default function SeoFuerHandwerk() {
  return (
    <div className="v2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <div className="v2-buehne">
        <section className="v2-hero v2-sfl-hero">
          <div className="wrap v2-hero-grid">
            <div className="v2-hero-text">
              <h1 className="v2-hero-h1">
                SEO fürs Handwerk<br />
                <span className="hl">mehr Aufträge vor Ort</span>
              </h1>
              <p className="v2-hero-sub">
                Ich sorge dafür, dass dein Handwerksbetrieb bei Google, in Google Maps und in
                ChatGPT gefunden wird – von Kunden in deinem Einzugsgebiet, die genau deine
                Leistung suchen.
              </p>
              <ul className="v2-hero-punkte">
                <li><Haken />Weniger Abhängigkeit von Portalen und Empfehlungen</li>
                <li><Haken />Mehr Anfragen für die Aufträge, die sich lohnen</li>
                <li><Haken />Feste Preise, ein Ansprechpartner, kein Fachchinesisch</li>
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
                alt="Timm Schurig, SEO Freelancer aus Langenfeld"
                width={1086}
                height={1448}
                priority
                sizes="(max-width: 1024px) 80vw, 460px"
              />
              <ul className="v2-sfl-chips" aria-label="Wo dein Betrieb gefunden wird">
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

      <section className="v2-ergebnisse" aria-label="Ergebnisse">
        <Kundenwebsites />

        <div className="wrap">
          <div className="v2-cta">
            <div>
              <h2 className="v2-cta-titel">Dein Betrieb soll online so gut dastehen wie deine Arbeit?</h2>
              <p className="v2-cta-text">
                Dann schau ich mir an, wo du bei Google stehst – und sage dir ehrlich, was sich
                lohnt und was nicht. Kostenlos, unverbindlich und ohne Verkaufsgespräch.
              </p>
            </div>
            <BuchenKnopf />
          </div>
        </div>
      </section>

      {/* Leistungen – gleicher Aufbau wie auf der Langenfeld-Seite: links der
          Text, der beim Scrollen stehen bleibt, rechts die Karten. */}
      <section className="v2-messen" id="seo-leistungen">
        <div className="wrap v2-ms-grid">
          <div className="v2-ms-text">
            <h2 className="v2-me-h2">
              SEO fürs Handwerk: gefunden in <span className="hl">Google Maps</span>, in der{' '}
              <span className="hl">Suche</span> und in <span className="hl">KI-Antworten</span>.
            </h2>
            <p>
              Wer einen Handwerker braucht, tippt „Dachdecker Langenfeld" oder „Elektriker in
              der Nähe" ins Handy – und ruft einen der ersten drei Betriebe an. Immer öfter
              fragt er auch ChatGPT, wen er beauftragen soll. Wer dort nicht auftaucht, bekommt
              den Auftrag nicht, egal wie gut die Arbeit ist.
            </p>
            <p>Damit dein Betrieb dabei ist, arbeite ich an diesen Stellen:</p>
            <BuchenKnopf />
          </div>

          <div className="v2-ms-karten">
            <article className="ts-card">
              <div className="ts-card__glow" />
              <div className="ts-card__visual ts-card__visual--seo">
                <div className="ts-seo-karte">
                  <svg className="ts-seo-karte__netz" viewBox="0 0 420 236" preserveAspectRatio="none" fill="none" aria-hidden="true">
                    <g stroke="#1E2C40" strokeWidth="1">
                      <path d="M0 58H420M0 130H420M0 192H420M78 0V236M186 0V236M298 0V236" />
                    </g>
                    <path d="M-10 168 C 80 150, 130 112, 210 108 C 290 104, 350 70, 440 56" stroke="#2A3A52" strokeWidth="6" />
                  </svg>
                  <div className="ts-seo-karte__radius" />
                  <div className="ts-seo-karte__pin">
                    <div className="ts-seo-karte__label"><span className="ts-seo-punkt" />Dein Einzugsgebiet</div>
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="#16C98A" aria-hidden="true"><path d="M12 2c-3.9 0-7 3.1-7 7 0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
                  </div>
                </div>
              </div>
              <div className="ts-card__text">
                <h3>Lokales SEO &amp; Google Maps</h3>
                <p>Google-Unternehmensprofil vollständig eingerichtet, Bewertungen im Blick und sichtbar in den Orten, in denen du tatsächlich arbeitest.</p>
              </div>
            </article>

            <article className="ts-card">
              <div className="ts-card__glow" />
              <div className="ts-card__visual ts-card__visual--seo">
                <div className="ts-seo-serp">
                  <div className="ts-seo-suche">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7C92" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg>
                    <span>badsanierung in der nähe</span>
                  </div>
                  <div className="ts-seo-treffer">
                    <div className="ts-seo-treffer__rang"><span className="ts-seo-punkt" />Platz 1 · organisch</div>
                    <div className="ts-seo-treffer__titel">Badsanierung aus einer Hand</div>
                    <i /><i style={{ width: '72%' }} />
                  </div>
                  <div className="ts-seo-rest">
                    <i style={{ width: '60%' }} /><i style={{ width: '84%' }} />
                  </div>
                </div>
              </div>
              <div className="ts-card__text">
                <h3>Leistungsseiten pro Gewerk</h3>
                <p>Eine eigene Seite für jede Leistung, mit der du Geld verdienen willst – mit Referenzfotos, Ablauf und Einzugsgebiet, damit Google dich für genau diese Suchen ausspielt.</p>
              </div>
            </article>

            <article className="ts-card">
              <div className="ts-card__glow" />
              <div className="ts-card__visual ts-card__visual--seo">
                <div className="ts-seo-technik">
                  <div className="ts-seo-ladezeit">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#16C98A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10H13z" /></svg>
                    <div className="ts-seo-ladezeit__body">
                      <span>Ladezeit</span>
                      <div className="ts-seo-ladezeit__balken"><i /></div>
                    </div>
                  </div>
                  <ul className="ts-seo-checks">
                    {['Schnell auf dem Handy', 'Anruf mit einem Tipp', 'Crawlbar & indexiert'].map((c) => (
                      <li key={c}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16C98A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l4.5 4.5L19 7" /></svg>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="ts-card__text">
                <h3>Technik &amp; Mobilversion</h3>
                <p>Die meisten Suchen nach Handwerkern kommen vom Handy, oft unterwegs. Die Seite muss dort schnell laden und den Anruf mit einem Tipp möglich machen.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="v2-fuerwen" id="fuer-wen">
        <div className="wrap">
          <div className="v2-fw-kopf">
            <h2 className="v2-fw-h2">
              Für welchen Betrieb ist SEO <span className="hl">das Richtige</span>?
            </h2>
            <p className="v2-fw-sub">
              Nicht jeder Handwerksbetrieb braucht SEO – und ich sage dir lieber vorher, wenn
              dein Geld woanders besser aufgehoben ist.
            </p>
          </div>

          <div className="v2-fw-grid">
            <div className="v2-fw-spalte v2-fw-spalte--ja">
              <h3 className="v2-fw-titel">
                <span className="v2-fw-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                </span>
                Passt zu dir, wenn …
              </h3>
              <ul className="v2-fw-liste">
                {PASST.map((p) => (
                  <li key={p.titel}>
                    <strong>{p.titel}</strong>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="v2-fw-spalte v2-fw-spalte--nein">
              <h3 className="v2-fw-titel">
                <span className="v2-fw-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                </span>
                Eher nicht, wenn …
              </h3>
              <ul className="v2-fw-liste">
                {PASST_NICHT.map((p) => (
                  <li key={p.titel}>
                    <strong>{p.titel}</strong>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="v2-fw-fuss">
            <p>
              Du bist dir nicht sicher, wo dein Betrieb steht? Dann schau ich mir deine Website
              und dein Google-Profil an und sage dir ehrlich, ob sich SEO für dich lohnt.
            </p>
            <BuchenKnopf />
          </div>
        </div>
      </section>

      {/* Gewerke als Wischleiste – gleiche Klassen wie die Branchen auf der
          Langenfeld-Seite. */}
      <section className="v2-branchen" id="gewerke">
        <div className="wrap">
          <div className="v2-br-kopf">
            <h2 className="v2-br-h2">
              Für jedes Gewerk wird <span className="hl">anders gesucht</span>.
            </h2>
            <p className="v2-br-sub">
              Der Elektriker wird im Notfall gesucht, der Tischler nach Monaten der Planung.
              Deshalb setze ich bei jedem Betrieb an den Suchen an, die zu seinem Gewerk passen.
            </p>
          </div>
        </div>

        <ul
          className="v2-br-bahn"
          tabIndex={0}
          role="region"
          aria-label="Gewerke, waagerecht scrollbar"
        >
          {GEWERKE.map((g) => (
            <li key={g.name} className="v2-br-karte">
              {g.bild ? (
                <div className="v2-br-bild">
                  <Image src={g.bild} alt="" fill sizes="(max-width: 860px) 250px, 300px" />
                </div>
              ) : (
                <div className="v2-br-bild" role="img" aria-label={`Platzhalter für ein Bild zum Gewerk ${g.name}`}>
                  <svg className="v2-br-bild-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{g.icon}</svg>
                  <span className="v2-br-platzhalter">Platzhalter</span>
                </div>
              )}

              <div className="v2-br-text">
                <span className="v2-br-name">{g.name}</span>
                <span className="v2-br-beispiel">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5 21 21" /></svg>
                  {g.beispiel}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="wrap">
          <p className="v2-br-hinweis">Nach links wischen für mehr Gewerke</p>
        </div>
      </section>

      <section className="v2-weg" id="sichtbarkeit">
        <div className="wrap">
          <div className="v2-weg-kopf">
            <h2 className="v2-weg-h2">
              Vom Suchenden zum <span className="hl">Auftrag</span>
            </h2>
            <p className="v2-weg-sub">
              Gefunden zu werden ist nur die halbe Strecke. Aus einem Besucher wird erst dann
              ein Auftrag, wenn auch die Seite selbst ihre Arbeit macht.
            </p>
          </div>

          <ol className="v2-weg-kette">
            {WEG.map((s, i) => (
              <li key={s.titel} className={`v2-weg-stufe v2-weg-stufe--${s.stufe === 'Sichtbarkeit' ? 'sicht' : 'kunde'}`}>
                <h3 className="v2-weg-titel">
                  <span className="v2-weg-n" aria-hidden="true">{i + 1}</span>
                  {s.titel}
                </h3>
                {s.grafik}
                <p className="v2-weg-text">{s.text}</p>
              </li>
            ))}
          </ol>

          <p className="v2-weg-fazit">
            Deshalb kümmere ich mich bei SEO fürs Handwerk um beides: dass dein Betrieb gefunden
            wird, und dass die Seite, auf der die Leute landen, auch zum Anruf führt.
          </p>
        </div>
      </section>

      <section className="v2-uebermich" id="ueber-mich">
        <div className="wrap">
          <div className="v2-um-kopf">
            <h2 className="v2-um-h2">
              Timm Schurig,<br />
              <span className="hl">SEO für Handwerksbetriebe</span>
            </h2>
            <p className="v2-um-sub">
              Kein Team, kein Büro, keine Agentur im Rücken – 5,0 Sterne aus 15+ Bewertungen
              auf Fiverr und Google.
            </p>
          </div>

          <div className="v2-um-buehne">
            <div className="v2-um-spalte v2-um-links">
              <span className="v2-um-mini">5+ Jahre Erfahrung</span>
              <article className="v2-um-karte">
                <h3>Wer ich bin</h3>
                <p>
                  Ich bin SEO- und Webdesign-Freelancer aus Langenfeld. Du sprichst direkt
                  mit dem, der die Arbeit macht – ohne Vertriebler, ohne Ticketsystem und ohne
                  Vertrag, der dich jahrelang bindet.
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
              <span className="v2-um-mini">SEO &amp; Webdesign</span>
              <article className="v2-um-karte">
                <h3>Wie ich arbeite</h3>
                <p>
                  Ich weiß, dass du tagsüber auf der Baustelle stehst. Deshalb halte ich
                  Abstimmungen kurz, frage nur das Nötigste ab und zeige dir in der Search
                  Console schwarz auf weiß, was die Arbeit gebracht hat.
                </p>
              </article>
              <span className="v2-um-mini">15+ Bewertungen</span>
            </div>
          </div>
        </div>
      </section>

      <AblaufStapel />

      <section className="v2-faq" id="haeufige-fragen">
        <div className="wrap">
          <div className="v2-faq-kopf">
            <h2 className="v2-faq-h2">
              Häufig gestellte Fragen zu <span className="hl">SEO fürs Handwerk</span>
            </h2>
            <p className="v2-faq-sub">
              Du willst tiefer einsteigen? Im{' '}
              <Link href="/blog/seo-fuer-handwerker">Leitfaden SEO für Handwerker</Link> steht
              alles Schritt für Schritt.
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

      <KontaktBuchung />

      <V2Footer
        sprungmarken={[
          { href: '#seo-leistungen', text: 'Leistungen' },
          { href: '#gewerke', text: 'Gewerke' },
          { href: '#ueber-mich', text: 'Über mich' },
          { href: '#ablauf', text: 'Ablauf' },
          { href: '#haeufige-fragen', text: 'Häufige Fragen' },
          { href: '#anfrage', text: 'Erstgespräch' },
        ]}
      />
    </div>
  )
}
