'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import './termin-widget.css'

/**
 * Termin-Widget unten rechts: kleine Karte mit Foto, Angebot und zwei Wegen,
 * Kontakt aufzunehmen.
 *
 * - „Termin auswählen“ öffnet die Buchungsseite der Google-Kalender-
 *   Terminplanung eingebettet in einem Dialog. Google legt den Meet-Link beim
 *   Buchen automatisch an.
 * - „Per WhatsApp schreiben“ für alle, die lieber erst kurz schreiben.
 *
 * Die Karte öffnet sich nur auf Klick. Von selbst erscheint lediglich eine
 * kleine Sprechblase neben dem Foto (nach 4 s, einmal pro Sitzung), mit dem
 * Erreichbarkeits-Hinweis aus erreichbarkeit(). Wer sie wegklickt oder das
 * Widget benutzt, sieht sie in der Sitzung nicht wieder. Mobil blendet sie
 * sich nach 8 s selbst aus, damit sie nicht dauerhaft Inhalt verdeckt.
 */

/** Embed-Adresse der Buchungsseite (Kurzlink: calendar.app.google/VUAH6FDkmzgWv3tcA) */
const BUCHUNG_EMBED =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ23tU4uA2whpNMS_nHzermOJo2liyY8ALxIe-qeCLi89xM2oRgwbOtN2fIEugfMY6oh0STO_IrL?gv=true'
const BUCHUNG_URL = 'https://calendar.app.google/VUAH6FDkmzgWv3tcA'

const SPEICHER = 'tw-status'

/** Ehrlicher Hinweis nach Wochentag und Uhrzeit (Ortszeit des Besuchers) */
function erreichbarkeit(): { text: string; jetzt: boolean } {
  const d = new Date()
  const tag = d.getDay() // 0 So … 6 Sa
  const stunde = d.getHours()
  const werktag = tag >= 1 && tag <= 5
  if (werktag && stunde < 18) return { text: 'Timm ist heute erreichbar.', jetzt: true }
  if (tag >= 1 && tag <= 4) return { text: 'Timm ist morgen wieder erreichbar.', jetzt: false }
  return { text: 'Timm ist ab Montag wieder erreichbar.', jetzt: false }
}

/* Texte: allgemein für die ganze Website, eigene Fassung für /shopify */
const TEXTE = {
  allgemein: {
    rolle: 'SEO & Webdesign · Langenfeld',
    text: 'Wir schauen gemeinsam, wo du bei Google und in KI-Antworten stehst. Du bekommst eine ehrliche Einschätzung und konkrete nächste Schritte.',
    wa: 'Hallo Timm, ich bin über deine Website auf dich gestoßen und würde gerne kurz über mein Projekt sprechen.',
    teaser: 'Kostenloses Erstgespräch? Such dir einfach einen Termin aus.',
  },
  shopify: {
    rolle: 'Shopify SEO & GEO · Langenfeld',
    text: 'Wir schauen gemeinsam auf deinen Shop, bei Google und in KI-Antworten. Du bekommst eine ehrliche Einschätzung und konkrete nächste Schritte.',
    wa: 'Hallo Timm, ich habe einen Shopify-Shop und würde gerne über SEO sprechen.',
    teaser: 'Kostenloser Shop-Check? Such dir einfach einen Termin aus.',
  },
}

