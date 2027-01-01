import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { marked } from 'marked'

marked.use({ gfm: true, breaks: true })
import { artikelHtml, getBeitrag, getBeitraege } from '@/lib/hub/blog'
import { cms } from '@/lib/hub/markierung'
import { BASE_URL, articleSchema, breadcrumbSchema } from '@/lib/jsonld'
import { buildToc } from '@/lib/toc'
import { extractFaq, faqSchema } from '@/lib/faq'
import { extractHowTo, howToSchema } from '@/lib/howto'
import PostToc from './toc'
import MobilCta from './mobil-cta'
import Lesefortschritt from './lesefortschritt'
import BuchenKnopf, { BUCHUNG_URL } from '@/components/BuchenKnopf'

interface Props { params: Promise<{ slug: string }> }

// 0 bedeutete: jeder Aufruf rendert neu und fragt die Datenbank ab. Genau
// deshalb lagen alle Blogbeiträge im Audit bei 0,5–1 s Antwortzeit. Mit 300
// erscheinen Änderungen an einem Beitrag nach spätestens fünf Minuten.
export const revalidate = 300

export async function generateStaticParams() {
  const posts = await getBeitraege()
  return posts.map((p) => ({ slug: p.slug }))
}

/** Id eines Beitragsfeldes für den visuellen Editor im Hub. */
const feld = (slug: string, name: string) => `@blog/${slug}/${name}`

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getBeitrag(slug)
  if (!post) return { title: 'Nicht gefunden' }

  const metaTitle = post.seo_title || post.title
  const metaDescription = post.seo_description || post.excerpt || ''
  const canonicalUrl = `${BASE_URL}/blog/${slug}`

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: metaTitle,
      description: metaDescription,
      locale: 'de_DE',
      siteName: 'Timm Schurig – SEO & Webdesign',
      publishedTime: post.published_at,
      modifiedTime: post.published_at,
      authors: ['Timm Schurig'],
      images: post.cover_image
        ? [{ url: post.cover_image, width: 1200, height: 630, alt: metaTitle }]
        : [{ url: `${BASE_URL}/bilder/timm/timm.png`, width: 1200, height: 630, alt: metaTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [post.cover_image || `${BASE_URL}/bilder/timm/timm.png`],
    },
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const [post, allPosts] = await Promise.all([getBeitrag(slug), getBeitraege()])
  if (!post) notFound()

  // Im Hub ausgewählte Empfehlungen (Slugs); ohne Auswahl die neuesten anderen.
  // Höchstens zwei – mit drei wurden die Karten neben dem Inhaltsverzeichnis zu schmal.
  let related: typeof allPosts = []
  if (post.related_posts.length > 0) {
    related = post.related_posts
      .map((s) => allPosts.find((p) => p.slug === s))
      .filter((p): p is NonNullable<typeof p> => !!p && p.slug !== slug)
  }
  if (related.length === 0) {
    related = allPosts.filter((p) => p.slug !== slug)
  }
  related = related.slice(0, 2)

  // Der Blog-Editor im Hub speichert HTML. Älterer Text in Markdown (beginnt
  // nicht mit '<') wird weiterhin umgewandelt. Danach bleibt nur stehen, was
  // ein Artikel braucht – siehe artikelHtml().
  const content = post.content ?? ''
  const rawHtml = artikelHtml(content.trimStart().startsWith('<') ? content : (marked(content) as string))

  function buildHtmlWithCta(source: string): string {
    if (!post?.cta_enabled) return source

    const headline = post.cta_headline || 'Bereit für mehr Sichtbarkeit?'
    const btnText = post.cta_button_text || 'Kostenloses Erstgespräch'
    /* Alle Knöpfe führen zur Terminbuchung. Beiträge, die im CMS noch auf die
       Kontaktsektion zeigen (#anfrage, älter #kontakt), werden umgebogen. */
    const hubHref = post.cta_button_href || ''
    const btnHref = !hubHref || /^\/#(anfrage|kontakt)$/.test(hubHref) ? BUCHUNG_URL : hubHref
    const btnZiel = btnHref.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''

    const ctaHtml = [
      '<div class="post-cta">',
      '<div class="post-cta-img-wrap">',
      '<img src="/bilder/timm/timm.png" alt="Timm Schurig" class="post-cta-img" loading="lazy" />',
      '</div>',
      '<div class="post-cta-text">',
      '<p class="post-cta-label">Kostenlos &amp; unverbindlich</p>',
      '<p class="post-cta-headline">' + headline + '</p>',
      '</div>',
      '<a href="' + btnHref + '"' + btnZiel + ' class="post-cta-btn">',
      '<span>' + btnText + '</span>',
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      '</a>',
      '</div>',
    ].join('')

    const MARKER = '<div data-cta-block=""></div>'
    if (source.includes(MARKER)) return source.replaceAll(MARKER, ctaHtml)

    const position = post.cta_position ?? 0
    if (position < 1) return source

    const tag = '</p>'
    let insertAt = -1, count = 0, search = 0
    while (count < position) {
      const found = source.indexOf(tag, search)
      if (found === -1) break
      insertAt = found + tag.length; search = insertAt; count++
    }
    if (insertAt < 0 || insertAt >= source.length - 50) return source + ctaHtml
    return source.slice(0, insertAt) + ctaHtml + source.slice(insertAt)
  }

  // Tabellen in einen scrollbaren Rahmen packen, damit sie auf dem Handy
  // nicht das Layout sprengen.
  const withTables = buildHtmlWithCta(rawHtml)
    .replaceAll('<table', '<div class="table-scroll"><table')
    .replaceAll('</table>', '</table></div>')

  // IDs an die Überschriften hängen und daraus das Inhaltsverzeichnis bauen.
  const { html, toc } = buildToc(withTables)

  // articleSchema erwartet den Google-Text als meta_description – im Hub heißt das Feld seo_description
  const ldArticle = articleSchema({ ...post, meta_description: post.seo_description || null })
  const ldBreadcrumb = breadcrumbSchema([
    { name: 'Startseite', url: BASE_URL },
    { name: 'Blog', url: `${BASE_URL}/blog` },
    { name: post.title, url: `${BASE_URL}/blog/${slug}` },
  ])

  // Beiträge mit einem FAQ-Abschnitt bekommen zusätzlich FAQPage-Markup.
  // Ab zwei Paaren – ein einzelnes ergibt als FAQ-Seite keinen Sinn.
  const faq = extractFaq(html)
  const ldFaq = faq.length >= 2 ? faqSchema(faq) : null

  // Anleitung nur, wenn der Beitrag eine Liste ausdrücklich als solche markiert
  // hat (<ol class="howto">) – siehe lib/howto.ts.
  const howto = extractHowTo(html)
  const ldHowTo = howto ? howToSchema(howto, `${BASE_URL}/blog/${slug}`) : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldBreadcrumb) }}
      />
      {ldFaq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ldFaq) }}
        />
      )}
      {ldHowTo && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ldHowTo) }}
        />
      )}

      <article className="post-wrap" itemScope itemType="https://schema.org/Article">
        {/* Kopf, Titelbild, Verzeichnis und Text liegen bewusst alle direkt im
            Grid: am Desktop landen Kopf/Bild/Text in der rechten Spalte und das
            Verzeichnis daneben, ohne Grid steht es in genau der Reihenfolge
            untereinander, in der man es auf dem Handy lesen will. */}
        <div className="post-grid">
          <div className="post-header">
            <div role="navigation" aria-label="Breadcrumb" className="post-breadcrumb">
              <Link href="/blog">← Alle Beiträge</Link>
            </div>
            <time className="blog-date" dateTime={post.published_at} itemProp="datePublished" {...cms(feld(slug, 'published_at'), 'feld')}>
              {formatDate(post.published_at)}
            </time>
            <h1 className="post-title" itemProp="headline" {...cms(feld(slug, 'title'))}>{post.title}</h1>
            {post.excerpt && <p className="post-excerpt" itemProp="description" {...cms(feld(slug, 'excerpt'))}>{post.excerpt}</p>}
            <div className="post-author" itemProp="author" itemScope itemType="https://schema.org/Person">
              {/* Dasselbe Foto wie in „Über mich“. Der runde Rahmen schneidet
                  das Gesicht aus, das Bild darin ist größer und verschoben. */}
              <span className="post-author-img">
                <Image src="/bilder/timm/TS-Anzug-Website.webp" alt="Timm Schurig" width={80} height={107} itemProp="image" />
              </span>
              <span className="post-author-name" itemProp="name">Timm Schurig</span>
              <span className="post-author-role">SEO & Webdesign Freelancer</span>
            </div>
          </div>

          {/* Echtes <img> statt CSS-Hintergrund: Unter dem Rand des Kastens
              wiederholte sich der Hintergrund und zeigte an den Kanten einen
              Streifen der gegenüberliegenden Bildseite. Als Bild bekommt es
              außerdem die Beschreibung aus dem Hub als Alt-Text und ist für
              Suchmaschinen sichtbar. Es steht im ersten Bildschirm, deshalb
              ohne Lazy Loading und mit hoher Priorität. */}
          {/* Kennzeichnung darunter: Die Titelbilder sind KI-generiert, und das
              soll für Leser auf den ersten Blick erkennbar sein. */}
          {post.cover_image && (
            <figure className="post-cover-figur">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="post-cover"
                src={post.cover_image}
                alt={post.cover_alt || ''}
                width={1600}
                height={900}
                fetchPriority="high"
                decoding="async"
                itemProp="image"
                {...cms(feld(slug, 'cover_image'), 'bild')}
              />
              <figcaption className="post-cover-hinweis">Bild: KI-generiert</figcaption>
            </figure>
          )}

          <aside className="post-aside">
            <PostToc items={toc} />
            {/* Bleibt mit dem Verzeichnis stehen, während man liest. Nur am
                Desktop sichtbar – auf dem Handy stünde die Karte sonst noch vor
                dem ersten Absatz des Artikels. Dort übernimmt MobilCta. */}
            <div className="post-aside-cta">
              <p className="post-aside-cta-label">Kostenlos &amp; unverbindlich</p>
              <p className="post-aside-cta-titel">Wie sichtbar ist dein Unternehmen?</p>
              <p className="post-aside-cta-text">
                Ich prüfe deine Website und deine Sichtbarkeit bei Google und in KI-Suchen –
                und zeige dir, was sich am meisten lohnt.
              </p>
              <BuchenKnopf />
            </div>
          </aside>

          <div className="post-main">
            <div
              className="post-content"
              itemProp="articleBody"
              {...cms(feld(slug, 'content'), 'feld')}
              dangerouslySetInnerHTML={{ __html: html }}
            />

            {/* Weitere Ratgeber */}
            {related.length > 0 && (
              <section className="related-section related-section--inline" aria-label="Weitere Artikel">
                <div className="related-head">
                  <h2 className="label">Weitere Ratgeber</h2>
                </div>
                <div className="related-grid">
                  {related.map((p) => (
                    <article key={p.slug} className="blog-card">
                      {p.cover_image && (
                        <div className="blog-card-img">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.cover_image} alt={p.title} width={640} height={360} loading="lazy" />
                        </div>
                      )}
                      {/* Bewusst ohne Anrisstext: Die Karten stehen hier in der
                          schmalen Textspalte, drei nebeneinander. Mit Auszug
                          werden sie zu drei hohen, kaum lesbaren Säulen –
                          Datum und Titel reichen für die Auswahl. */}
                      <div className="blog-card-body">
                        <time className="blog-date" dateTime={p.published_at}>{formatDate(p.published_at)}</time>
                        <h2 className="blog-card-title">
                          <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                        </h2>
                        <span className="blog-card-cta" aria-hidden="true">
                          Weiterlesen
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <div className="post-footer">
              <Link href="/blog" className="btn-ghost">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
                Alle Beiträge
              </Link>
              <BuchenKnopf label="Erstgespräch buchen" />
            </div>
          </div>
        </div>
      </article>

      <MobilCta />
      <Lesefortschritt />

      <footer>
        <p className="foot-copy">© {new Date().getFullYear()} Timm Schurig · SEO & Webdesign Freelancer · Langenfeld</p>
        <div className="foot-links">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <a href="https://www.linkedin.com/in/timm-schurig/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </footer>
    </>
  )
}
