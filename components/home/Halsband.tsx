/**
 * Produktbild des Demo-Shops „Feldspur“ als SVG: ein Lederhalsband mit
 * Schnalle und D-Ring. Die Lederfarbe kommt als Prop und folgt der gewählten
 * Variante. Als SVG statt Foto, damit es scharf, winzig und frei erfunden
 * ist – es gibt das Produkt nicht.
 */
export type Farbe = { name: string; wert: string }

export const FARBEN: Farbe[] = [
  { name: 'Cognac', wert: '#9A5B2E' },
  { name: 'Schwarz', wert: '#1F2937' },
  { name: 'Olive', wert: '#5B6B3A' },
]

export default function Halsband({
  farbe = FARBEN[0].wert,
  hintergrund = '#F4EEE6',
  className,
}: {
  farbe?: string
  hintergrund?: string
  className?: string
}) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true" focusable="false">
      <rect width="240" height="180" fill={hintergrund} />
      {/* Schatten */}
      <ellipse cx="122" cy="150" rx="82" ry="10" fill="#000" opacity=".08" />
      {/* Band */}
      <ellipse cx="120" cy="90" rx="80" ry="48" fill="none" stroke={farbe} strokeWidth="24" style={{ transition: 'stroke .35s ease' }} />
      {/* Lichtkante */}
      <ellipse cx="120" cy="86" rx="80" ry="46" fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="6" />
      {/* Ziernähte */}
      <ellipse cx="120" cy="90" rx="89" ry="57" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.3" strokeDasharray="4 4" />
      <ellipse cx="120" cy="90" rx="71" ry="39" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.3" strokeDasharray="4 4" />
      {/* Löcher */}
      {[[176, 58], [188, 70], [196, 84]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill={hintergrund} stroke="#000" strokeOpacity=".2" />
      ))}
      {/* Schnalle */}
      <rect x="25" y="72" width="30" height="38" rx="6" fill="none" stroke="#C9A24A" strokeWidth="5" />
      <path d="M40 74v34" stroke="#C9A24A" strokeWidth="4" strokeLinecap="round" />
      {/* D-Ring */}
      <path d="M106 136h28a14 14 0 0 1-28 0Z" fill="none" stroke="#C9A24A" strokeWidth="5" strokeLinejoin="round" />
    </svg>
  )
}
