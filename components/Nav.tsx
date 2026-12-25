'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BUCHUNG_URL } from '@/components/BuchenKnopf'
import './nav-mega.css'

/* Links fest im Code statt aus dem CMS: Die früheren CMS-Einträge zeigten
   noch auf Sektionen der alten Startseite (#leistungen, #ueber). Die
   Sprungmarken gehören zu den Sektionen der Startseite – von anderen Seiten
   aus führen sie dorthin zurück. */
const LINKS = [
  { label: 'Über mich', href: '/ueber-mich' },
  { label: 'Ablauf', href: '/#ablauf' },
  { label: 'Blog', href: '/blog' },
  { label: 'Preise', href: '/preise' },
]

/* Mega-Menü „Leistungen“: links die Leistungen, rechts daneben für wen.
   Manche Ziele tauchen in beiden Spalten auf (z. B. /shopify) – gewollt, weil
   Besucher entweder über die Leistung oder über ihre Branche suchen. */
const ic = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

type Eintrag = { label: string; text: string; href: string; icon: ReactNode }

const LEISTUNGEN: Eintrag[] = [
  { label: 'SEO', text: 'Bei Google gefunden werden', href: '/seo-freelancer-langenfeld',
    icon: <svg {...ic}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg> },
  { label: 'GEO', text: 'In ChatGPT und KI-Antworten auftauchen', href: '/geo-freelancer',
    icon: <svg {...ic}><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><path d="m12 8 1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2Z" /></svg> },
  { label: 'Webdesign', text: 'Websites, die Anfragen bringen', href: '/website-erstellen-lassen',
    icon: <svg {...ic}><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8h18M8 21h8" /></svg> },
  { label: 'SEO für Shopify', text: 'Mehr Bestellungen für deinen Shop', href: '/shopify',
    icon: <svg {...ic}><path d="M6 7h12l-1 13H7L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg> },
]

const ZIELGRUPPEN: Eintrag[] = [
  { label: 'Handwerksbetriebe', text: 'Mehr Aufträge aus der Region', href: '/seo-fuer-handwerk',
    icon: <svg {...ic}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4Z" /></svg> },
  { label: 'Onlineshops', text: 'Shopify-Shops bei Google und in KI-Suchen', href: '/shopify',
    icon: <svg {...ic}><path d="M3 9l1.5-5h15L21 9" /><path d="M4 9v11h16V9" /><path d="M3 9h18" /><path d="M9 20v-6h6v6" /></svg> },
  { label: 'Langenfeld & Umgebung', text: 'Freelancer zwischen Düsseldorf und Köln', href: '/seo-freelancer-langenfeld',
    icon: <svg {...ic}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg> },
]

function Chevron() {
  return (
    <svg className="mm-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

const WA_HREF = `https://wa.me/4915229515030?text=${encodeURIComponent('Hallo Timm, ich bin über deine Website auf dich gestoßen und würde gerne kurz über mein Projekt sprechen.')}`

export default function Nav() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(!isHome)
  const [open, setOpen] = useState(false)
  const [megaOffen, setMegaOffen] = useState(false)
  const [mobilLeistungen, setMobilLeistungen] = useState(false)
  const megaRef = useRef<HTMLLIElement>(null)
  const knopfRef = useRef<HTMLButtonElement>(null)
  const schliessTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hoverSeit = useRef(0)

  useEffect(() => {
    if (!isHome) return
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Beim Seitenwechsel alles zu
  useEffect(() => {
    setMegaOffen(false)
    setOpen(false)
  }, [pathname])

  // Mega-Menü: Klick daneben oder Escape schließt
  useEffect(() => {
    if (!megaOffen) return
    const klick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOffen(false)
    }
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOffen(false)
        knopfRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', klick)
    document.addEventListener('keydown', taste)
    return () => {
      document.removeEventListener('mousedown', klick)
      document.removeEventListener('keydown', taste)
    }
  }, [megaOffen])

  // Hover nur bei echter Maus; kleine Verzögerung beim Verlassen, damit der
  // Weg vom Knopf ins Panel das Menü nicht schließt.
  const hoverAuf = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    if (schliessTimer.current) clearTimeout(schliessTimer.current)
    if (!megaOffen) hoverSeit.current = Date.now()
    setMegaOffen(true)
  }
  const hoverZu = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    schliessTimer.current = setTimeout(() => setMegaOffen(false), 180)
  }

  const handleLinkClick = () => {
    setOpen(false)
    setMegaOffen(false)
  }

  const eintrag = (e: Eintrag) => (
    <li key={e.label}>
      <Link
        href={e.href}
        className={`mm-eintrag${pathname === e.href ? ' mm-eintrag--aktiv' : ''}`}
        aria-current={pathname === e.href ? 'page' : undefined}
        onClick={handleLinkClick}
      >
        <span className="mm-icon">{e.icon}</span>
        <span>
          <span className="mm-titel">{e.label}</span>
          <span className="mm-text">{e.text}</span>
        </span>
      </Link>
    </li>
  )

  return (
    <>
      <nav className={`${scrolled ? 'scrolled' : ''} ${open ? 'nav-open' : ''}`}>
        <div className="nav-inner">
          <Link href="/" className="nav-logo" onClick={handleLinkClick}>
            {/* Das TS-Zeichen aus Favicon und App-Icon. Dekorativ: Der Name
                daneben ist der Linktext. Direkt eingebunden statt über
                next/image – die Datei ist mit 180 px schon klein genug. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/apple-touch-icon.png" alt="" width={34} height={34} className="nav-logo-zeichen" />
            <span>Timm <em>Schurig</em></span>
          </Link>

          {/* Desktop links */}
          <ul className="nav-links">
            <li
              ref={megaRef}
              className={`mm-wrap${megaOffen ? ' mm-wrap--offen' : ''}`}
              onPointerEnter={hoverAuf}
              onPointerLeave={hoverZu}
            >
              <button
                ref={knopfRef}
                type="button"
                className="mm-knopf"
                aria-expanded={megaOffen}
                aria-controls="mm-panel"
                onClick={() => {
                  // Gerade per Hover geöffnet: der Klick soll es nicht gleich wieder schließen
                  if (Date.now() - hoverSeit.current < 500) return
                  setMegaOffen((o) => !o)
                }}
              >
                Leistungen <Chevron />
              </button>
              <div id="mm-panel" className="mm-panel" hidden={!megaOffen}>
                <div className="mm-spalte">
                  <p className="mm-kopf">Leistungen</p>
                  <ul>{LEISTUNGEN.map(eintrag)}</ul>
                </div>
                <div className="mm-spalte">
                  <p className="mm-kopf">Für wen</p>
                  <ul>{ZIELGRUPPEN.map(eintrag)}</ul>
                </div>
                <div className="mm-karte">
                  <p className="mm-karte-titel">Kostenloses Erstgespräch</p>
                  <p className="mm-karte-text">30 Minuten per Google Meet. Wir klären, was dein Projekt wirklich braucht.</p>
                  <a href={BUCHUNG_URL} className="mm-karte-knopf" target="_blank" rel="noopener noreferrer" onClick={handleLinkClick}>
                    Termin auswählen
                  </a>
                  <Link href="/preise" className="mm-karte-link" onClick={handleLinkClick}>
                    Alle Preise ansehen →
                  </Link>
                </div>
              </div>
            </li>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>

          <a href={WA_HREF} className="nav-cta nav-cta-wa" target="_blank" rel="noopener noreferrer">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Auf WhatsApp schreiben
          </a>

          {/* Hamburger button */}
          <button
            className="nav-burger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={open}
          >
            <span className={`burger-line ${open ? 'open' : ''}`} />
            <span className={`burger-line ${open ? 'open' : ''}`} />
            <span className={`burger-line ${open ? 'open' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`mobile-menu ${open ? 'mobile-menu-open' : ''}`}>
        <ul className="mobile-links">
          <li className="mm-mobil">
            <button
              type="button"
              className="mm-mobil-knopf"
              aria-expanded={mobilLeistungen}
              aria-controls="mm-mobil-liste"
              onClick={() => setMobilLeistungen((o) => !o)}
            >
              Leistungen <Chevron />
            </button>
            <div id="mm-mobil-liste" className="mm-mobil-liste" hidden={!mobilLeistungen}>
              <p className="mm-kopf">Leistungen</p>
              <ul>{LEISTUNGEN.map(eintrag)}</ul>
              <p className="mm-kopf">Für wen</p>
              <ul>{ZIELGRUPPEN.map(eintrag)}</ul>
            </div>
          </li>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={handleLinkClick}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <a
          href={WA_HREF}
          className="btn mobile-cta"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleLinkClick}
        >
          Auf WhatsApp schreiben
        </a>
      </div>

      {/* Backdrop */}
      {open && <div className="mobile-backdrop" onClick={() => setOpen(false)} />}
    </>
  )
}
