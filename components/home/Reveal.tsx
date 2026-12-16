'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Blendet Inhalte beim Scrollen ein (opacity + translateY).
 *
 * Progressive Enhancement: Ohne JavaScript ist alles sichtbar. Erst nach dem
 * Laden versteckt die Komponente Elemente, die noch unterhalb des Sichtfelds
 * liegen – was schon zu sehen ist, bleibt einfach stehen. Bei reduzierter
 * Bewegung passiert gar nichts (CSS schaltet die Übergänge ab).
 */
export default function Reveal({
  children,
  verzoegerung = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  verzoegerung?: number
  className?: string
  as?: 'div' | 'li' | 'article'
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return

    el.classList.add('h-reveal--wartet')
    const io = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (!e.isIntersecting) continue
          el.classList.add('h-reveal--da')
          el.classList.remove('h-reveal--wartet')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`h-reveal ${className}`.trim()}
      style={verzoegerung ? ({ '--h-verz': `${verzoegerung}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}
