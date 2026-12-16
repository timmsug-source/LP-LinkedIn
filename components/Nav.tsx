'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

/* Links fest im Code statt aus dem CMS. Die Sprungmarken gehören zu den
   Sektionen der Startseite (Shopify-Ausrichtung, Dezember 2026) – von anderen
   Seiten aus führen sie dorthin zurück. */
const LINKS = [
  { label: 'Beispiele', href: '/#story' },
  { label: 'Leistungen', href: '/#leistungen' },
  { label: 'Case', href: '/#case' },
  { label: 'Angebot', href: '/#angebot' },
  { label: 'Blog', href: '/blog' },
]

const WA_HREF = `https://wa.me/4915229515030?text=${encodeURIComponent('Hallo Timm, ich bin über deine Website auf dich gestoßen und würde gerne kurz über mein Projekt sprechen.')}`

export default function Nav() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(!isHome)
  const [open, setOpen] = useState(false)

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

  const handleLinkClick = () => setOpen(false)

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
            {isHome && <span className="nav-label">Shopify SEO</span>}
          </Link>

          {/* Desktop links */}
          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>

          {/* Startseite: Shop-Check als Hauptziel, bleibt auch mobil sichtbar.
              Alle anderen Seiten behalten den WhatsApp-Knopf. */}
          {isHome ? (
            <a href="#check" className="nav-cta nav-cta-check" onClick={handleLinkClick}>
              <span className="nav-cta-lang">Kostenloser </span>Shop-Check
            </a>
          ) : (
            <a href={WA_HREF} className="nav-cta nav-cta-wa" target="_blank" rel="noopener noreferrer">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Auf WhatsApp schreiben
            </a>
          )}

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
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={handleLinkClick}>{l.label}</Link>
            </li>
          ))}
        </ul>
        {isHome ? (
          <a href="#check" className="btn mobile-cta" onClick={handleLinkClick}>
            Kostenloser Shop-Check
          </a>
        ) : (
          <a
            href={WA_HREF}
            className="btn mobile-cta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
          >
            Auf WhatsApp schreiben
          </a>
        )}
      </div>

      {/* Backdrop */}
      {open && <div className="mobile-backdrop" onClick={() => setOpen(false)} />}
    </>
  )
}
