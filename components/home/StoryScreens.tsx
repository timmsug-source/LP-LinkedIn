import Halsband, { FARBEN } from './Halsband'
import { IconChat, IconLieferung, IconSuche, IconWarenkorb, Sterne } from './Icons'

/**
 * Die sechs Bildschirme der Scroll-Story, alles HTML/CSS/SVG. Neutral
 * gestaltet: keine Logos von Google, ChatGPT oder Shopify, nur Text.
 *
 * Tipp-Effekte decken den Text nur optisch auf – er steht vollständig im
 * DOM. Für Screenreader gibt es den Satz einmal am Stück (h-sr), die
 * einzelnen Zeichen sind aria-hidden.
 */
export function Tippen({ text, woerter = false, tempo }: { text: string; woerter?: boolean; tempo?: number }) {
  const teile = woerter ? text.split(/(\s+)/) : Array.from(text)
  let i = 0
  return (
    <span className="h-tipp" style={tempo ? ({ '--h-tempo': `${tempo}ms` } as React.CSSProperties) : undefined}>
      <span className="h-sr">{text}</span>
      <span aria-hidden="true">
        {teile.map((t, n) => (/^\s+$/.test(t) ? <span key={n}>{t}</span> : <span key={n} style={{ '--i': i++ } as React.CSSProperties}>{t}</span>))}
      </span>
    </span>
  )
}

const SUCHE = 'lederhalsband hund sport'

export function ScreenSuche() {
  return (
    <div className="h-scr h-scr-suche">
      <p className="h-scr-marke">Suche</p>
      <div className="h-scr-suchfeld">
        <IconSuche groesse={16} />
        <Tippen text={SUCHE} />
        <span className="h-scr-cursor" aria-hidden="true" />
      </div>
      <ul className="h-scr-vorschlaege" aria-label="Suchvorschläge (Demo)">
        <li><IconSuche groesse={13} /> lederhalsband hund sport <b>breit</b></li>
        <li><IconSuche groesse={13} /> lederhalsband hund sport <b>gepolstert</b></li>
        <li><IconSuche groesse={13} /> lederhalsband hund sport <b>kaufen</b></li>
      </ul>
    </div>
  )
}

export function ScreenErgebnis() {
  return (
    <div className="h-scr h-scr-ergebnis">
      <div className="h-scr-suchfeld h-scr-suchfeld--klein">
        <IconSuche groesse={14} /> <span>{SUCHE}</span>
      </div>
      <div className="h-scr-treffer h-scr-treffer--top">
        <p className="h-scr-treffer-url">feldspur-shop.de › products › lederhalsband-classic</p>
        <p className="h-scr-treffer-titel">Lederhalsband Classic für Hundesport | Feldspur</p>
        <p className="h-scr-treffer-snippet">
          <Sterne wert={5} groesse={11} /> <span>4,8 (126)</span> · <span>39,90 €</span> · <span className="h-scr-lager">Auf Lager</span>
        </p>
        <p className="h-scr-treffer-text">Breites Lederhalsband mit Messing-D-Ring, vegetabil gegerbt, in drei Farben …</p>
      </div>
      <div className="h-scr-treffer h-scr-treffer--blass" aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="h-scr-treffer h-scr-treffer--blass" aria-hidden="true">
        <span /><span /><span />
      </div>
    </div>
  )
}

export function ScreenKi() {
  return (
    <div className="h-scr h-scr-ki">
      <p className="h-scr-ki-kopf"><IconChat groesse={15} /> KI-Assistent</p>
      <p className="h-scr-blase h-scr-blase--frage">Welches Lederhalsband eignet sich für Hundesport?</p>
      <div className="h-scr-blase h-scr-blase--antwort">
        <p>
          <Tippen
            woerter
            tempo={55}
            text="Für Hundesport eignet sich ein breites, gut vernähtes Halsband mit stabiler Schnalle. Eine gute Wahl ist das Lederhalsband Classic von Feldspur: vegetabil gegerbt, mit Messing-D-Ring und in drei Größen erhältlich."
          />
        </p>
        <span className="h-scr-quelle">Quelle: feldspur-shop.de</span>
      </div>
    </div>
  )
}

const RASTER = [
  { name: 'Classic', preis: '39,90 €', farbe: FARBEN[0].wert },
  { name: 'Classic', preis: '39,90 €', farbe: FARBEN[1].wert },
  { name: 'Sport breit', preis: '44,90 €', farbe: FARBEN[2].wert },
  { name: 'Welpe', preis: '29,90 €', farbe: '#B07A4E' },
]

export function ScreenKategorie() {
  return (
    <div className="h-scr h-scr-kategorie">
      <p className="h-scr-kat-titel">Hundehalsbänder aus Leder</p>
      <p className="h-scr-kat-text">Robust, langlebig und im Hundesport erprobt. So findest du die richtige Breite für deinen Hund.</p>
      <div className="h-scr-filter" aria-hidden="true">
        <span>Breite</span><span>Farbe</span><span className="aktiv">Hundesport</span><span>Größe</span>
      </div>
      <ul className="h-scr-raster" aria-label="Produkte (Demo)">
        {RASTER.map((p, i) => (
          <li key={i}>
            <Halsband farbe={p.farbe} />
            <span>{p.name}</span>
            <b>{p.preis}</b>
          </li>
        ))}
      </ul>
      <p className="h-scr-ratgeber">Ratgeber: Welche Halsbandbreite passt zu welchem Hund?</p>
    </div>
  )
}

export function ScreenProdukt() {
  return (
    <div className="h-scr h-scr-produkt">
      <div className="h-scr-produkt-bild"><Halsband farbe={FARBEN[0].wert} /></div>
      <p className="h-scr-produkt-titel">Lederhalsband Classic</p>
      <p className="h-scr-produkt-bew"><Sterne wert={5} groesse={11} /> 4,8 · 126 Bewertungen</p>
      <p className="h-scr-produkt-preis">39,90 €</p>
      <div className="h-scr-swatches" aria-hidden="true">
        {FARBEN.map((f, i) => <span key={f.name} className={i === 0 ? 'aktiv' : ''} style={{ background: f.wert }} />)}
      </div>
      <p className="h-scr-lieferung"><IconLieferung groesse={14} /> Bestellt bis 14 Uhr, Lieferung Do.–Fr.</p>
      <span className="h-scr-knopf">In den Warenkorb</span>
    </div>
  )
}

export function ScreenWarenkorb() {
  return (
    <div className="h-scr h-scr-korb">
      <p className="h-scr-korb-kopf"><IconWarenkorb groesse={15} /> Warenkorb (1)</p>
      <div className="h-scr-korb-versand">
        <p>Noch <b>9,10 €</b> bis zum kostenlosen Versand</p>
        <span><span style={{ transform: 'scaleX(.81)' }} /></span>
      </div>
      <div className="h-scr-korb-posten">
        <Halsband farbe={FARBEN[0].wert} />
        <span>Lederhalsband Classic<small>Cognac · M</small></span>
        <b>39,90 €</b>
      </div>
      <div className="h-scr-korb-cross">
        <span className="h-leine-mini" aria-hidden="true" />
        <span><small>Passt dazu</small>Leine Classic · 24,90 €</span>
        <span className="h-scr-plus">+</span>
      </div>
      <span className="h-scr-knopf">Zur Kasse</span>
    </div>
  )
}

export const SCREENS = [ScreenSuche, ScreenErgebnis, ScreenKi, ScreenKategorie, ScreenProdukt, ScreenWarenkorb]
