import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { BASIS, KARLO_SEITE, KATEGORIE, RAND_CM, markeAufWand, type Bild, type Frage } from './daten'

/* Wiederkehrende Bausteine des Beispiel-Shops „Katzenmaß“. */

/** CSS-Variablen für die maßstäblichen Bilder (siehe katzenmass.css). */
export const cssVars = (vars: Record<`--${string}`, string | number>) => vars as CSSProperties

export function Hinweisleiste() {
  return (
    <p className="km-hinweisleiste">
      Beispiel-Shop von <a href="/">Timm Schurig</a>: Produkte ausgedacht, Bilder 3D-Renderings, kein Verkauf
    </p>
  )
}

export function KorbSymbol({ anzahl = 0 }: { anzahl?: number }) {
  return (
    <span role="img" aria-label={anzahl ? `Warenkorb, ${anzahl} Artikel` : 'Warenkorb, leer'} className="km-korb">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16l-1.5 12h-13zM8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" /></svg>
      {anzahl > 0 && <span className="km-korb-zahl">{anzahl}</span>}
    </span>
  )
}

const MENUE = [
  { lang: 'Kratzbäume', ziel: KATEGORIE },
  { lang: 'Katzentoiletten', ziel: `${BASIS}#bereiche` },
  { lang: 'Näpfe & Trinkbrunnen', kurz: 'Näpfe & Brunnen', ziel: `${BASIS}#bereiche` },
  { lang: 'Schlafplätze', ziel: `${BASIS}#bereiche` },
  { lang: 'Spielzeug', ziel: `${BASIS}#bereiche` },
  { lang: 'Transportboxen', kurz: 'Transport', ziel: `${BASIS}#bereiche` },
  { lang: 'Ratgeber', ziel: `${BASIS}#ratgeber` },
]

/**
 * Kopfzeile. `bereich` unterstreicht „Kratzbäume“ auf Kategorie- und
 * Produktseite, `korb` ersetzt dort das leere Warenkorb-Symbol.
 */
export function Kopf({ bereich, korb }: { bereich?: 'kategorie' | 'produkt'; korb?: ReactNode }) {
  return (
    <header className="km-kopf">
      <div className="km-kopf-innen">
        <details className="km-menue">
          <summary aria-label="Menü öffnen">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          </summary>
          <nav aria-label="Menü">
            {MENUE.map((m) => <Link key={m.lang} href={m.ziel}>{m.lang}</Link>)}
          </nav>
        </details>
        <Link href={BASIS} aria-label="Katzenmaß, zur Startseite" className="km-logo">
          <svg width="174" height="13" viewBox="0 0 174 13" fill="none" stroke="#f0892b" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M2 11.5 L7 2 L17 11.5 H156 L166 2 L171 11.5" /></svg>
          <span>Katzenmaß</span>
        </Link>
        <nav className="km-nav" aria-label="Hauptmenü">
          {MENUE.map((m, i) => (
            <Link
              key={m.lang}
              href={m.ziel}
              className={bereich && i === 0 ? 'km-aktiv' : undefined}
              aria-current={bereich === 'kategorie' && i === 0 ? 'page' : undefined}
            >
              {m.kurz ?? m.lang}
            </Link>
          ))}
        </nav>
        {korb ?? <KorbSymbol />}
      </div>
    </header>
  )
}

export function Fuss() {
  return (
    <footer className="km-fuss">
      <div className="km-fuss-spalten">
        <div>
          <p className="km-fuss-titel">Seiten in diesem Beispiel</p>
          <div className="km-fuss-links">
            <Link href={BASIS}>Startseite</Link>
            <Link href={KATEGORIE}>Kratzbaum für große Katzen</Link>
            <Link href={KARLO_SEITE}>Kratzbaum Karlo</Link>
          </div>
        </div>
        <div>
          <p className="km-fuss-titel">Über dieses Beispiel</p>
          <p className="km-fuss-text">Den Shop Katzenmaß gibt es nicht. Ich zeige daran, wie ich SEO, GEO und KI für einen kleinen Shop angehen würde.</p>
        </div>
        <div>
          <p className="km-fuss-titel">Timm Schurig</p>
          <div className="km-fuss-links">
            <a href="/">Zu meiner Website</a>
            <a href="/impressum">Impressum</a>
            <a href="/datenschutz">Datenschutz</a>
          </div>
        </div>
      </div>
      <p className="km-fuss-schluss">Alle Produkte, Maße und Preise sind ausgedacht. Die Bilder sind 3D-Renderings.</p>
    </footer>
  )
}

