/**
 * Alle Angaben des ausgedachten Shops „Katzenmaß“ (/beispiel-shopify-katzenbedarf).
 *
 * Jeder Wert steht nur hier: Produktliste, Vergleichstabelle, Startseite und
 * Produktseite lesen aus denselben Datensätzen.
 *
 * Auf der Produktseite fehlen mit Absicht: Abstand der Ebenen, Gewicht des
 * größten Pakets und Preis eines Ersatzstamms. Bitte nicht ergänzen – genau
 * darum geht es in einem LinkedIn-Beitrag.
 */

export const BASIS = '/beispiel-shopify-katzenbedarf'
export const KATEGORIE = `${BASIS}/kratzbaum-grosse-katzen`
export const KARLO_SEITE = `${BASIS}/kratzbaum-karlo`

const BILDER = '/bilder/beispiele/katzenmass'

export interface Bild {
  src: string
  breite: number
  hoehe: number
}

const bild = (name: string, breite: number, hoehe: number): Bild => ({
  src: `${BILDER}/${name}.webp`,
  breite,
  hoehe,
})

export const VORSCHAU = `${BILDER}/vorschau.png`

export const HERO = bild('hero', 2160, 1140)

export const BEREICHSBILD = {
  kratz: bild('cat-kratz', 840, 630),
  klo: bild('cat-klo', 800, 600),
  napf: bild('cat-napf', 800, 600),
  bett: bild('cat-bett', 800, 600),
  spiel: bild('cat-spiel', 800, 600),
  box: bild('cat-box', 800, 600),
}

export const DETAIL = {
  sisal: bild('detail-sisal', 900, 720),
  hoehle: bild('detail-hoehle', 900, 720),
  mulde: bild('detail-mulde', 900, 720),
}

/* ── Maßstab ──────────────────────────────────────────────────────────── */

/**
 * Jedes freigestellte Bild zeigt 12 cm unter dem Boden bis 10 cm über dem Baum.
 * Die Bildhöhe in cm ist deshalb immer Baumhöhe + 22. Multipliziert mit --s
 * (Pixel pro cm, siehe katzenmass.css) stehen alle Bäume im gleichen Maßstab.
 */
export const RAND_CM = 22

/** Bis zu dieser Höhe reicht die blaue Wand – darüber sind Maßangaben dunkel. */
const WAND_CM = 122

export const markeAufWand = (hoehe: number, wand = WAND_CM) => hoehe <= wand

/** Höhe der gezeichneten Katze in cm, je Gewicht. */
export const KATZEN = [
  { label: 'Aus', cm: 0 },
  { label: '4\u00a0kg', cm: 38 },
  { label: '6\u00a0kg', cm: 46 },
  { label: '8\u00a0kg', cm: 56 },
]

/* ── Karlo ────────────────────────────────────────────────────────────── */

export type KarloHoehe = 120 | 160 | 200
export type KarloFarbe = 'ocker' | 'grau' | 'blau'

export const KARLO_HOEHEN: { hoehe: KarloHoehe; preis: number; kg: number; hoehle: string; wandhalterung: string }[] = [
  { hoehe: 120, preis: 179, kg: 24, hoehle: 'ohne', wandhalterung: 'nicht nötig' },
  { hoehe: 160, preis: 229, kg: 31, hoehle: '40×40×33\u00a0cm', wandhalterung: 'liegt bei' },
  { hoehe: 200, preis: 289, kg: 37, hoehle: '40×40×33\u00a0cm', wandhalterung: 'liegt bei' },
]

export const KARLO_FARBEN: Record<KarloFarbe, { name: string; hex: string; raum: Bild }> = {
  ocker: { name: 'Ocker', hex: '#c98a2b', raum: bild('raum-ocker', 856, 1100) },
  grau: { name: 'Grau', hex: '#8b9199', raum: bild('raum-grau', 856, 1100) },
  blau: { name: 'Blau', hex: '#4b63a6', raum: bild('raum-blau', 856, 1100) },
}

export const karloBild = (hoehe: KarloHoehe, farbe: KarloFarbe) =>
  bild(`karlo-${hoehe}-${farbe}`, 630, { 120: 852, 160: 1092, 200: 1332 }[hoehe])

export const karloVariante = (hoehe: KarloHoehe) => KARLO_HOEHEN.find((v) => v.hoehe === hoehe)!

/** Vorgabe auf der Produktseite; dieselbe Variante steht in Liste und Tabelle. */
export const KARLO_VORGABE = { hoehe: 160 as KarloHoehe, farbe: 'ocker' as KarloFarbe }
const karlo = karloVariante(KARLO_VORGABE.hoehe)

