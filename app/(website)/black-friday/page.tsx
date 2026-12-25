import type { Metadata } from 'next'
import { BASE_URL } from '@/lib/jsonld'
import BuchenKnopf from '@/components/BuchenKnopf'
import BfCountdown from '@/components/BfCountdown'
import Kundenwebsites from '@/components/Kundenwebsites'
import V2Footer from '@/components/V2Footer'

/**
 * Aktionsseite Black Friday 2026: Website + SEO-Start zum Preis der Website.
 *
 * Die Idee: Statt die Website billiger zu machen, gibt es den SEO-Start
 * obendrauf. So bleibt der Website-Preis stabil, und das Angebot ist trotzdem
 * deutlich mehr wert als sonst.
 *
 * Noch in Vorbereitung: noindex, nicht in Menü, Footer oder Sitemap. Zum
 * Start `robots` entfernen und die Seite in sitemap.ts eintragen.
 *
 * ⚠️ Der „statt"-Preis muss sich aus echten Normalpreisen zusammensetzen
 * (sonst ist er irreführend). Audit und Betreuung stehen so auf den
 * Leistungsseiten; der Website-Preis steht dort noch nicht und ist hier
 * gesetzt – vor dem Start prüfen.
 */
const PREIS_WEBSITE = 3490
const PREIS_AUDIT = 799
const PREIS_BETREUUNG = 299
const BETREUUNG_MONATE = 3

const WERT = PREIS_WEBSITE + PREIS_AUDIT + PREIS_BETREUUNG * BETREUUNG_MONATE
const AKTIONSPREIS = PREIS_WEBSITE
const ERSPARNIS = WERT - AKTIONSPREIS

/* Black Friday bis Cyber Monday, deutsche Zeit (MEZ = UTC+1). */
const START = '2026-11-27T00:00:00+01:00'
const ENDE = '2026-11-30T23:59:59+01:00'

/* Plätze von Hand pflegen – nur echte Zahlen, sonst ist die Knappheit gelogen. */
const PLAETZE = 5
const VERGEBEN = 0

const euro = (n: number) => `${n.toLocaleString('de-DE')} €`

export const metadata: Metadata = {
  title: 'Black Friday: Website + SEO zum Preis der Website | Timm Schurig',
  description: `Black Friday bis Cyber Monday: Website plus SEO-Start für ${euro(AKTIONSPREIS)} statt ${euro(WERT)}. Nur ${PLAETZE} Plätze, Projektstart flexibel bis März 2027.`,
  alternates: { canonical: `${BASE_URL}/black-friday` },
  robots: { index: false, follow: true },
}

const BON = [
  { text: 'Website bis 5 Seiten, Design und Umsetzung', preis: PREIS_WEBSITE },
  { text: 'SEO-Audit und Keyword-Strategie', preis: PREIS_AUDIT },
  { text: `${BETREUUNG_MONATE} Monate SEO-Betreuung mit Reporting`, preis: PREIS_BETREUUNG * BETREUUNG_MONATE },
]

const INKLUSIVE = [
  'Technisches SEO und strukturierte Daten',
  'Google Unternehmensprofil eingerichtet',
  'KI-Sichtbarkeits-Check für ChatGPT & Co.',
]

/* Für wen das Paket gedacht ist – links neben dem Kassenbon. */
const PASST = [
  'Du hast noch keine Website oder deine alte bringt keine Anfragen',
  'Du willst 2027 über Google und KI-Suchen gefunden werden',
  'Du willst alles aus einer Hand statt Agentur-Abstimmungen',
]

/* Ablauf als Zeitstrahl: jetzt → direkt danach → bis März. Die Symbole
   sind Pfade für ein 24er-Raster mit Kontur. */
const SCHRITTE = [
  {
    wann: '27.–30. November',
    titel: 'Erstgespräch buchen',
    text: '30 Minuten, in denen wir klären, ob das Paket zu dir passt. Kostenlos und unverbindlich.',
    icon: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  },
  {
    wann: 'Direkt danach',
    titel: 'Platz sichern',
    text: 'Du bekommst ein schriftliches Angebot zum Aktionspreis. Mit deiner Zusage gehört der Platz dir.',
    icon: <><rect x="4" y="11" width="16" height="10" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  },
  {
    wann: 'Bis Ende März 2027',
    titel: 'Starten, wann es dir passt',
    text: 'Wir legen los, wenn du so weit bist. Nach dem Livegang beginnen die drei Monate SEO-Betreuung.',
    icon: <><path d="M5 15c-1 2-1 4-1 4s2 0 4-1" /><path d="M9 15l-3-3c1.5-4.5 5.5-8 12-8 0 6.5-3.5 10.5-8 12z" /><circle cx="14.5" cy="9.5" r="1.5" /></>,
  },
]

