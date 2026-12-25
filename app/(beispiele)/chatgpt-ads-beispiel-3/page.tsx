import type { Metadata } from 'next'
import { AntwortChip, BeispielBanner, BeispielFuss, Faq } from '@/components/beispiele/Bausteine'
import Quiz from '@/components/beispiele/Quiz'

/**
 * Beispiel 3: B2B-Dienstleister (fiktive Marke „Belegklar“, Umstellung auf
 * E-Rechnung) als Quiz-Funnel im Stil von Perspective.
 *
 * Statt eines langen Formulars drei Fragen mit großen Antwortknöpfen, dann
 * ein persönliches Ergebnis und erst danach die Kontaktdaten. Darunter für
 * alle, die erst lesen wollen: das Problem (PDF gegen E-Rechnung), die
 * Fristen mit „Heute“-Markierung, der Ablauf, eine Vorschau des Fahrplans,
 * eine Kundenstimme und die FAQ.
 *
 * Fristen nach Wachstumschancengesetz: Empfang seit 1.1.2025 Pflicht,
 * Versand ab 1.1.2027 bei mehr als 800.000 € Vorjahresumsatz, ab 1.1.2028
 * für alle Unternehmen.
 */
export const metadata: Metadata = {
  title: 'Beispiel 3: Belegklar – E-Rechnung ohne Stress',
  description: 'Beispiel-Landingpage für ChatGPT Ads: B2B-Dienstleister mit Quiz. Fiktive Marke.',
}

/* Die Restzeit bis zur nächsten Frist wird täglich neu berechnet. */
export const revalidate = 86400

const NAECHSTE_FRIST = new Date('2027-01-01T00:00:00+01:00')

function monateBis(ziel: Date) {
  const jetzt = new Date()
  return Math.max(0, (ziel.getFullYear() - jetzt.getFullYear()) * 12 + ziel.getMonth() - jetzt.getMonth())
}

/* Position von „Heute“ auf dem Zeitstrahl. Die drei Fristen stehen über
   ihren Karten bei 0, 50 und 100 % – „Heute“ wird zwischen den beiden
   Fristen eingerechnet, zwischen denen es liegt. */
function heutePosition() {
  const t = (d: string) => new Date(d).getTime()
  const punkte = [
    { zeit: t('2025-01-01'), pos: 0 },
    { zeit: t('2027-01-01'), pos: 50 },
    { zeit: t('2028-01-01'), pos: 100 },
  ]
  const jetzt = Date.now()
  if (jetzt <= punkte[0].zeit) return 0
  for (let i = 1; i < punkte.length; i++) {
    const a = punkte[i - 1], b = punkte[i]
    if (jetzt <= b.zeit) return a.pos + ((jetzt - a.zeit) / (b.zeit - a.zeit)) * (b.pos - a.pos)
  }
  return 100
}

const FRISTEN = [
  { datum: '1. Jan. 2025', titel: 'Empfangen', text: 'Alle Unternehmen müssen E-Rechnungen annehmen können.', status: 'vorbei', pos: 0 },
  { datum: '1. Jan. 2027', titel: 'Versenden ab 800.000 €', text: 'Pflicht für Unternehmen mit mehr als 800.000 € Vorjahresumsatz.', status: 'bald', pos: 50 },
  { datum: '1. Jan. 2028', titel: 'Versenden für alle', text: 'Dann gilt die Pflicht für jedes Unternehmen.', status: '', pos: 100 },
]

const ABLAUF = [
  { titel: 'Quiz ausfüllen', text: 'Drei Fragen, 60 Sekunden. Ihr seht sofort eure Frist.', symbol: '✍️' },
  { titel: 'Fahrplan besprechen', text: '20 Minuten mit Anna: was zu tun ist, in welcher Reihenfolge, was es kostet.', symbol: '📞' },
  { titel: 'Umstellen', text: 'Wir richten ein, testen mit euren Kunden und sind da, bis die erste E-Rechnung raus ist.', symbol: '🚀' },
]

const FAHRPLAN = [
  { text: 'Frist und Pflichten für euer Unternehmen', fertig: true },
  { text: 'Check eurer Rechnungssoftware', fertig: true },
  { text: 'Format: XRechnung oder ZUGFeRD', fertig: true },
  { text: 'Testlauf mit euren 3 größten Kunden', fertig: false },
  { text: 'Kostenrahmen und Zeitplan', fertig: false },
]

