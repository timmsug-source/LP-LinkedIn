'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { Katze, KorbSymbol, cssVars } from './Bausteine'
import {
  DETAIL, KARLO_FARBEN, KARLO_HOEHEN, KARLO_VORGABE, KATZEN, RAND_CM,
  karloBild, karloUrteil, karloVariante, markeAufWand,
  type Bild, type KarloFarbe, type KarloHoehe,
} from './daten'

/**
 * Alles Bewegliche der Produktseite. Der Zustand liegt in einem Kontext, weil
 * ihn drei Stellen brauchen: Produktauswahl, Warenkorb-Symbol in der Kopfzeile
 * und Kaufleiste auf dem Handy. Gespeichert wird nichts – „In den Warenkorb“
 * zählt nur hoch.
 */
interface Zustand {
  hoehe: KarloHoehe
  farbe: KarloFarbe
  bild: number
  korb: number
  waehleHoehe: (h: KarloHoehe) => void
  waehleFarbe: (f: KarloFarbe) => void
  zeigeBild: (i: number) => void
  kaufen: () => void
}

const Kontext = createContext<Zustand | null>(null)

function useKarlo() {
  const z = useContext(Kontext)
  if (!z) throw new Error('Karlo-Bausteine brauchen <KarloZustand>')
  return z
}

const GROESSENVERGLEICH = 1

export function KarloZustand({ children }: { children: ReactNode }) {
  const [hoehe, setHoehe] = useState<KarloHoehe>(KARLO_VORGABE.hoehe)
  const [farbe, setFarbe] = useState<KarloFarbe>(KARLO_VORGABE.farbe)
  const [bild, setBild] = useState(0)
  const [korb, setKorb] = useState(0)

  return (
    <Kontext.Provider
      value={{
        hoehe, farbe, bild, korb,
        // Nach der Wahl einer Höhe steht der Größenvergleich vorn.
        waehleHoehe: (h) => { setHoehe(h); setBild(GROESSENVERGLEICH) },
        // Die Detailfotos gibt es nur in Ocker, deshalb zurück zum Raumbild.
        waehleFarbe: (f) => { setFarbe(f); setBild((b) => (b > GROESSENVERGLEICH ? 0 : b)) },
        zeigeBild: setBild,
        kaufen: () => setKorb((k) => k + 1),
      }}
    >
      {children}
    </Kontext.Provider>
  )
}

export function KarloKorb() {
  return <KorbSymbol anzahl={useKarlo().korb} />
}

const knopfText = (korb: number) => (korb ? `Im Warenkorb (${korb})` : 'In den Warenkorb')

function Galerie() {
  const { hoehe, farbe, bild, zeigeBild } = useKarlo()
  const { name: farbName, raum } = KARLO_FARBEN[farbe]
  const schnitt = karloBild(hoehe, farbe)

  const bilder: { bild: Bild; label: string; alt: string; mass?: boolean }[] = [
    { bild: raum, label: 'Karlo im Raum', alt: `Kratzbaum Karlo, 160\u00a0cm, ${farbName}, vor einer blauen Wand mit Messlatte` },
    { bild: schnitt, label: 'Größenvergleich mit Katze', alt: `Kratzbaum Karlo, ${hoehe}\u00a0cm, ${farbName}, im Größenvergleich mit einer 8\u00a0kg schweren Katze`, mass: true },
    { bild: DETAIL.sisal, label: 'Sisalstamm im Detail', alt: 'Nahaufnahme des 20\u00a0cm dicken Sisalstamms von Karlo' },
    { bild: DETAIL.hoehle, label: 'Höhle im Detail', alt: 'Nahaufnahme der Höhle von Karlo' },
    { bild: DETAIL.mulde, label: 'Liegemulde im Detail', alt: 'Nahaufnahme der Liegemulde von Karlo' },
  ]
  const gross = bilder[bild]

  return (
    <div className="km-galerie">
      <div className="km-buehne">
        {gross.mass ? (
          <div className="km-buehne-wand" style={cssVars({ '--hoehe': hoehe, '--bild': hoehe + RAND_CM })}>
            <Katze cm={KATZEN[3].cm} strich={0.9} />
            <span className={markeAufWand(hoehe, 139) ? 'km-buehne-marke km-marke-hell' : 'km-buehne-marke'}>{hoehe}&nbsp;cm</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={gross.bild.src} src={gross.bild.src} width={gross.bild.breite} height={gross.bild.hoehe} alt={gross.alt} />
          </div>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img key={gross.bild.src} src={gross.bild.src} width={gross.bild.breite} height={gross.bild.hoehe} alt={gross.alt} fetchPriority="high" className="km-buehne-foto" />
        )}
      </div>
      <div className="km-vorschaubilder">
        {bilder.map((b, i) => (
          <button key={b.label} type="button" onClick={() => zeigeBild(i)} aria-label={b.label} aria-pressed={i === bild}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.bild.src} width={b.bild.breite} height={b.bild.hoehe} alt="" loading="lazy" className={b.mass ? 'km-ganz' : undefined} />
          </button>
        ))}
      </div>
    </div>
  )
}