const FAQ = [
  {
    q: 'Was kostet das Black-Friday-Paket?',
    a: `${euro(AKTIONSPREIS)} statt ${euro(WERT)}. Du zahlst den normalen Preis der Website, SEO-Audit und ${BETREUUNG_MONATE} Monate Betreuung im Wert von ${euro(ERSPARNIS)} sind inklusive.`,
  },
  {
    q: 'Bis wann kann ich buchen?',
    a: `Vom 27. bis 30. November 2026, solange Plätze frei sind. Es gibt insgesamt ${PLAETZE} Plätze, weil ich jedes Projekt selbst umsetze.`,
  },
  {
    q: 'Muss das Projekt sofort starten?',
    a: 'Nein. Du sicherst dir den Preis im November, der Projektstart ist flexibel bis Ende März 2027.',
  },
  {
    q: 'Was passiert nach den drei Monaten SEO-Betreuung?',
    a: `Sie endet automatisch, ohne Kündigung. Wenn du weitermachen willst, geht es zum normalen Preis ab ${euro(PREIS_BETREUUNG)} im Monat weiter.`,
  },
  {
    q: 'Ich habe schon eine Website. Gilt das Angebot trotzdem?',
    a: 'Ja, dann wird es ein Relaunch. Das SEO-Audit lohnt sich dann besonders, weil wir sehen, welche Seiten heute schon Besucher bringen und erhalten bleiben müssen.',
  },
  {
    q: 'Was, wenn ich mehr als fünf Seiten brauche?',
    a: 'Zusätzliche Seiten sprechen wir im Erstgespräch ab. Onlineshops sind nicht Teil des Pakets, dafür mache ich dir gern ein eigenes Angebot.',
  },
]

function Haken() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
  )
}

/* Plätze als Punkte: gefüllt = frei. */
function Plaetze() {
  const frei = PLAETZE - VERGEBEN
  return (
    <div className="v2-bf-plaetze">
      <ol aria-hidden="true">
        {Array.from({ length: PLAETZE }, (_, i) => (
          <li key={i} className={i < frei ? 'frei' : ''} />
        ))}
      </ol>
      <span><strong>{frei} von {PLAETZE}</strong> Plätzen frei</span>
    </div>
  )
}

