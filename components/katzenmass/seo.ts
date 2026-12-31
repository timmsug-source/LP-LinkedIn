import type { Metadata } from 'next'
import { BASE_URL } from '@/lib/jsonld'
import { VORSCHAU } from './daten'

/**
 * Metadaten der Beispielseiten. noindex, follow steht im Layout der Gruppe.
 * Bewusst ohne strukturierte Daten: Die Produkte gibt es nicht.
 */
export function seitenMeta({ pfad, title, description, h1 }: { pfad: string; title: string; description: string; h1: string }): Metadata {
  const url = `${BASE_URL}${pfad}`
  const vorschauTitel = `Beispiel-Shop Katzenmaß: ${h1}`
  const bild = `${BASE_URL}${VORSCHAU}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'de_DE',
      url,
      siteName: 'Timm Schurig – SEO & Webdesign',
      title: vorschauTitel,
      description,
      images: [{ url: bild, width: 1200, height: 630, alt: vorschauTitel }],
    },
    twitter: { card: 'summary_large_image', title: vorschauTitel, description, images: [bild] },
  }
}