export default function TerminWidget() {
  const pfad = usePathname() ?? ''
  const t = pfad.startsWith('/shopify') ? TEXTE.shopify : TEXTE.allgemein
  const [offen, setOffen] = useState(false)
  const [buchung, setBuchung] = useState(false)
  const [geladen, setGeladen] = useState(false)
  const schliessenRef = useRef<HTMLButtonElement>(null)
  const ausloeserRef = useRef<HTMLButtonElement>(null)
  const waHref = 'https://wa.me/4915229515030?text=' + encodeURIComponent(t.wa)

  const [teaser, setTeaser] = useState(false)
  const [status, setStatus] = useState<{ text: string; jetzt: boolean } | null>(null)

  // Status erst im Browser bestimmen (Uhrzeit des Besuchers, kein Hydration-Konflikt)
  useEffect(() => { setStatus(erreichbarkeit()) }, [])

  // Sprechblase einmal pro Sitzung nach 4 s; mobil nach 8 s wieder ausblenden
  useEffect(() => {
    if (sessionStorage.getItem(SPEICHER)) return
    const mobil = !window.matchMedia('(min-width: 900px)').matches
    let aus: number | undefined
    const rein = window.setTimeout(() => {
      setTeaser(true)
      if (mobil) aus = window.setTimeout(() => setTeaser(false), 8000)
    }, 4000)
    return () => { window.clearTimeout(rein); window.clearTimeout(aus) }
  }, [])

  const merken = () => sessionStorage.setItem(SPEICHER, 'bedient')

  const umschalten = () => {
    merken()
    setTeaser(false)
    setOffen((o) => !o)
  }

  const teaserWeg = () => {
    merken()
    setTeaser(false)
  }

  const buchungSchliessen = useCallback(() => {
    setBuchung(false)
    ausloeserRef.current?.focus()
  }, [])

  // Dialog: Esc schließt, Fokus auf den Schließen-Knopf, Seite scrollt nicht mit
  useEffect(() => {
    if (!buchung) return
    schliessenRef.current?.focus()
    const vorher = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const taste = (e: KeyboardEvent) => { if (e.key === 'Escape') buchungSchliessen() }
    window.addEventListener('keydown', taste)
    return () => {
      document.body.style.overflow = vorher
      window.removeEventListener('keydown', taste)
    }
  }, [buchung, buchungSchliessen])

  return (
    <>
      <div className="tw" data-offen={offen}>
        {offen && (
          <section className="tw-karte" aria-labelledby="tw-titel">
            <div className="tw-kopf">
              <Image src="/bilder/timm/timm-avatar-anzug.webp" alt="" width={44} height={44} className="tw-foto" />
              <div>
                <p className="tw-name">Timm Schurig</p>
                <p className="tw-rolle">{t.rolle}</p>
              </div>
              <button type="button" className="tw-x" aria-label="Karte schließen" onClick={umschalten}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>

            <h2 id="tw-titel" className="tw-titel">Kostenloses Erstgespräch: 30 Minuten</h2>
            <p className="tw-text">{t.text}</p>

            <ul className="tw-fakten">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" /></svg>
                Per Google Meet, der Link kommt automatisch
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                Unverbindlich, kein Verkaufsgespräch
              </li>
            </ul>

            <button ref={ausloeserRef} type="button" className="tw-knopf" onClick={() => { setGeladen(false); setBuchung(true) }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5" /><path d="M3 9.5h18M8 3v3M16 3v3" /></svg>
              Termin auswählen
            </button>
            <a className="tw-knopf tw-knopf--wa" href={waHref} target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.16-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.06.89.9-2.98-.2-.31a8.2 8.2 0 1 1 6.84 3.73Zm4.5-6.14c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.47-.29Z" /></svg>
              Lieber per WhatsApp schreiben
            </a>
          </section>
        )}

        <div className="tw-zeile">
          {teaser && !offen && status && (
            <div className="tw-teaser">
              <button type="button" className="tw-teaser-text" onClick={umschalten}>
                <strong>{status.text}</strong>
                <span>{t.teaser}</span>
              </button>
              <button type="button" className="tw-teaser-x" aria-label="Hinweis ausblenden" onClick={teaserWeg}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
          )}
          <div className={`tw-ausloeser-rahmen${!offen && status?.jetzt ? ' tw-ausloeser-rahmen--live' : ''}`}>
            <button
              type="button"
              className="tw-ausloeser"
              aria-expanded={offen}
              aria-label={offen ? 'Terminkarte einklappen' : 'Kostenloses Erstgespräch: Karte öffnen'}
              onClick={umschalten}
            >
              {offen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              ) : (
                <Image src="/bilder/timm/timm-avatar-anzug.webp" alt="" width={64} height={64} className="tw-ausloeser-foto" />
              )}
            </button>
            {!offen && status && (
              <span className={`tw-punkt${status.jetzt ? '' : ' tw-punkt--spaeter'}`} aria-hidden="true" />
            )}
          </div>
        </div>
      </div>

      {buchung && (
        <div className="tw-dialog-hinter" onClick={buchungSchliessen}>
          <div
            className="tw-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tw-dialog-titel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tw-dialog-kopf">
              <p id="tw-dialog-titel">Termin auswählen</p>
              <a href={BUCHUNG_URL} target="_blank" rel="noopener noreferrer" className="tw-dialog-link">In neuem Tab öffnen</a>
              <button ref={schliessenRef} type="button" className="tw-x" aria-label="Terminauswahl schließen" onClick={buchungSchliessen}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <div className="tw-dialog-rahmen">
              {!geladen && <p className="tw-laedt">Kalender lädt …</p>}
              <iframe
                src={BUCHUNG_EMBED}
                title="Terminbuchung Google Kalender: Kostenloses Erstgespräch mit Timm Schurig"
                onLoad={() => setGeladen(true)}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
