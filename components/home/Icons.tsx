/**
 * Schlanke Stroke-Icons für die Startseite. Eigene SVGs statt einer
 * Icon-Bibliothek: Es sind nur eine Handvoll, und jede Abhängigkeit kostet
 * Ladezeit. Alle Icons sind dekorativ (aria-hidden) – die Bedeutung steht
 * immer als Text daneben.
 */
type P = { groesse?: number; className?: string }

function Svg({ groesse = 18, className, children }: P & { children: React.ReactNode }) {
  return (
    <svg
      width={groesse}
      height={groesse}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  )
}

export const IconTasche = (p: P) => (
  <Svg {...p}><path d="M6 7h12l1 13H5L6 7Z" /><path d="M9 7V6a3 3 0 0 1 6 0v1" /></Svg>
)
export const IconPfeil = (p: P) => (
  <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
)
export const IconPfeilRunter = (p: P) => (
  <Svg {...p}><path d="M12 5v14M6 13l6 6 6-6" /></Svg>
)
export const IconHaken = (p: P) => (
  <Svg {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></Svg>
)
export const IconSuche = (p: P) => (
  <Svg {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></Svg>
)
export const IconWarenkorb = (p: P) => (
  <Svg {...p}><path d="M3 4h2.2l2.3 11h10.8l2-8H6.4" /><circle cx="9.5" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" /></Svg>
)
export const IconSchliessen = (p: P) => (
  <Svg {...p}><path d="M6 6l12 12M18 6 6 18" /></Svg>
)
export const IconLieferung = (p: P) => (
  <Svg {...p}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.6" /><circle cx="17.5" cy="17.5" r="1.6" /></Svg>
)
export const IconSchild = (p: P) => (
  <Svg {...p}><path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></Svg>
)
export const IconRueckgabe = (p: P) => (
  <Svg {...p}><path d="M4 9h11a5 5 0 0 1 0 10H8" /><path d="M8 5 4 9l4 4" /></Svg>
)
export const IconRaster = (p: P) => (
  <Svg {...p}><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /></Svg>
)
export const IconEtikett = (p: P) => (
  <Svg {...p}><path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9-8-8Z" /><circle cx="8.5" cy="8.5" r="1.4" /></Svg>
)
export const IconWerkzeug = (p: P) => (
  <Svg {...p}><path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5 2.5-2.5Z" /></Svg>
)
export const IconChat = (p: P) => (
  <Svg {...p}><path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" /><path d="M8 9.5h8M8 12.5h5" /></Svg>
)
export const IconUhr = (p: P) => (
  <Svg {...p}><circle cx="12" cy="12" r="8" /><path d="M12 8v4.5l3 2" /></Svg>
)
export const IconBlitz = (p: P) => (
  <Svg {...p}><path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" /></Svg>
)
export const IconPlus = (p: P) => (
  <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
)
export const IconMinus = (p: P) => (
  <Svg {...p}><path d="M5 12h14" /></Svg>
)
export const IconSchloss = (p: P) => (
  <Svg {...p}><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></Svg>
)
export const IconLink = (p: P) => (
  <Svg {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></Svg>
)

/** Gefüllter Stern für Bewertungen – als Fläche wirkt er in kleinen Größen klarer. */
export function Sterne({ wert = 5, groesse = 13 }: { wert?: number; groesse?: number }) {
  return (
    <span className="h-sterne" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={groesse} height={groesse} viewBox="0 0 24 24" fill={i < Math.round(wert) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" focusable="false">
          <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8L12 3Z" />
        </svg>
      ))}
    </span>
  )
}