export default function BlackFriday() {
  return (
    <div className="v2 v2-bf">
      {/* 1. Hero: links die Botschaft, rechts das Preis-Ticket. */}
      <section className="v2-bf-hero">
        <span className="v2-bf-glow" aria-hidden="true" />
        <p className="v2-bf-riese" aria-hidden="true">BLACK<br />FRIDAY</p>

        <div className="wrap v2-bf-hero-grid">
          <div className="v2-bf-hero-text">
            <span className="v2-bf-chip">Black Friday · 27.–30. November</span>
            <h1 className="v2-bf-h1">
              Website + SEO<br />
              <span className="hl">zum Preis der Website.</span>
            </h1>
            <p className="v2-bf-sub">
              Du zahlst nur deine neue Website. SEO-Audit, Keyword-Strategie und drei Monate
              Betreuung im Wert von {euro(ERSPARNIS)} bekommst du dazu, damit sie von Anfang
              an gefunden wird.
            </p>
            <BfCountdown start={START} ende={ENDE} />
            <div className="v2-bf-cta">
              <BuchenKnopf label="Platz sichern" />
              <Plaetze />
            </div>
          </div>

          <div className="v2-bf-ticket">
            <span className="v2-bf-ticket-marke">−{Math.round((ERSPARNIS / WERT) * 100)} %</span>
            <p className="v2-bf-ticket-titel">Website + SEO-Start</p>
            <p className="v2-bf-ticket-statt">statt <s>{euro(WERT)}</s></p>
            <p className="v2-bf-ticket-preis">{euro(AKTIONSPREIS)}</p>
            <p className="v2-bf-ticket-spar">Du sparst {euro(ERSPARNIS)}</p>
            <span className="v2-bf-ticket-naht" aria-hidden="true" />
            <ul>
              <li><Haken /> Website bis 5 Seiten</li>
              <li><Haken /> SEO-Audit &amp; Keyword-Strategie</li>
              <li><Haken /> {BETREUUNG_MONATE} Monate SEO-Betreuung</li>
              <li><Haken /> KI-Sichtbarkeits-Check</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Laufband */}
      <div className="v2-bf-band" aria-hidden="true">
        <div className="v2-bf-band-spur">
          {Array.from({ length: 2 }, (_, k) => (
            <span key={k}>
              {['Black Friday', 'Website + SEO', `Nur ${PLAETZE} Plätze`, 'Bis Cyber Monday', `${euro(ERSPARNIS)} gespart`].map((t) => (
                <span key={t}>{t} <i>✦</i> </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Was drin ist: als Kassenbon, damit die Rechnung nachvollziehbar ist. */}
      <section className="v2-bf-sektion" id="paket">
        <div className="wrap v2-bf-split">
          <div>
            <span className="label">Das Paket</span>
            <h2 className="v2-bf-h2">
              Rechne nach. <span className="hl">Es lohnt sich.</span>
            </h2>
            <p className="v2-bf-text">
              Eine neue Website, die niemand findet, bringt keine Anfragen. Deshalb gibt es bei
              diesem Angebot nicht die Website billiger, sondern die Sichtbarkeit dazu: Ich baue
              deine Seite von Anfang an für Google und KI-Suchen und kümmere mich danach drei
              Monate darum, dass sie auch ankommt.
            </p>
            <p className="v2-bf-passt-titel">Passt zu dir, wenn …</p>
            <ul className="v2-bf-inklusive">
              {PASST.map((p) => (
                <li key={p}><Haken /> {p}</li>
              ))}
            </ul>
          </div>

          <div className="v2-bf-bon" role="table" aria-label="Zusammensetzung des Preises">
            <p className="v2-bf-bon-kopf">
              <strong>timmschurig.com</strong>
              <span>Black Friday 2026</span>
            </p>
            {BON.map((z) => (
              <p key={z.text} className="v2-bf-bon-zeile" role="row">
                <span role="cell">{z.text}</span>
                <span role="cell">{euro(z.preis)}</span>
              </p>
            ))}
            {INKLUSIVE.map((p) => (
              <p key={p} className="v2-bf-bon-zeile v2-bf-bon-zeile--inkl" role="row">
                <span role="cell">{p}</span>
                <span role="cell">inkl.</span>
              </p>
            ))}
            <p className="v2-bf-bon-zeile v2-bf-bon-summe" role="row">
              <span role="cell">Zwischensumme</span>
              <span role="cell">{euro(WERT)}</span>
            </p>
            <p className="v2-bf-bon-zeile v2-bf-bon-rabatt" role="row">
              <span role="cell">Black-Friday-Rabatt</span>
              <span role="cell">−{euro(ERSPARNIS)}</span>
            </p>
            <p className="v2-bf-bon-zeile v2-bf-bon-gesamt" role="row">
              <span role="cell">Du zahlst</span>
              <span role="cell">{euro(AKTIONSPREIS)}</span>
            </p>
            <p className="v2-bf-bon-fuss">Danke &amp; bis bald ✦</p>
          </div>
        </div>
      </section>

      {/* 4. Belege: dieselben Kundenwebsites wie auf der Startseite. */}
      <div className="v2-bf-belege">
        <div className="wrap">
          <div className="v2-bf-kopf">
            <h2 className="v2-bf-h2">
              So sehen Websites aus, <span className="hl">die ich gebaut habe.</span>
            </h2>
          </div>
        </div>
        <Kundenwebsites />
      </div>

      {/* 5. Ablauf als Zeitstrahl: Der erste Punkt leuchtet („Du bist
          hier"), die Linie verblasst nach hinten – vom Jetzt ins neue Jahr. */}
      <section className="v2-bf-sektion">
        <div className="wrap">
          <div className="v2-bf-kopf">
            <span className="label">So läuft es</span>
            <h2 className="v2-bf-h2">
              Jetzt sichern, <span className="hl">später starten.</span>
            </h2>
          </div>
          <ol className="v2-bf-zeit">
            {SCHRITTE.map((s, i) => (
              <li key={s.titel} className={i === 0 ? 'aktiv' : ''}>
                <span className="v2-bf-zeit-wann">{s.wann}</span>
                <span className="v2-bf-zeit-punkt" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
                  {i === 0 && <span className="v2-bf-zeit-hier">Du bist hier</span>}
                </span>
                <div className="v2-bf-zeit-text">
                  <h3>{s.titel}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="v2-bf-zeit-fuss">
            <p><Haken /> Dein Preis gilt, auch wenn wir erst 2027 starten.</p>
            <BuchenKnopf label="Erstgespräch buchen" />
          </div>
        </div>
      </section>

      {/* 6. FAQ – gleiche Klassen wie auf den Leistungsseiten. */}
      <section className="v2-faq" id="haeufige-fragen">
        <div className="wrap">
          <div className="v2-faq-kopf">
            <h2 className="v2-faq-h2">
              Häufige Fragen zum <span className="hl">Black-Friday-Angebot</span>
            </h2>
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

      {/* 7. Abschluss: noch einmal Uhr und Plätze. */}
      <section className="v2-bf-abschluss" id="anfrage">
        <div className="wrap">
          <div className="v2-bf-abschluss-box">
            <h2 className="v2-bf-h2">
              {PLAETZE} Plätze. <span className="hl">Vier Tage.</span>
            </h2>
            <p>
              Im kostenlosen Erstgespräch klären wir, ob das Paket zu dir passt. Wenn ja, sicherst
              du dir den Preis, auch wenn wir erst im neuen Jahr starten.
            </p>
            <BfCountdown start={START} ende={ENDE} />
            <div className="v2-bf-cta v2-bf-cta--mitte">
              <BuchenKnopf label="Platz sichern" />
              <Plaetze />
            </div>
          </div>
        </div>
      </section>

      <V2Footer
        sprungmarken={[
          { href: '#paket', text: 'Das Paket' },
          { href: '#haeufige-fragen', text: 'Häufige Fragen' },
          { href: '#anfrage', text: 'Platz sichern' },
        ]}
      />
    </div>
  )
}