function Gewichtsregler() {
  const [kg, setKg] = useState(7.5)
  const { urteil, grund } = karloUrteil(kg)
  return (
    <div className="km-regler">
      <label htmlFor="kg"><span>Wie schwer ist deine Katze?</span><span>{String(kg).replace('.', ',')}&nbsp;kg</span></label>
      <input id="kg" type="range" min="2" max="14" step="0.5" value={kg} onChange={(e) => setKg(Number(e.target.value))} />
      <p aria-live="polite"><strong>{urteil}</strong> {grund}</p>
    </div>
  )
}

/** Galerie und Kaufbereich. `titel` kommt fertig gerendert vom Server. */
export function KarloAuswahl({ titel }: { titel: ReactNode }) {
  const { hoehe, farbe, korb, waehleHoehe, waehleFarbe, kaufen } = useKarlo()
  return (
    <div className="km-produkt">
      <Galerie />
      <div className="km-kauf">
        {titel}
        <p className="km-preis"><span>{karloVariante(hoehe).preis}&nbsp;€</span><span>inkl. MwSt., Versand kostenlos</span></p>

        <fieldset className="km-hoehen">
          <legend>Höhe: {hoehe}&nbsp;cm</legend>
          <div>
            {KARLO_HOEHEN.map((v) => (
              <button key={v.hoehe} type="button" onClick={() => waehleHoehe(v.hoehe)} aria-pressed={v.hoehe === hoehe}>
                <strong>{v.hoehe}&nbsp;cm</strong><span>{v.preis}&nbsp;€</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="km-farben">
          <legend>Kissen und Höhle: {KARLO_FARBEN[farbe].name}</legend>
          <div>
            {(Object.keys(KARLO_FARBEN) as KarloFarbe[]).map((f) => (
              <button key={f} type="button" onClick={() => waehleFarbe(f)} aria-label={KARLO_FARBEN[f].name} aria-pressed={f === farbe}>
                <span style={{ background: KARLO_FARBEN[f].hex }} />
              </button>
            ))}
          </div>
        </fieldset>

        <Gewichtsregler />

        <button type="button" onClick={kaufen} className="km-kaufknopf">{knopfText(korb)}</button>
        <p aria-live="polite" className="km-kaufhinweis">{korb > 0 && 'Beispiel-Shop: Hier kannst du nichts bestellen.'}</p>
        <ul className="km-zusagen"><li>Lieferung in 5 bis 7 Werktagen, bis in die Wohnung</li><li>30 Tage Rückgabe, auch aufgebaut</li><li>Stämme und Kissen einzeln nachkaufbar</li></ul>
      </div>
    </div>
  )
}

/** Kaufleiste am unteren Bildschirmrand, nur auf dem Handy. */
export function Kaufleiste() {
  const { hoehe, korb, kaufen } = useKarlo()
  return (
    <div className="km-kaufleiste">
      {korb > 0 && <p>Beispiel-Shop: Hier kannst du nichts bestellen.</p>}
      <span><strong>{karloVariante(hoehe).preis}&nbsp;€</strong><br /><span>Karlo, {hoehe}&nbsp;cm</span></span>
      <button type="button" onClick={kaufen}>{knopfText(korb)}</button>
    </div>
  )
}
