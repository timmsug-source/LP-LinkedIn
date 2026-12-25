'use client'

import { useEffect, useState } from 'react'

/**
 * Countdown der Black-Friday-Seite.
 *
 * Vor dem Start zählt er bis zum Beginn der Aktion, danach bis zu ihrem Ende,
 * danach meldet er, dass sie vorbei ist. Auf dem Server und im ersten Bild
 * stehen Striche statt Zahlen: Die Zeit des Servers und die des Browsers
 * weichen ab, gerechnet wird deshalb erst im Browser.
 */
type Phase = 'vorher' | 'laeuft' | 'vorbei'

function rest(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return [
    { wert: Math.floor(s / 86400), label: 'Tage' },
    { wert: Math.floor((s % 86400) / 3600), label: 'Std' },
    { wert: Math.floor((s % 3600) / 60), label: 'Min' },
    { wert: s % 60, label: 'Sek' },
  ]
}

export default function BfCountdown({ start, ende }: { start: string; ende: string }) {
  const [jetzt, setJetzt] = useState<number | null>(null)

  useEffect(() => {
    setJetzt(Date.now())
    const t = setInterval(() => setJetzt(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const beginn = new Date(start).getTime()
  const schluss = new Date(ende).getTime()
  const phase: Phase = jetzt === null || jetzt < beginn ? 'vorher' : jetzt <= schluss ? 'laeuft' : 'vorbei'
  const ziel = phase === 'vorher' ? beginn : schluss
  const felder = rest(jetzt === null ? 0 : ziel - jetzt)

  if (phase === 'vorbei') {
    return <p className="v2-bf-uhr-vorbei">Die Black-Friday-Aktion ist beendet.</p>
  }

  return (
    <div className="v2-bf-uhr" role="timer" aria-live="off">
      <span className="v2-bf-uhr-titel">{phase === 'vorher' ? 'Startet in' : 'Endet in'}</span>
      <ol className="v2-bf-uhr-felder">
        {felder.map((f) => (
          <li key={f.label}>
            <strong>{jetzt === null ? '--' : String(f.wert).padStart(2, '0')}</strong>
            <span>{f.label}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
