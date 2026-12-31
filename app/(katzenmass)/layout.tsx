import type { Metadata } from 'next'
import { Sofia_Sans, Sofia_Sans_Semi_Condensed } from 'next/font/google'
import { BASE_URL } from '@/lib/jsonld'
import './katzenmass.css'

/**
 * Eigenes Root-Layout für den Beispiel-Shop „Katzenmaß“
 * (/beispiel-shopify-katzenbedarf).
 *
 * Ohne Navigation, Footer und Termin-Widget der Website: Der Shop ist ein
 * Schaustück aus der LinkedIn-Serie „Wenn das mein Shop wäre“ und hat eine
 * eigene Kopf- und Fußzeile. Die Produkte sind ausgedacht, deshalb noindex –
 * nicht in der robots.txt sperren, sonst kann Google das noindex nicht lesen.
 */
const text = Sofia_Sans({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--km-text', display: 'swap' })
const titel = Sofia_Sans_Semi_Condensed({ subsets: ['latin'], weight: '800', variable: '--km-titel', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  robots: { index: false, follow: true },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
}

export default function KatzenmassLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-DE">
      <body className={`${text.variable} ${titel.variable} km-body`}>
        <div className="km">{children}</div>
      </body>
    </html>
  )
}