const FAQ = [
  { q: 'Ist ein PDF per E-Mail keine E-Rechnung?', a: 'Nein. Eine E-Rechnung ist eine strukturierte Datei, etwa XRechnung oder ZUGFeRD, die eine Software automatisch lesen kann. Ein PDF reicht nur noch in der Übergangszeit.' },
  { q: 'Was kostet die Umstellung?', a: 'Das hängt von eurer Software und der Zahl der Rechnungen ab. Im Fahrplan steht eine Spanne, bevor ihr euch für irgendetwas entscheidet.' },
  { q: 'Müssen wir unsere Software wechseln?', a: 'Oft nicht. Viele Programme können E-Rechnungen schon, sie sind nur nicht eingerichtet. Das prüfen wir zuerst.' },
  { q: 'Was passiert, wenn wir die Frist verpassen?', a: 'Eure Kunden dürfen Rechnungen dann ablehnen, die nicht dem Format entsprechen. Das kostet vor allem Zeit und Liquidität, weil Zahlungen sich verzögern.' },
]

export default function Beispiel3() {
  const monate = monateBis(NAECHSTE_FRIST)
  const heute = heutePosition()

  return (
    <div className="lp lp3">
      <BeispielBanner nr={3} />

      <div className="lp3-buehne">
        <header className="lp3-kopf">
          <span className="lp3-logo"><b /> belegklar</span>
          <span className="lp3-kopf-info">Antwort in 1 Werktag</span>
        </header>

        {/* Hero und Quiz nebeneinander: Der Einstieg ist ein Tipp. */}
        <section className="lp3-hero" id="quiz">
          <div className="lp3-hero-text">
            <AntwortChip frage="Wer hilft uns bei der Umstellung auf E-Rechnung?" />
            <h1>
              E-Rechnung <mark>ohne Stress</mark>.
              <span>In 3 Fragen zu eurem Fahrplan.</span>
            </h1>
            <p>
              Findet in 60 Sekunden heraus, bis wann ihr umstellen müsst und was ihr dafür braucht.
              Kostenlos und ohne Verpflichtung.
            </p>
            {monate > 0 && (
              <div className="lp3-frist-hinweis">
                <strong>Noch {monate} {monate === 1 ? 'Monat' : 'Monate'}</strong>
                <span>bis zur Versandpflicht für Unternehmen ab 800.000 € Umsatz</span>
              </div>
            )}
            <div className="lp3-beleg">
              <span className="lp3-avatare" aria-hidden="true">
                <i>TR</i><i>SM</i><i>JK</i><i>+</i>
              </span>
              <span><strong>320+ Unternehmen</strong> haben mit uns umgestellt <em>★★★★★ 4,9</em></span>
            </div>
          </div>
          <Quiz />
        </section>
      </div>

      {/* Problem: PDF gegen E-Rechnung, als zwei Dateien nebeneinander. */}
      <section className="lp3-sektion lp3-problem">
        <div className="lp3-sektion-kopf">
          <span className="lp3-label">Das Problem</span>
          <h2>Ein PDF ist keine E-Rechnung mehr.</h2>
          <p>Viele denken, eine Rechnung per E-Mail reicht. Gefordert ist aber eine Datei, die Software automatisch lesen kann.</p>
        </div>
        <div className="lp3-dateien">
          <div className="lp3-datei lp3-datei--pdf">
            <span className="lp3-datei-typ">PDF</span>
            <div className="lp3-datei-blatt" aria-hidden="true">
              <b /><i /><i /><i className="kurz" /><span className="lp3-datei-tabelle"><i /><i /><i /></span>
            </div>
            <strong>rechnung_0815.pdf</strong>
            <p>Für Menschen lesbar, für Software nur ein Bild.</p>
            <span className="lp3-datei-urteil nein">✕ reicht ab 2027 nicht</span>
          </div>
          <span className="lp3-dateien-pfeil" aria-hidden="true">→</span>
          <div className="lp3-datei lp3-datei--xml">
            <span className="lp3-datei-typ">XRechnung</span>
            <pre className="lp3-datei-code" aria-hidden="true">{`<Invoice>
  <ID>2026-0815</ID>
  <IssueDate>2026-10-27</IssueDate>
  <PayableAmount>
    1.428,00 EUR
  </PayableAmount>
</Invoice>`}</pre>
            <strong>rechnung_0815.xml</strong>
            <p>Strukturierte Daten, die Buchhaltung liest sie automatisch.</p>
            <span className="lp3-datei-urteil ja">✓ gesetzeskonform</span>
          </div>
        </div>
      </section>

      {/* Fristen auf einem Zeitstrahl mit „Heute“-Markierung. */}
      <section className="lp3-sektion">
        <div className="lp3-sektion-kopf">
          <span className="lp3-label">Die Fristen</span>
          <h2>Wo ihr heute steht</h2>
        </div>
        <div className="lp3-zeitstrahl">
          <div className="lp3-zeitstrahl-linie" aria-hidden="true">
            <i style={{ width: `${heute}%` }} />
            <span className="lp3-heute" style={{ left: `${heute}%` }}>Heute</span>
            {FRISTEN.map((f) => <b key={f.datum} className={f.status} style={{ left: `${f.pos}%` }} />)}
          </div>
          <ol className="lp3-fristen">
            {FRISTEN.map((f) => (
              <li key={f.datum} className={f.status}>
                <span className="lp3-fristen-datum">{f.datum}</span>
                <strong>{f.titel}</strong>
                <p>{f.text}</p>
                {f.status === 'vorbei' && <em>gilt schon</em>}
                {f.status === 'bald' && <em>nächste Frist</em>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ablauf in drei Schritten */}
      <section className="lp3-sektion">
        <div className="lp3-sektion-kopf">
          <span className="lp3-label">So läuft’s</span>
          <h2>Vom Quiz zur ersten E-Rechnung</h2>
        </div>
        <ol className="lp3-ablauf">
          {ABLAUF.map((a, i) => (
            <li key={a.titel}>
              <span className="lp3-ablauf-symbol" aria-hidden="true">{a.symbol}</span>
              <span className="lp3-ablauf-nr">Schritt {i + 1}</span>
              <h3>{a.titel}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Was ihr bekommt: Vorschau des Fahrplans als Dokument. */}
      <section className="lp3-sektion lp3-fahrplan">
        <div className="lp3-fahrplan-text">
          <span className="lp3-label">Was ihr bekommt</span>
          <h2>Euer Fahrplan, auf eine Seite gebracht</h2>
          <p>
            Kein 40-seitiges Gutachten, sondern eine klare Liste: was zu tun ist, in welcher
            Reihenfolge und was es kostet. Danach entscheidet ihr, ob ihr selbst umstellt oder mit
            uns.
          </p>
          <a href="#quiz" className="lp3-knopf">Fahrplan holen</a>
        </div>
        <div className="lp3-dokument" aria-hidden="true">
          <div className="lp3-dokument-kopf">
            <span className="lp3-logo lp3-logo--klein"><b /> belegklar</span>
            <span>Fahrplan E-Rechnung</span>
          </div>
          <strong>Muster GmbH</strong>
          <span className="lp3-dokument-frist">Frist: 1. Januar 2027</span>
          <ul>
            {FAHRPLAN.map((f) => (
              <li key={f.text} className={f.fertig ? 'fertig' : undefined}>
                <span />{f.text}
              </li>
            ))}
          </ul>
          <div className="lp3-dokument-fuss"><i /><i /></div>
        </div>
      </section>

      {/* Kundenstimme mit Zahlen daneben */}
      <section className="lp3-sektion lp3-stimme">
        <figure>
          <span className="lp3-stimme-zeichen" aria-hidden="true">“</span>
          <blockquote>Wir dachten, wir brauchen ein neues ERP. Am Ende war es eine Einstellung und ein Testlauf mit unseren drei größten Kunden.</blockquote>
          <figcaption>
            <span className="lp3-stimme-bild" aria-hidden="true">TR</span>
            <span><strong>Thomas R.</strong> Geschäftsführer, Maschinenbau, 45 Mitarbeiter</span>
          </figcaption>
        </figure>
        <ul className="lp3-zahlen">
          <li><strong>320+</strong><span>Unternehmen umgestellt</span></li>
          <li><strong>6 Wochen</strong><span>im Schnitt bis zur ersten E-Rechnung</span></li>
          <li><strong>0 €</strong><span>für Fahrplan und Erstgespräch</span></li>
        </ul>
      </section>

      {/* FAQ zweispaltig */}
      <section className="lp3-sektion lp3-faq">
        <div className="lp3-sektion-kopf lp3-sektion-kopf--links">
          <span className="lp3-label">Fragen</span>
          <h2>Was Geschäftsführer uns am häufigsten fragen</h2>
          <p>Noch etwas offen? Anna beantwortet es im Erstgespräch.</p>
        </div>
        <Faq fragen={FAQ} />
      </section>

      {/* Abschluss */}
      <section className="lp3-abschluss">
        <div>
          <h2>Bereit für eure Frist?</h2>
          <p>Drei Fragen, 60 Sekunden, ein klarer Fahrplan.</p>
        </div>
        <a href="#quiz" className="lp3-knopf lp3-knopf--hell">Quiz starten</a>
      </section>

      <div className="lp-sticky lp3-sticky">
        <a href="#quiz" className="lp3-knopf">Quiz starten · 60 Sek.</a>
      </div>

      <BeispielFuss marke="Belegklar" />
    </div>
  )
}
