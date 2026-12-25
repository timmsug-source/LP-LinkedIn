import type { Metadata } from 'next'
import { AntwortChip, BeispielBanner, BeispielFuss, Faq, Haken, Sterne } from '@/components/beispiele/Bausteine'

/**
 * Beispiel 1: Software (fiktive Marke „Stundenwerk“, Zeiterfassung).
 *
 * Aufbau einer SaaS-Landingpage für Klicks aus ChatGPT: Der Hero beantwortet
 * die Frage aus dem Chat, darunter das Produkt, Belege, drei Vorteile, drei
 * Schritte, Preis, FAQ und ein Abschluss. Ein Ziel: Test starten.
 */
export const metadata: Metadata = {
  title: 'Beispiel 1: Stundenwerk – Zeiterfassung fürs Team',
  description: 'Beispiel-Landingpage für ChatGPT Ads: Software. Fiktive Marke.',
}

const VORTEILE = [
  { titel: 'Ein Klick statt Stundenzettel', text: 'Timer starten, Projekt wählen, fertig. Auch am Handy und offline.' },
  { titel: 'Rechtssicher dokumentiert', text: 'Arbeitszeiten nach den Vorgaben zur Zeiterfassung, revisionssicher gespeichert.' },
  { titel: 'Abrechnen auf Knopfdruck', text: 'Stunden je Kunde und Projekt als Rechnung oder Export für DATEV.' },
]

const SCHRITTE = [
  { titel: 'Konto anlegen', text: 'Mit E-Mail, ohne Kreditkarte. Dauert eine Minute.' },
  { titel: 'Team einladen', text: 'Link verschicken, jeder ist sofort startklar.' },
  { titel: 'Zeiten erfassen', text: 'Am Rechner, im Browser oder in der App.' },
]

const FAQ = [
  { q: 'Was passiert nach den 14 Tagen?', a: 'Nichts, solange du kein Abo abschließt. Das Testkonto endet automatisch, ohne Kündigung.' },
  { q: 'Wo liegen unsere Daten?', a: 'Auf Servern in Deutschland. Einen Vertrag zur Auftragsverarbeitung bekommst du direkt im Konto.' },
  { q: 'Klappt das auch für Teams im Außendienst?', a: 'Ja. Die App erfasst Zeiten auch ohne Netz und gleicht sie ab, sobald wieder Empfang da ist.' },
  { q: 'Können wir bestehende Zeiten übernehmen?', a: 'Ja, per Import aus Excel oder CSV. Wir helfen beim ersten Import kostenlos.' },
]

function Knopf({ text = '14 Tage kostenlos testen' }: { text?: string }) {
  return (
    <a href="#start" className="lp1-knopf">
      {text}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
    </a>
  )
}

