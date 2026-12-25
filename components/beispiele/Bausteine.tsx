import Link from 'next/link'

/**
 * Gemeinsame Bausteine der Beispiel-Landingpages (/chatgpt-ads-beispiel-…).
 * Stile in app/(beispiele)/beispiele.css.
 */

/** Leiste ganz oben: macht klar, dass Marke, Zahlen und Stimmen erfunden sind. */
export function BeispielBanner({ nr }: { nr: number }) {
  return (
    <div className="lp-banner">
      <span>
        <strong>Beispiel {nr} von 3</strong>
        <span className="lp-banner-lang"> · Landingpage-Vorlage für ChatGPT Ads. Marke, Zahlen und Stimmen sind erfunden.</span>
        <span className="lp-banner-kurz"> · fiktive Marke</span>
      </span>
      <Link href="/chatgpt-ads#beispiele">← Zurück<span className="lp-banner-lang"> zu ChatGPT Ads</span></Link>
    </div>
  )
}

/** Hinweis im Hero: Die Seite beantwortet die Frage aus dem Chat. */
export function AntwortChip({ frage }: { frage: string }) {
  return (
    <p className="lp-chip">
      <span className="lp-chip-punkt" aria-hidden="true" />
      <span className="lp-chip-label">Deine Frage in ChatGPT:</span>
      <em>„{frage}“</em>
    </p>
  )
}

export function Sterne({ wert, text }: { wert: string; text: string }) {
  return (
    <p className="lp-sterne">
      <span aria-hidden="true">★★★★★</span>
      <strong>{wert}</strong> {text}
    </p>
  )
}

export function Faq({ fragen }: { fragen: { q: string; a: string }[] }) {
  return (
    <div className="lp-faq">
      {fragen.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Fuß der Beispielseite – bei echten Seiten Impressum und Datenschutz des Kunden. */
export function BeispielFuss({ marke }: { marke: string }) {
  return (
    <footer className="lp-fuss">
      <span>© 2026 {marke} (fiktiv)</span>
      <span>Impressum · Datenschutz</span>
      <Link href="/chatgpt-ads">Gebaut von Timm Schurig</Link>
    </footer>
  )
}

export function Haken() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
  )
}