const KARLO_STAMM = 20
const KARLO_TRAEGT = 15

export const KARLO_MASSE: { name: string; werte: string[] }[] = [
  { name: 'Grundfläche', werte: KARLO_HOEHEN.map(() => '70×55\u00a0cm') },
  { name: 'Stammdurchmesser', werte: KARLO_HOEHEN.map(() => `${KARLO_STAMM}\u00a0cm`) },
  { name: 'Mulde, innen', werte: KARLO_HOEHEN.map(() => '45\u00a0cm rund') },
  { name: 'Höhle, B × T × H', werte: KARLO_HOEHEN.map((v) => v.hoehle) },
  { name: 'Eigengewicht', werte: KARLO_HOEHEN.map((v) => `${v.kg}\u00a0kg`) },
  { name: 'Trägt je Ebene', werte: KARLO_HOEHEN.map(() => `${KARLO_TRAEGT}\u00a0kg`) },
  { name: 'Wandhalterung', werte: KARLO_HOEHEN.map((v) => v.wandhalterung) },
]

/** Antwort zum Regler „Wie schwer ist deine Katze?“. */
export function karloUrteil(kg: number): { urteil: string; grund: string } {
  if (kg < 4) return { urteil: 'Passt, ist aber großzügig.', grund: 'Für deine Katze reicht auch ein Baum mit 12-cm-Stamm.' }
  if (kg <= 10) return { urteil: 'Passt.', grund: 'Beide Vorderpfoten haben Platz am Stamm, und die Mulde ist breit genug.' }
  return { urteil: 'Passt, bitte mit Wandhalterung.', grund: 'Ab 10\u00a0kg raten wir zu 120 oder 160\u00a0cm Höhe, dann steht Karlo ruhiger.' }
}

/* ── Produkte ─────────────────────────────────────────────────────────── */

export type Ausstattung = 'hoehle' | 'mulde' | 'matte'

export interface Produkt {
  id: string
  name: string
  /** Kurzform in der Vergleichstabelle */
  kurz: string
  /** Höhe in cm – bestimmt auch die Größe des Bildes */
  hoehe: number
  /** Nur beim deckenhohen Modell: Text statt der einen Zahl */
  hoeheTabelle?: string
  hoeheStart?: string
  stamm: number
  kg: number
  preis: number
  /** Kleinster Preis, wenn es mehrere Höhen gibt */
  preisAb?: number
  liegeflaeche: string
  liegeflaecheTabelle?: string
  varianten: string
  traegt: number | null
  hoehle: string
  ausstattung: Ausstattung[]
  bild: Bild
  alt: string
  altStart?: string
  /** Produktseite, falls im Beispiel vorhanden */
  seite?: string
}

