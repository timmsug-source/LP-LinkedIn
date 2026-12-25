import type { Metadata } from 'next'
import { AntwortChip, BeispielBanner, BeispielFuss, Faq, Haken, Sterne } from '@/components/beispiele/Bausteine'

/**
 * Beispiel 2: Onlineshop (fiktive Marke „Mahlgut“, Kaffeemühle).
 *
 * Produkt-Landingpage statt Shop-Startseite: Wer aus ChatGPT kommt, hat nach
 * einer Empfehlung gefragt und bekommt genau ein Produkt mit Preis, Belegen
 * und Kaufknopf. Das Produktbild ist eine SVG-Zeichnung als Platzhalter für
 * echte Fotos.
 */
export const metadata: Metadata = {
  title: 'Beispiel 2: Mahlgut M1 – Kaffeemühle für Einsteiger',
  description: 'Beispiel-Landingpage für ChatGPT Ads: Onlineshop. Fiktive Marke.',
}

const PUNKTE = [
  '40 Mahlstufen von Espresso bis French Press',
  'Kegelmahlwerk aus Edelstahl, leise und gleichmäßig',
  'Reinigen ohne Werkzeug in zwei Minuten',
]

const VERGLEICH = [
  { k: 'Mahlwerk', wir: 'Kegelmahlwerk', andere: 'Schlagwerk' },
  { k: 'Mahlstufen', wir: '40', andere: '3 bis 5' },
  { k: 'Lautstärke', wir: 'leise', andere: 'laut' },
  { k: 'Garantie', wir: '5 Jahre', andere: '2 Jahre' },
]

const BEWERTUNGEN = [
  { name: 'Jonas K.', text: 'Endlich schmeckt der Espresso wie im Café. Einstellen war in fünf Minuten erledigt.' },
  { name: 'Sabine T.', text: 'Leiser als erwartet und super für Filterkaffee. Für den Preis eine klare Empfehlung.' },
  { name: 'Murat A.', text: 'Mein erster Einstieg in frisch gemahlenen Kaffee. Bereue nichts.' },
]

const FAQ = [
  { q: 'Für welche Zubereitung eignet sich die M1?', a: 'Für alles von Espresso über Siebträger und Filter bis French Press. Die Skala zeigt dir die passende Stufe.' },
  { q: 'Wie schnell ist die Mühle bei mir?', a: 'Bestellungen bis 14 Uhr gehen am selben Tag raus, meist ist die Mühle am nächsten Werktag da.' },
  { q: 'Was, wenn sie mir nicht gefällt?', a: 'Du kannst sie 30 Tage lang zurückschicken, auch benutzt. Der Rückversand ist kostenlos.' },
]

function Kaufknopf({ klein = false }: { klein?: boolean }) {
  return (
    <a href="#kaufen" className={`lp2-knopf${klein ? ' lp2-knopf--klein' : ''}`}>
      In den Warenkorb
    </a>
  )
}

/* Produktzeichnung: Mühle mit Bohnenbehälter, Gehäuse und Auffangbehälter. */
function Muehle() {
  return (
    <svg className="lp2-muehle" viewBox="0 0 320 380" aria-hidden="true">
      <defs>
        <linearGradient id="lp2-koerper" x1="0" x2="1">
          <stop offset="0" stopColor="#2b211c" />
          <stop offset=".55" stopColor="#4a3a31" />
          <stop offset="1" stopColor="#231b17" />
        </linearGradient>
        <linearGradient id="lp2-glas" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity=".08" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="360" rx="120" ry="14" fill="#000" opacity=".12" />
      {/* Bohnenbehälter */}
      <path d="M95 30h130l-14 80H109z" fill="url(#lp2-glas)" stroke="#c9b8a6" strokeWidth="2" />
      {[[130, 70], [150, 82], [172, 68], [190, 86], [140, 95], [165, 98], [185, 100], [120, 92]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="8" ry="5.5" fill="#5b3a26" transform={`rotate(${i * 35} ${x} ${y})`} />
      ))}
      <rect x="88" y="22" width="144" height="12" rx="6" fill="#2b211c" />
      {/* Gehäuse */}
      <rect x="100" y="110" width="120" height="150" rx="14" fill="url(#lp2-koerper)" />
      <circle cx="160" cy="170" r="26" fill="#e9dfd3" />
      <circle cx="160" cy="170" r="18" fill="#2b211c" />
      <path d="M160 152v8" stroke="#e8743b" strokeWidth="4" strokeLinecap="round" />
      <rect x="132" y="222" width="56" height="10" rx="5" fill="#e8743b" />
      {/* Auffangbehälter */}
      <path d="M112 270h96l-8 76h-80z" fill="url(#lp2-glas)" stroke="#c9b8a6" strokeWidth="2" />
      <path d="M120 318h80l-4 26h-72z" fill="#6b4630" />
      <rect x="104" y="262" width="112" height="10" rx="5" fill="#2b211c" />
    </svg>
  )
}

