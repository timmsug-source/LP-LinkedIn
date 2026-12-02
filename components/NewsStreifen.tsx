import type { ReactNode } from 'react'
import Link from 'next/link'
import { getBeitraege } from '@/lib/hub/blog'

/**
 * Streifen unter dem Hero der Startseite: die drei neuesten Beiträge aus dem
 * Hub als Teaser. Gleiches Band und gleiches Raster wie der frühere
 * Vorteils-Streifen (`.v2-streifen`), damit Höhe und Porträt-Kante bleiben.
 *
 * Ist der Hub nicht erreichbar, zeigt der Streifen `ersatz` – der erste
 * Bildschirm soll nie ohne Band dastehen.
 */
export const ANZAHL_NEWS = 3

function kurzdatum(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })
}

function Pfeil() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
  )
}

export default async function NewsStreifen({ ersatz }: { ersatz: ReactNode }) {
  const posts = (await getBeitraege()).slice(0, ANZAHL_NEWS)

  return (
    <div className="v2-streifen v2-streifen--news">
      <div className="wrap">
        {posts.length === 0 ? ersatz : (
          <ul className="v2-streifen-liste v2-news" aria-label="Neueste SEO-News">
            <li className="v2-news-kopf">
              <span className="v2-streifen-titel"><span className="v2-news-punkt" aria-hidden="true" />Top SEO-News</span>
              <span className="v2-streifen-text">
                Was sich bei Google und in KI-Suchen gerade ändert.{' '}
                <Link href="/blog" className="v2-news-alle">Alle Beiträge <Pfeil /></Link>
              </span>
            </li>
            {posts.map((post) => (
              <li key={post.slug} className="v2-news-eintrag">
                <span className="v2-news-meta">
                  <time dateTime={post.published_at}>{kurzdatum(post.published_at)}</time>
                  {post.category && <> · {post.category}</>}
                </span>
                <Link href={`/blog/${post.slug}`} className="v2-news-titel">{post.title}</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