export const PRODUKTE = {
  karlo: {
    id: 'karlo', name: 'Kratzbaum Karlo', kurz: 'Karlo',
    hoehe: karlo.hoehe, stamm: KARLO_STAMM, kg: karlo.kg, preis: karlo.preis,
    preisAb: Math.min(...KARLO_HOEHEN.map((v) => v.preis)),
    liegeflaeche: 'Mulde, 45\u00a0cm rund', varianten: '3 Höhen, 3 Farben',
    traegt: KARLO_TRAEGT, hoehle: 'ja', ausstattung: ['hoehle', 'mulde'],
    bild: karloBild(KARLO_VORGABE.hoehe, KARLO_VORGABE.farbe),
    alt: 'Kratzbaum Karlo, 160\u00a0cm hoch, mit Höhle und Liegemulde',
    seite: KARLO_SEITE,
  },
  bruno: {
    id: 'bruno', name: 'Kratzbaum Bruno', kurz: 'Bruno',
    hoehe: 180, stamm: 18, kg: 36, preis: 259,
    liegeflaeche: 'Plattform, 84 × 50\u00a0cm', varianten: '3 Farben',
    traegt: 15, hoehle: 'nein', ausstattung: ['matte', 'mulde'],
    bild: bild('bruno', 648, 1212),
    alt: 'Kratzbaum Bruno, 180\u00a0cm hoch, mit zwei Stämmen und Hängematte',
  },
  greta: {
    id: 'greta', name: 'Kratzbaum Greta', kurz: 'Greta',
    hoehe: 130, stamm: 20, kg: 29, preis: 219,
    liegeflaeche: 'Zwei Mulden, 45\u00a0cm rund', varianten: '3 Farben',
    traegt: 15, hoehle: 'nein', ausstattung: ['mulde'],
    bild: bild('greta', 672, 912),
    alt: 'Kratzbaum Greta, 130\u00a0cm hoch, mit zwei Liegemulden',
  },
  ida: {
    id: 'ida', name: 'Kratzbaum Ida, deckenhoch', kurz: 'Ida, deckenhoch',
    hoehe: 250, hoeheTabelle: '240 bis 260\u00a0cm', hoeheStart: 'bis 260\u00a0cm', stamm: 15, kg: 22, preis: 199,
    liegeflaeche: 'Plattform, 52 × 40\u00a0cm', varianten: 'Für Decken von 240 bis 260\u00a0cm',
    traegt: 12, hoehle: 'nein', ausstattung: [],
    bild: bild('ida', 600, 1632),
    alt: 'Deckenhoher Kratzbaum Ida mit drei Liegeflächen',
    altStart: 'Deckenhoher Kratzbaum Ida, 250\u00a0cm, mit drei Liegeflächen',
  },
  lotte: {
    id: 'lotte', name: 'Kratzbaum Lotte, niedrig', kurz: 'Lotte, niedrig',
    hoehe: 90, stamm: 22, kg: 26, preis: 169,
    liegeflaeche: 'Mulde, 48\u00a0cm rund', varianten: '3 Farben',
    traegt: 15, hoehle: 'nein', ausstattung: ['mulde'],
    bild: bild('lotte', 690, 672),
    alt: 'Niedriger Kratzbaum Lotte, 90\u00a0cm hoch, mit Stufen',
  },
  otto: {
    id: 'otto', name: 'Kratzbaum Otto aus Buche', kurz: 'Otto, aus Buche',
    hoehe: 140, stamm: 15, kg: 24, preis: 189,
    liegeflaeche: 'Plattform, 56 × 44\u00a0cm', varianten: '2 Farben',
    traegt: 12, hoehle: 'nein', ausstattung: ['mulde'],
    bild: bild('otto', 570, 972),
    alt: 'Kratzbaum Otto aus Buchenholz, 140\u00a0cm hoch',
  },
  emil: {
    id: 'emil', name: 'Kratztonne Emil', kurz: 'Emil, Kratztonne',
    hoehe: 110, stamm: 48, kg: 17, preis: 149,
    liegeflaeche: 'Mulde, 45\u00a0cm rund', varianten: '3 Farben',
    traegt: 12, hoehle: 'zwei', ausstattung: ['hoehle', 'mulde'],
    bild: bild('emil', 480, 792),
    alt: 'Kratztonne Emil, 110\u00a0cm hoch, mit zwei Höhlen',
  },
  frieda: {
    id: 'frieda', name: 'Kratzstamm Frieda', kurz: 'Frieda, Kratzstamm',
    hoehe: 100, stamm: 22, kg: 12, preis: 79,
    liegeflaeche: 'Nur zum Kratzen und Strecken', liegeflaecheTabelle: 'keine, nur zum Kratzen', varianten: '3 Farben',
    traegt: null, hoehle: 'nein', ausstattung: [],
    bild: bild('frieda', 480, 732),
    alt: 'Kratzstamm Frieda, 100\u00a0cm hoch, Stamm 22\u00a0cm',
  },
} satisfies Record<string, Produkt>

const P: Record<keyof typeof PRODUKTE, Produkt> = PRODUKTE

/** Reihenfolge „Empfehlung“ auf der Kategorieseite */
export const LISTE: Produkt[] = [P.karlo, P.bruno, P.greta, P.ida, P.lotte, P.otto, P.emil, P.frieda]

export const VERGLEICH: Produkt[] = [P.karlo, P.bruno, P.greta, P.ida, P.otto, P.lotte, P.emil, P.frieda]

export const STARTSEITE: Produkt[] = [P.ida, P.frieda, P.karlo, P.lotte, P.bruno]

export const AEHNLICH: { produkt: Produkt; warum: string; alt: string }[] = [
  { produkt: P.frieda, warum: 'Als Ergänzung neben Sofa oder Bett', alt: 'Kratzstamm Frieda, 100\u00a0cm hoch' },
  { produkt: P.lotte, warum: 'Mit Stufen, für ältere Katzen', alt: 'Niedriger Kratzbaum Lotte, 90\u00a0cm hoch' },
  { produkt: P.greta, warum: 'Zwei Mulden für zwei Katzen', alt: 'Kratzbaum Greta, 130\u00a0cm hoch, mit zwei Mulden' },
  { produkt: P.bruno, warum: 'Höher, mit Hängematte', alt: 'Kratzbaum Bruno, 180\u00a0cm hoch, mit Hängematte' },
]