const KATZE_PFAD =
  'M-6.8 -33.5 C-9.4 -35.4 -10 -38.4 -9.3 -41.4 C-9.2 -44 -9 -46.4 -8.4 -48.2 C-6.6 -47.2 -5.2 -46 -4 -44.6 C-1.6 -45.3 1.6 -45.3 4 -44.6 C5.2 -46 6.6 -47.2 8.4 -48.2 C9 -46.4 9.2 -44 9.3 -41.4 C10 -38.4 9.4 -35.4 6.8 -33.5M-6.8 -33.5 C-8.6 -30.4 -10.4 -26.6 -11.6 -22 C-13.6 -16.8 -15 -11.4 -14.4 -6.6 C-14 -2.6 -11.6 -.4 -7.6 -.2 C-3 .1 4 .1 8.4 -.3M6.8 -33.5 C8.6 -30.4 10.4 -26.6 11.6 -22 C13.6 -16.8 14.9 -10.4 14 -4.6M14 -4.6 C19 -5.6 24.4 -4.4 26.2 -2 C27.6 .2 25.6 .6 22 .4 L8.4 -.3'

/**
 * Die gezeichnete Katze. Mit `cm` steht sie maßstäblich neben einem Baum,
 * mit `skala` auf einer Bodenlinie (Gewichtsklassen der Startseite).
 */
export function Katze({ cm, skala, strich = 1 }: { cm?: number; skala?: number; strich?: number }) {
  const linie = { fill: 'none', stroke: '#ffffff', strokeWidth: strich, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const
  if (skala) {
    return (
      <svg viewBox="-30 -62 60 66" {...linie}>
        <path d="M-60 .5H60" strokeWidth=".7" />
        <g transform={`scale(${skala})`}><path d={KATZE_PFAD} /></g>
      </svg>
    )
  }
  return (
    <svg viewBox="-16 -50 44 51" preserveAspectRatio="xMinYMax meet" className="km-katze" style={cssVars({ '--cm': cm ?? 0 })} {...linie}>
      <path d={KATZE_PFAD} />
    </svg>
  )
}

/**
 * Produktkarte: ein Baum vor der Wand, darunter die Angaben. `raum` ist die
 * Höhe des gezeigten Raums in cm. Die Bildhöhe folgt allein aus der Baumhöhe –
 * nie vereinheitlichen oder beschneiden, sonst stimmt der Maßstab nicht mehr.
 */
export function Produktkarte({ raum, hoehe, bild, alt, x = '50%', katze = 0, sofort = false, children }: {
  raum: number
  hoehe: number
  bild: Bild
  alt: string
  x?: string
  katze?: number
  sofort?: boolean
  children: ReactNode
}) {
  return (
    <article className="km-karte">
      <div className="km-karte-buehne" style={cssVars({ '--raum': raum, '--hoehe': hoehe, '--bild': hoehe + RAND_CM, '--x': x })}>
        {katze > 0 && <Katze cm={katze} />}
        <span className={markeAufWand(hoehe) ? 'km-marke km-marke-hell' : 'km-marke'}>{hoehe}&nbsp;cm</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bild.src} width={bild.breite} height={bild.hoehe} alt={alt} loading={sofort ? 'eager' : 'lazy'} />
      </div>
      <div className="km-karte-info">{children}</div>
    </article>
  )
}

export function Fragen({ fragen }: { fragen: Frage[] }) {
  return (
    <div className="km-fragen">
      {fragen.map((f, i) => (
        <details key={f.frage} open={i === 0}>
          <summary>{f.frage}</summary>
          <p>{f.antwort}</p>
        </details>
      ))}
    </div>
  )
}
