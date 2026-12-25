import { BUCHUNG_URL } from '@/components/BuchenKnopf'

/* Problem-Sektion der Shopify-Seite. Jede Karte zeigt ein nachgestelltes
   Beispiel aus einem Shop (fiktiver Shop „Feldspur“, fiktive Mitbewerber).
   Die Mockups sind reines HTML/CSS, für Screenreader gibt es eine kurze
   Beschreibung per aria-label. */

function Leiste({ url }: { url: string }) {
  return (
    <div className="sp-mock-leiste" aria-hidden="true">
      <span className="sp-mock-punkte"><i /><i /><i /></span>
      <span className="sp-mock-url">{url}</span>
    </div>
  )
}

function Sterne({ leer = false }: { leer?: boolean }) {
  return (
    <span className={leer ? 'sp-sterne sp-sterne--leer' : 'sp-sterne'} aria-hidden="true">
      ★★★★★
    </span>
  )
}

/* 1 · Collection ohne Inhalt */
function MockKategorie() {
  return (
    <div className="sp-mock" role="img" aria-label="Nachgestellte Kategorieseite: nur Überschrift „Halsbänder“ und ein Produktraster, kein Text">
      <Leiste url="feldspur-shop.de/collections/halsbaender" />
      <div className="sp-mock-inhalt" aria-hidden="true">
        <div className="sp-kat-kopf">
          <b>Halsbänder</b>
          <span className="sp-markiert sp-kat-leer" />
          <span className="sp-hinweis sp-hinweis--oben">Kein Text, kein Suchbegriff</span>
        </div>
        <div className="sp-kat-raster">
          {['Classic', 'Sport', 'Welpe', 'Breit'].map((n) => (
            <div key={n} className="sp-kat-produkt">
              <span className="sp-kat-bild" />
              <span className="sp-zeile sp-zeile--70" />
              <span className="sp-zeile sp-zeile--40" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* 2 · Ein Produkt, mehrere URLs */
function MockUrls() {
  const urls = [
    '/products/lederhalsband-classic',
    '/collections/halsbaender/products/lederhalsband-classic',
    '/collections/neu/products/lederhalsband-classic',
    '/products/lederhalsband-classic?variant=4471…',
  ]
  return (
    <div className="sp-mock" role="img" aria-label="Nachgestellte Liste: dasselbe Produkt ist unter vier verschiedenen Adressen erreichbar">
      <Leiste url="Seiten-Indexierung · Duplikate" />
      <div className="sp-mock-inhalt" aria-hidden="true">
        <p className="sp-url-titel">Lederhalsband Classic</p>
        <ul className="sp-url-liste">
          {urls.map((u, i) => (
            <li key={u} className={i === 0 ? 'sp-url sp-url--ok' : 'sp-url'}>
              <span className="sp-url-punkt" />
              <span className="sp-url-text">feldspur-shop.de{u}</span>
            </li>
          ))}
        </ul>
        <span className="sp-hinweis sp-hinweis--rechts">4 URLs, 1 Produkt</span>
      </div>
    </div>
  )
}

/* 3 · Suchergebnis ohne Sterne */
function MockSuche() {
  return (
    <div className="sp-mock" role="img" aria-label="Nachgestelltes Suchergebnis: Mitbewerber mit Sternen, Preis und Verfügbarkeit, der eigene Shop nur mit grauem Text">
      <div className="sp-mock-inhalt" aria-hidden="true">
        <div className="sp-suche-feld">lederhalsband hund kaufen</div>
        <div className="sp-treffer">
          <span className="sp-treffer-url">bellhaus-shop.de › halsbaender</span>
          <span className="sp-treffer-titel">Lederhalsbänder für Hunde | Bellhaus</span>
          <span className="sp-treffer-meta"><Sterne /> 4,7 (212) · 34,90 € · Auf Lager</span>
        </div>
        <div className="sp-treffer sp-treffer--eigen">
          <span className="sp-treffer-url">feldspur-shop.de › products › lederhalsband-classic</span>
          <span className="sp-treffer-titel">Lederhalsband Classic – Feldspur</span>
          <span className="sp-treffer-text">Lederhalsband Classic. Material: Leder. Farbe: Braun …</span>
          <span className="sp-markiert sp-treffer-rahmen" />
          <span className="sp-hinweis sp-hinweis--unten">Keine Sterne, kein Preis</span>
        </div>
      </div>
    </div>
  )
}

/* 4 · KI nennt andere Shops */
function MockKi() {
  return (
    <div className="sp-mock" role="img" aria-label="Nachgestellter KI-Chat: Die Antwort empfiehlt drei andere Shops, der eigene Shop wird nicht genannt">
      <div className="sp-mock-inhalt sp-ki" aria-hidden="true">
        <span className="sp-ki-frage">Wo kaufe ich ein gutes Lederhalsband für Hundesport?</span>
        <div className="sp-ki-antwort">
          <span>Gute Adressen für robuste Lederhalsbänder sind:</span>
          <ol>
            <li><b>Bellhaus</b>, breite Modelle mit Polsterung</li>
            <li><b>Waldpfote</b>, handgenäht, viele Größen</li>
            <li><b>Spurwerk</b>, speziell für Hundesport</li>
          </ol>
        </div>
        <span className="sp-hinweis sp-hinweis--unten">Dein Shop: nicht genannt</span>
      </div>
    </div>
  )
}

/* 5 · Produktseite, die nicht überzeugt */
function MockProdukt() {
  return (
    <div className="sp-mock" role="img" aria-label="Nachgestellte Produktseite: kopierter Herstellertext, keine Bewertungen, keine Lieferinfo">
      <Leiste url="feldspur-shop.de/products/lederhalsband-classic" />
      <div className="sp-mock-inhalt sp-pdp" aria-hidden="true">
        <span className="sp-pdp-bild" />
        <div className="sp-pdp-info">
          <b>Lederhalsband Classic</b>
          <span className="sp-pdp-bew"><Sterne leer /> 0 Bewertungen</span>
          <b className="sp-pdp-preis">39,90 €</b>
          <span className="sp-pdp-text">
            Material: Leder. Farbe: Braun. Hochwertige Qualität. Größe: M.
            <span className="sp-markiert sp-pdp-rahmen" />
          </span>
          <span className="sp-pdp-knopf">In den Warenkorb</span>
        </div>
        <span className="sp-hinweis sp-hinweis--rechts">Herstellertext, keine Bewertungen</span>
      </div>
    </div>
  )
}

/* 6 · Ohne KI: alles von Hand */
function MockPostfach() {
  const mails = [
    ['Wo ist meine Bestellung?', '#1042'],
    ['Passt Größe M bei einem Labrador?', ''],
    ['Wo ist meine Bestellung?', '#1039'],
    ['Ist das Leder wasserfest?', ''],
    ['Wann wird geliefert?', '#1045'],
  ]
  return (
    <div className="sp-mock" role="img" aria-label="Nachgestelltes Postfach: viele gleiche Kundenfragen, die einzeln von Hand beantwortet werden">
      <Leiste url="Posteingang · Kundenservice" />
      <div className="sp-mock-inhalt" aria-hidden="true">
        <ul className="sp-mails">
          {mails.map(([betreff, nr], i) => (
            <li key={i} className="sp-mail">
              <span className="sp-mail-punkt" />
              <span className="sp-mail-betreff">{betreff}</span>
              {nr && <span className="sp-mail-nr">{nr}</span>}
            </li>
          ))}
        </ul>
        <span className="sp-hinweis sp-hinweis--rechts">Jede Frage einzeln von Hand</span>
      </div>
    </div>
  )
}

const PROBLEME = [
  {
    gruppe: 'Google',
    titel: 'Kategorien ranken nicht',
    text: 'Collections sind reine Produktraster. Für Suchen wie „Lederhalsband Hund kaufen“ hat Google keinen Grund, gerade deine Seite zu zeigen.',
    mock: <MockKategorie />,
  },
  {
    gruppe: 'Technik',
    titel: 'Ein Produkt, viele Adressen',
    text: 'Shopify erzeugt für jedes Produkt mehrere URLs. Google verteilt die Signale darauf und zeigt im Zweifel die falsche Seite.',
    mock: <MockUrls />,
  },
  {
    gruppe: 'Google',
    titel: 'Die Konkurrenz hat Sterne, du nicht',
    text: 'Ohne saubere strukturierte Daten fehlen Bewertungen, Preis und Verfügbarkeit im Suchergebnis. Geklickt wird dann der andere Shop.',
    mock: <MockSuche />,
  },
  {
    gruppe: 'KI-Suche',
    titel: 'ChatGPT empfiehlt andere Shops',
    text: 'Immer mehr Kunden fragen erst die KI. Wer in der Antwort nicht vorkommt, ist aus der Auswahl raus, bevor überhaupt jemand sucht.',
    mock: <MockKi />,
  },
  {
    gruppe: 'Anfragen',
    titel: 'Besucher kommen, Bestellungen bleiben aus',
    text: 'Kopierter Herstellertext, keine Bewertungen, keine Lieferinfo. Der Besucher hat keinen Grund, ausgerechnet bei dir zu kaufen.',
    mock: <MockProdukt />,
  },
  {
    gruppe: 'Ohne KI',
    titel: 'Alles läuft von Hand',
    text: 'Produkttexte, Merchant-Feed und immer dieselben Kundenfragen kosten jede Woche Stunden, die dir für dein eigentliches Geschäft fehlen.',
    mock: <MockPostfach />,
  },
]

export default function Probleme() {
  return (
    <section className="sp-probleme" aria-labelledby="sp-probleme-titel">
      <div className="sp-wrap">
        <div className="sp-kopf">
          <h2 id="sp-probleme-titel" className="sp-h2">
            Viele Besucher, wenig Bestellungen? Daran liegt es meistens.
          </h2>
          <p className="sp-kopf-sub">
            Nachgestellte Beispiele aus Shopify-Shops, wie ich sie im Alltag sehe. Erkennst du deinen Shop wieder?
          </p>
        </div>

        <ul className="sp-problem-liste">
          {PROBLEME.map((p) => (
            <li key={p.titel} className="sp-problem">
              <div className="sp-problem-bild">{p.mock}</div>
              <div className="sp-problem-text">
                <span className="sp-problem-gruppe">{p.gruppe}</span>
                <h3>{p.titel}</h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="sp-probleme-fuss">
          <p>Im kostenlosen Shop-Check zeige ich dir, welche davon deinen Shop betreffen.</p>
          <a href={BUCHUNG_URL} target="_blank" rel="noopener noreferrer" className="sp-knopf sp-knopf--primaer">
            Shop-Check anfordern
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