/* ── Filter der Kategorieseite ────────────────────────────────────────── */

export type Filtergruppe = 'hoehe' | 'stamm' | 'extra'

export const FILTER: { gruppe: Filtergruppe; titel: string; optionen: { label: string; passt: (p: Produkt) => boolean }[] }[] = [
  {
    gruppe: 'hoehe', titel: 'Höhe', optionen: [
      { label: 'Bis 110\u00a0cm', passt: (p) => p.hoehe <= 110 },
      { label: '120 bis 160\u00a0cm', passt: (p) => p.hoehe >= 120 && p.hoehe <= 160 },
      { label: 'Ab 180\u00a0cm', passt: (p) => p.hoehe >= 180 },
    ],
  },
  {
    gruppe: 'stamm', titel: 'Stammdurchmesser', optionen: [
      { label: 'Ab 18\u00a0cm', passt: (p) => p.stamm >= 18 },
      { label: 'Ab 20\u00a0cm', passt: (p) => p.stamm >= 20 },
    ],
  },
  {
    gruppe: 'extra', titel: 'Ausstattung', optionen: [
      { label: 'Höhle', passt: (p) => p.ausstattung.includes('hoehle') },
      { label: 'Liegemulde', passt: (p) => p.ausstattung.includes('mulde') },
      { label: 'Hängematte', passt: (p) => p.ausstattung.includes('matte') },
    ],
  },
]

export type Sortierung = 'empf' | 'hoehe' | 'preis' | 'gewicht'

export const SORTIERUNGEN: { wert: Sortierung; label: string; vergleiche?: (a: Produkt, b: Produkt) => number }[] = [
  { wert: 'empf', label: 'Empfehlung' },
  { wert: 'hoehe', label: 'Höhe, niedrigste zuerst', vergleiche: (a, b) => a.hoehe - b.hoehe },
  { wert: 'preis', label: 'Preis, günstigste zuerst', vergleiche: (a, b) => (a.preisAb ?? a.preis) - (b.preisAb ?? b.preis) },
  { wert: 'gewicht', label: 'Eigengewicht, schwerste zuerst', vergleiche: (a, b) => b.kg - a.kg },
]

/* ── Fragen ───────────────────────────────────────────────────────────── */

export interface Frage {
  frage: string
  antwort: string
}

export const FRAGEN_START: Frage[] = [
  { frage: 'Ab wann gilt eine Katze als groß?', antwort: 'Wir rechnen ab 6\u00a0kg mit den großen Maßen. Das trifft auf viele Maine Coons, Norwegische Waldkatzen und Ragdolls zu, aber auch auf kräftige Hauskater.' },
  { frage: 'Kann ich einen aufgebauten Kratzbaum zurückgeben?', antwort: 'Ja, innerhalb von 30 Tagen. Bitte bau ihn wieder auseinander und nimm den Originalkarton.' },
  { frage: 'Gibt es Ersatzteile?', antwort: 'Stämme, Kissen und Mulden bekommst du einzeln. So musst du nicht den ganzen Baum tauschen, wenn das Sisal durch ist.' },
]

export const FRAGEN_KARLO: Frage[] = [
  { frage: 'Welche Höhe passt zu meiner Wohnung?', antwort: 'Lass über dem Baum mindestens 40\u00a0cm Platz, damit die Katze oben aufrecht sitzen kann. Bei 250\u00a0cm Deckenhöhe passen alle drei Größen, unter einer Dachschräge meist nur 120\u00a0cm.' },
  { frage: 'Wie lange dauert der Aufbau?', antwort: 'Zu zweit etwa 40 Minuten. Werkzeug und Anleitung liegen bei, für die Wandhalterung brauchst du eine Bohrmaschine.' },
  { frage: 'Meine Katze ignoriert den neuen Kratzbaum. Was jetzt?', antwort: 'Stell ihn dorthin, wo sie ohnehin schläft oder kratzt, nicht in die leere Ecke. Leg eine benutzte Decke in die Mulde und gib ihr zwei Wochen. Wenn es nicht klappt, nehmen wir Karlo zurück.' },
  { frage: 'Hersteller und Produktsicherheit', antwort: 'In einem echten Shop stehen hier Name, Anschrift und E-Mail-Adresse des Herstellers, dazu Artikelnummer und GTIN.' },
]