export default function Beispiel2() {
  return (
    <div className="lp lp2">
      <BeispielBanner nr={2} />

      <p className="lp2-aktion">Kostenloser Versand ab 49 € · Lieferung in 1 bis 2 Werktagen</p>

      <header className="lp2-kopf">
        <span className="lp2-logo">mahlgut</span>
        <a href="#kaufen" className="lp2-kopf-korb" aria-label="Zum Warenkorb">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1.2 11H6.2zM9 8V6a3 3 0 0 1 6 0v2" /></svg>
        </a>
      </header>

      {/* Hero: Produkt, Preis, Kaufknopf */}
      <section className="lp2-hero" id="kaufen">
        <div className="lp2-bild">
          <span className="lp2-badge">Ideal für Einsteiger</span>
          <Muehle />
        </div>
        <div className="lp2-produkt">
          <AntwortChip frage="Welche Kaffeemühle lohnt sich für Einsteiger?" />
          <h1>Mahlgut M1</h1>
          <p className="lp2-unter">Die Kaffeemühle, mit der Einsteiger sofort besseren Kaffee machen.</p>
          <Sterne wert="4,9" text="aus 860 Bewertungen" />
          <p className="lp2-preis"><strong>129 €</strong><s>159 €</s><span>−19 %</span></p>
          <ul className="lp2-punkte">
            {PUNKTE.map((p) => <li key={p}><Haken />{p}</li>)}
          </ul>
          <div className="lp2-farben" aria-label="Farbe">
            <span className="an" style={{ background: '#2b211c' }} title="Espresso" />
            <span style={{ background: '#e9dfd3' }} title="Creme" />
            <span style={{ background: '#5f6b5a' }} title="Salbei" />
            <em>Farbe: Espresso</em>
          </div>
          <Kaufknopf />
          <ul className="lp2-vertrauen">
            <li>🚚 Versand am selben Tag</li>
            <li>↩︎ 30 Tage Rückgabe</li>
            <li>🛡 5 Jahre Garantie</li>
          </ul>
        </div>
      </section>

      {/* Vergleich */}
      <section className="lp2-sektion">
        <h2>Warum eine Kegelmühle?</h2>
        <p className="lp2-text">Günstige Mühlen zerschlagen die Bohnen. Ungleich große Stücke machen den Kaffee bitter und sauer zugleich.</p>
        <div className="lp2-vergleich">
          <div className="lp2-vergleich-kopf"><span /><strong>Mahlgut M1</strong><span>Typische Einsteigermühle</span></div>
          {VERGLEICH.map((v) => (
            <div key={v.k} className="lp2-vergleich-zeile">
              <span>{v.k}</span>
              <strong>{v.wir}</strong>
              <span>{v.andere}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Bewertungen */}
      <section className="lp2-sektion lp2-bewertungen">
        <h2>Das sagen Kaffee-Einsteiger</h2>
        <ul>
          {BEWERTUNGEN.map((b) => (
            <li key={b.name}>
              <span className="lp2-sterne" aria-hidden="true">★★★★★</span>
              <p>{b.text}</p>
              <strong>{b.name} <em>Bewertung im Shop</em></strong>
            </li>
          ))}
        </ul>
      </section>

      {/* Bundle */}
      <section className="lp2-sektion">
        <div className="lp2-bundle">
          <div>
            <span className="lp2-bundle-label">Starter-Set</span>
            <h2>Mühle + 500 g Bohnen + Dosierlöffel</h2>
            <p>Alles, was du für den ersten richtig guten Kaffee brauchst.</p>
          </div>
          <div className="lp2-bundle-preis">
            <p><strong>145 €</strong><s>174 €</s></p>
            <Kaufknopf />
          </div>
        </div>
      </section>

      <section className="lp2-sektion">
        <h2>Häufige Fragen</h2>
        <Faq fragen={FAQ} />
      </section>

      {/* Mitlaufende Kaufleiste */}
      <div className="lp-sticky lp2-sticky">
        <div><strong>Mahlgut M1</strong><span>129 € <s>159 €</s></span></div>
        <Kaufknopf klein />
      </div>

      <BeispielFuss marke="Mahlgut" />
    </div>
  )
}
