import { BUCHUNG_URL } from '@/components/BuchenKnopf'

/* Ablauf in vier Schritten, vom Shop-Check bis zur laufenden Betreuung.
   Zeitangaben wie auf /preise: erster Monat = Audit, Struktur, Technik;
   SEO wirkt nach 3 bis 6 Monaten. */

const SCHRITTE = [
  {
    zeit: '30 Minuten',
    titel: 'Kostenloser Shop-Check',
    text: 'Wir schauen gemeinsam auf deinen Shop. Du erfährst, wo die größten Hebel liegen und ob eine Betreuung für dich passt.',
    punkte: ['Per Google Meet', 'Unverbindlich'],
  },
  {
    zeit: 'Erster Monat',
    titel: 'Audit und Strategie',
    text: 'Ich prüfe Technik, Kategorien und Produktdaten, recherchiere Suchbegriffe und schaue mir deine Wettbewerber an. Daraus entsteht ein Plan mit klaren Prioritäten.',
    punkte: ['Technik-Audit', 'Keyword-Recherche', 'Fahrplan'],
  },
  {
    zeit: 'Laufend',
    titel: 'Umsetzung im Shop',
    text: 'Ich arbeite den Plan ab: Fehler beheben, Kategorien und Produktseiten verbessern, strukturierte Daten ergänzen, neue Inhalte veröffentlichen.',
    punkte: ['Technik', 'Inhalte', 'GEO'],
  },
  {
    zeit: 'Jeden Monat',
    titel: 'Bericht und nächste Schritte',
    text: 'Du bekommst klare Zahlen zu Sichtbarkeit, Klicks und KI-Erwähnungen. Wir besprechen, was gewirkt hat und was als Nächstes kommt.',
    punkte: ['Monatsbericht', 'Planung'],
  },
]

export default function Ablauf() {
  return (
    <section className="sp-ablauf" id="ablauf" aria-labelledby="sp-ablauf-titel">
      <div className="sp-wrap">
        <div className="sp-kopf">
          <h2 id="sp-ablauf-titel" className="sp-h2">
            So läuft die Zusammenarbeit <span className="sp-gruen sp-nobr">ab.</span>
          </h2>
          <p className="sp-kopf-sub">
            Vom ersten Gespräch bis zum Monatsbericht. Du weißt in jedem Schritt, woran ich arbeite und warum.
          </p>
        </div>

        <ol className="sp-ablauf-liste">
          {SCHRITTE.map((s, i) => (
            <li key={s.titel} className="sp-ablauf-schritt">
              <span className="sp-ablauf-nr" aria-hidden="true">{i + 1}</span>
              <div className="sp-ablauf-karte">
                <p className="sp-ablauf-zeit">{s.zeit}</p>
                <h3>{s.titel}</h3>
                <p className="sp-ablauf-text">{s.text}</p>
                <ul className="sp-ablauf-chips">
                  {s.punkte.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="sp-ablauf-fuss">
          <p>
            <strong>Wann wirkt es?</strong> Erste Bewegungen siehst du oft nach wenigen Wochen, spürbar mehr Besucher
            und Bestellungen meist nach 3 bis 6 Monaten. Deshalb startet die Betreuung mit 6 Monaten, danach ist sie
            monatlich kündbar.
          </p>
          <a href={BUCHUNG_URL} className="sp-knopf sp-knopf--primaer" target="_blank" rel="noopener noreferrer">
            Mit dem Shop-Check starten
          </a>
        </div>
      </div>
    </section>
  )
}