/* Produktansicht in CSS: laufender Timer und Wochenübersicht. */
function AppAnsicht() {
  const tage = [
    { t: 'Mo', h: 82 }, { t: 'Di', h: 64 }, { t: 'Mi', h: 92 }, { t: 'Do', h: 71 }, { t: 'Fr', h: 48 },
  ]
  return (
    <div className="lp1-app" aria-hidden="true">
      <div className="lp1-app-leiste"><i /><i /><i /><span>stundenwerk.app</span></div>
      <div className="lp1-app-inhalt">
        <div className="lp1-timer">
          <div>
            <span className="lp1-timer-projekt">Website-Relaunch · Kunde Müller</span>
            <strong>02:47:13</strong>
          </div>
          <span className="lp1-timer-stopp">Stopp</span>
        </div>
        <div className="lp1-woche">
          <div className="lp1-woche-kopf"><strong>Diese Woche</strong><span>36,5 h</span></div>
          <div className="lp1-balken">
            {tage.map((d) => (
              <div key={d.t}>
                <i style={{ height: `${d.h}%` }} />
                <span>{d.t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lp1-eintraege">
          <p><span className="farbe a" />Kundentermin<em>1:30</em></p>
          <p><span className="farbe b" />Konzept<em>3:15</em></p>
          <p><span className="farbe c" />Abstimmung Team<em>0:45</em></p>
        </div>
      </div>
    </div>
  )
}

export default function Beispiel1() {
  return (
    <div className="lp lp1">
      <BeispielBanner nr={1} />

      <header className="lp1-kopf">
        <span className="lp1-logo"><b>S</b>Stundenwerk</span>
        <a href="#start" className="lp1-kopf-knopf">Kostenlos testen</a>
      </header>

      {/* Hero: Antwort auf die Frage aus dem Chat, ein Knopf. */}
      <section className="lp1-hero">
        <div className="lp1-hero-text">
          <AntwortChip frage="Welches Tool eignet sich für Zeiterfassung im Team?" />
          <h1>Zeiterfassung, die dein Team <span>wirklich nutzt</span>.</h1>
          <p className="lp1-sub">
            Ein Klick zum Starten, rechtssicher dokumentiert und in Minuten abgerechnet. Für Teams
            von 2 bis 200 Leuten.
          </p>
          <div className="lp1-cta">
            <Knopf />
            <span>Keine Kreditkarte · endet automatisch</span>
          </div>
          <Sterne wert="4,8" text="aus 1.240 Bewertungen" />
        </div>
        <AppAnsicht />
      </section>

      {/* Belege */}
      <section className="lp1-logos">
        <p>Über 2.000 Teams erfassen ihre Zeit mit Stundenwerk</p>
        <ul>
          <li>Agentur Nord</li><li>Kanzlei Berg</li><li>Bauplan GmbH</li><li>Pixelhaus</li><li>Medienwerk</li>
        </ul>
      </section>

      {/* Vorteile */}
      <section className="lp1-sektion">
        <h2>Warum Teams wechseln</h2>
        <ul className="lp1-vorteile">
          {VORTEILE.map((v, i) => (
            <li key={v.titel}>
              <span className="lp1-nr">{String(i + 1).padStart(2, '0')}</span>
              <h3>{v.titel}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Stimme */}
      <section className="lp1-stimme">
        <blockquote>
          „Vorher haben wir freitags Stunden zusammengesucht. Jetzt ist die Abrechnung in zehn
          Minuten erledigt, und keiner vergisst mehr seine Zeiten.“
        </blockquote>
        <p><span className="lp1-avatar">LM</span><strong>Lena M.</strong> Inhaberin einer Agentur mit 14 Leuten</p>
      </section>

      {/* So geht's */}
      <section className="lp1-sektion">
        <h2>In drei Minuten startklar</h2>
        <ol className="lp1-schritte">
          {SCHRITTE.map((s, i) => (
            <li key={s.titel}>
              <span>{i + 1}</span>
              <div><h3>{s.titel}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      {/* Preis */}
      <section className="lp1-sektion" id="preis">
        <h2>Ein Preis, alles drin</h2>
        <div className="lp1-preis">
          <p className="lp1-preis-wert"><strong>4 €</strong> pro Person und Monat</p>
          <ul>
            {['Unbegrenzte Projekte und Kunden', 'App für iOS und Android', 'DATEV- und Excel-Export', 'Server in Deutschland'].map((p) => (
              <li key={p}><Haken />{p}</li>
            ))}
          </ul>
          <Knopf />
        </div>
      </section>

      <section className="lp1-sektion">
        <h2>Häufige Fragen</h2>
        <Faq fragen={FAQ} />
      </section>

      {/* Abschluss */}
      <section className="lp1-abschluss" id="start">
        <h2>Starte heute, rechne Freitag ab.</h2>
        <p>14 Tage kostenlos, ohne Kreditkarte. Endet automatisch.</p>
        <form className="lp1-form" action="#start">
          <label className="lp-sr" htmlFor="lp1-mail">E-Mail-Adresse</label>
          <input id="lp1-mail" type="email" placeholder="deine@firma.de" required />
          <button type="button">Test starten</button>
        </form>
        <p className="lp1-klein">Beispiel-Formular: Hier wird nichts gesendet.</p>
      </section>

      {/* Mitlaufender Knopf auf dem Handy */}
      <div className="lp-sticky lp1-sticky"><Knopf /></div>

      <BeispielFuss marke="Stundenwerk" />
    </div>
  )
}
