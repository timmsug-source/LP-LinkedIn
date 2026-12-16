'use client'

import Link from 'next/link'
import { useId, useState } from 'react'
import { IconHaken, IconPfeil } from './Icons'

/**
 * Formular für den kostenlosen Shop-Check.
 *
 * Wie das Audit-Formular der übrigen Seiten hat es kein Ziel auf dem Server:
 * Die Angaben werden zu einer WhatsApp-Nachricht, die sich in einem neuen
 * Tab öffnet. Der Besucher schickt sie dort selbst ab. Soll die Anfrage
 * später direkt im Hub landen, ändert sich nur `absenden`.
 */
const WA_NUMMER = '4915229515030'

export default function ShopCheckFormular() {
  const id = useId()
  const [status, setStatus] = useState<'offen' | 'gesendet'>('offen')
  const [waLink, setWaLink] = useState('')

  function absenden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const daten = new FormData(e.currentTarget)
    const shop = String(daten.get('shop') ?? '').trim()
    const email = String(daten.get('email') ?? '').trim()
    const name = String(daten.get('name') ?? '').trim()

    const zeilen = ['Hallo Timm, ich hätte gerne den kostenlosen Shop-Check.', '', `Shop: ${shop}`, `E-Mail: ${email}`]
    if (name) zeilen.push(`Name: ${name}`)

    const link = `https://wa.me/${WA_NUMMER}?text=${encodeURIComponent(zeilen.join('\n'))}`
    setWaLink(link)
    setStatus('gesendet')
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  if (status === 'gesendet') {
    return (
      <div className="h-form-erfolg" role="status">
        <span className="h-form-erfolg-icon"><IconHaken groesse={22} /></span>
        <p className="h-form-erfolg-titel">Fast geschafft</p>
        <p>
          Deine Anfrage ist in WhatsApp vorbereitet. Schick die Nachricht dort ab, dann
          bekommst du dein Video innerhalb von 48 Stunden.
        </p>
        <p className="h-form-erfolg-klein">
          WhatsApp hat sich nicht geöffnet?{' '}
          <a href={waLink} target="_blank" rel="noopener noreferrer">Nachricht hier öffnen</a>
          {' · '}
          <button type="button" className="h-link-knopf" onClick={() => setStatus('offen')}>
            Angaben ändern
          </button>
        </p>
      </div>
    )
  }

  return (
    <form className="h-form" onSubmit={absenden}>
      <div className="h-form-feld h-form-feld--breit">
        <label htmlFor={`${id}-shop`}>Shop-URL <span aria-hidden="true">*</span></label>
        <input id={`${id}-shop`} name="shop" type="url" required placeholder="https://dein-shop.de" autoComplete="url" inputMode="url" />
      </div>
      <div className="h-form-feld">
        <label htmlFor={`${id}-email`}>E-Mail <span aria-hidden="true">*</span></label>
        <input id={`${id}-email`} name="email" type="email" required placeholder="du@dein-shop.de" autoComplete="email" />
      </div>
      <div className="h-form-feld">
        <label htmlFor={`${id}-name`}>Name <span className="h-form-optional">(optional)</span></label>
        <input id={`${id}-name`} name="name" type="text" autoComplete="name" />
      </div>
      <div className="h-form-check">
        <input id={`${id}-ds`} name="datenschutz" type="checkbox" required />
        <label htmlFor={`${id}-ds`}>
          Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage genutzt und
          über WhatsApp übermittelt werden. Mehr in der{' '}
          <Link href="/datenschutz">Datenschutzerklärung</Link>.
        </label>
      </div>
      <button type="submit" className="h-knopf h-knopf--primaer h-form-senden">
        Kostenlosen Shop-Check anfordern <IconPfeil groesse={16} />
      </button>
      <p className="h-form-hinweis">Mit * markierte Felder sind Pflicht. Der Versand öffnet WhatsApp in einem neuen Tab.</p>
    </form>
  )
}
