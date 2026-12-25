import type { Metadata } from 'next'
import { Inter, Fraunces } from 'next/font/google'
import './beispiele.css'

/**
 * Eigenes Root-Layout für die Beispiel-Landingpages (/chatgpt-ads-beispiel-…).
 *
 * Bewusst ohne Navigation, Footer und Design der Website: Echte
 * Anzeigen-Landingpages lenken nicht ab, sie führen zu genau einer Handlung.
 * Die Seiten zeigen fiktive Marken und sind deshalb für Suchmaschinen
 * gesperrt und nicht in der Sitemap.
 */
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' })

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
}

export default function BeispieleLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-DE">
      <body className={`${inter.variable} ${fraunces.variable} lp-body`}>{children}</body>
    </html>
  )
}
