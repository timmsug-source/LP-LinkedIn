import Link from 'next/link'
import { Fragen, Fuss, Hinweisleiste, Katze, Kopf } from '@/components/katzenmass/Bausteine'
import { BASIS, BEREICHSBILD, FRAGEN_START, HERO, KATEGORIE, RAND_CM, STARTSEITE, karloBild, type Bild } from '@/components/katzenmass/daten'
import { seitenMeta } from '@/components/katzenmass/seo'

const H1 = 'Katzenbedarf, der zu deiner Katze passt'

export const metadata = seitenMeta({
  pfad: BASIS,
  title: 'Katzenbedarf nach Maß: Kratzbäume, Näpfe & mehr | Katzenmaß',
  description: 'Katzenbedarf, ausgewählt nach Größe und Gewicht deiner Katze: Kratzbäume, Katzentoiletten, Näpfe und Schlafplätze mit genauen Maßen zum Vergleichen.',
  h1: H1,
})

const GEWICHTE = [
  { titel: 'Bis 4\u00a0kg', skala: 0.76, text: 'Kitten, Siam, Devon Rex. Stamm ab 9\u00a0cm, Liegefläche ab 35\u00a0cm.' },
  { titel: '4 bis 6\u00a0kg', skala: 0.96, text: 'Die meisten Hauskatzen, Britisch Kurzhaar. Stamm ab 12\u00a0cm, Liegefläche ab 40\u00a0cm.' },
  { titel: 'Über 6\u00a0kg', skala: 1.22, text: 'Maine Coon, Norwegische Waldkatze, Ragdoll. Stamm ab 15\u00a0cm, Liegefläche ab 45\u00a0cm.', ziel: KATEGORIE },
]

const BEREICHE: { titel: string; text: string; bild: Bild; alt: string; ziel?: string }[] = [
  { titel: 'Kratzbäume', text: 'Vom 90-cm-Podest bis deckenhoch', bild: BEREICHSBILD.kratz, alt: 'Kratzbaum mit Höhle und Liegemulde', ziel: KATEGORIE },
  { titel: 'Katzentoiletten & Streu', text: 'Offen, mit Haube, XXL', bild: BEREICHSBILD.klo, alt: 'Offene Katzentoilette mit hohem Rand und Streuschaufel' },
  { titel: 'Näpfe & Trinkbrunnen', text: 'Keramik und Edelstahl, flach und breit', bild: BEREICHSBILD.napf, alt: 'Trinkbrunnen und Futternapf aus Keramik' },
  { titel: 'Katzenbetten & Höhlen', text: 'Waschbar bei 40\u00a0°C, 45 bis 70\u00a0cm', bild: BEREICHSBILD.bett, alt: 'Rundes Katzenbett mit hohem Rand' },
  { titel: 'Katzenspielzeug', text: 'Zum Jagen, Tragen und Zerlegen', bild: BEREICHSBILD.spiel, alt: 'Filzbälle und Sisalrolle als Katzenspielzeug' },
  { titel: 'Transportboxen', text: 'Für Tierarzt, Auto und Bahn, bis 10\u00a0kg', bild: BEREICHSBILD.box, alt: 'Transportbox für Katzen mit Gittertür' },
]

const MASSE = [
  { titel: 'Stammdurchmesser', text: 'Eine große Katze umgreift den Stamm mit beiden Vorderpfoten. Ist er zu dünn, rutscht sie ab und nimmt das Sofa.' },
  { titel: 'Liegefläche', text: 'Gemessen wird innen, also der Platz, der wirklich nutzbar ist.' },
  { titel: 'Eigengewicht', text: 'Was schwer ist, wackelt weniger, wenn die Katze im Sprung landet.' },
  { titel: 'Belastbarkeit je Ebene', text: 'Wichtig, sobald zwei Katzen denselben Platz wollen.' },
]

const GRUNDAUSSTATTUNG = [
  { titel: 'Kratzbaum oder Kratzstamm', text: 'So hoch, dass sich die Katze ganz ausstrecken kann, und in der Nähe ihres Schlafplatzes.', ziel: KATEGORIE },
  { titel: 'Katzentoiletten', text: 'Eine pro Katze plus eine zusätzliche, in verschiedenen Räumen. Für eine Katze also zwei.' },
  { titel: 'Futternapf und Wassernapf', text: 'Flach und breit, damit die Schnurrhaare nicht anstoßen. Wasser steht am besten nicht direkt neben dem Futter.' },
  { titel: 'Schlafplatz', text: 'Einer in der Höhe, einer zum Verstecken. Den Rest sucht sich die Katze selbst aus.' },
  { titel: 'Spielzeug', text: 'Wenige Teile, die du wegräumst und abwechselst. Angeln nur, wenn du dabei bist.' },
  { titel: 'Transportbox', text: 'Mit Öffnung oben. So hebst du auch eine Katze hinein, die nicht zum Tierarzt will.' },
]

const RATGEBER = [
  'Welcher Kratzbaum passt zu einer Maine Coon?',
  'Wie viele Katzentoiletten brauche ich?',
  'Die Katze kratzt am Sofa: Was hilft?',
  'Kratzbaum an der Wand sichern, ohne den Putz zu ruinieren',
]

/** Pixel pro cm im Regal der Startseite; passt zu Messlatte und Wandverlauf. */
const REGAL_PX = 2.2

const massbild = karloBild(160, 'grau')

export default function Startseite() {
  return (
    <>
      <Hinweisleiste />
      <Kopf />
      <main>
        <section className="km-hero">
          <div className="km-hero-text">
            <h1>{H1}</h1>
            <p>Kratzbäume, Toiletten, Näpfe und Schlafplätze, sortiert nach Größe und Gewicht deiner Katze.</p>
            <a href="#groesse" className="km-knopf">Größe deiner Katze wählen</a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="km-hero-bild"
            src={HERO.src}
            width={HERO.breite}
            height={HERO.hoehe}
            fetchPriority="high"
            alt="Drei Kratzbäume von 100, 180 und 160&nbsp;cm Höhe vor einer blau gestrichenen Wand mit Messlatte und Kreidezeichnungen von Katzen"
          />
        </section>

        <section id="groesse" className="km-abschnitt km-abstand-88">
          <div className="km-breite">
            <h2 className="km-h2 km-h2-12">Wie groß ist deine Katze?</h2>
            <p className="km-einleitung-640">Eine Maine Coon kann doppelt so viel wiegen wie eine Siamkatze. Such dir das Gewicht aus, dann siehst du nur, was trägt und genug Platz bietet.</p>
          </div>
        </section>
        <section aria-label="Einstieg nach Gewicht" className="km-gewichte">
          <div className="km-gewichte-raster">
            {GEWICHTE.map((g) => {
              const inhalt = (
                <>
                  <Katze skala={g.skala} />
                  <div>
                    <h3>{g.titel}</h3>
                    <p>{g.text}</p>
                    <span className={g.ziel ? 'km-gewicht-link' : undefined}>{g.ziel ? 'Kratzbaum für große Katzen' : 'Im Beispiel nicht ausgebaut'}</span>
                  </div>
                </>
              )
              return g.ziel
                ? <Link key={g.titel} href={g.ziel} className="km-gewicht">{inhalt}</Link>
                : <div key={g.titel} className="km-gewicht">{inhalt}</div>
            })}
          </div>
        </section>

        <section id="bereiche" className="km-abschnitt km-abstand-96">
          <div className="km-breite">
            <h2 className="km-h2 km-h2-32">Katzenbedarf nach Bereich</h2>
            <div className="km-bereiche">
              {BEREICHE.map((b) => {
                const inhalt = (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.bild.src} width={b.bild.breite} height={b.bild.hoehe} loading="lazy" alt={b.alt} className="km-bild-4-3" />
                    <h3>{b.titel}</h3>
                    <p>{b.text}</p>
                  </>
                )
                return b.ziel
                  ? <Link key={b.titel} href={b.ziel}>{inhalt}</Link>
                  : <div key={b.titel}>{inhalt}</div>
              })}
            </div>
          </div>
        </section>

        <section className="km-abschnitt-voll km-abstand-104">
          <div className="km-regal-kopf">
            <div>
              <h2 className="km-h2 km-h2-10">Kratzbäume im gleichen Maßstab</h2>
              <p>Alle Kratzbäume sind im selben Maßstab dargestellt. Was hier größer aussieht, wäre auch zu Hause größer.</p>
            </div>
            <Link href={KATEGORIE}>Alle Kratzbäume für große Katzen</Link>
          </div>
          <div className="km-regal">
            <div className="km-regal-raster">
              <svg width="74" height="660" viewBox="0 0 74 660" aria-hidden="true" className="km-messlatte">
                <g stroke="#14203a" strokeWidth="2"><path d="M1 84V327M1 84h26M1 194h26M1 128h11M1 106h11M1 150h11M1 172h11M1 216h11M1 238h11M1 260h11M1 282h11" /></g>
                <g stroke="#ffffff" strokeWidth="2"><path d="M1 339V610M1 414h26M1 524h26M1 348h11M1 370h11M1 392h11M1 436h11M1 458h11M1 480h11M1 502h11M1 546h11M1 568h11M1 590h11" /></g>
                <g fill="#14203a"><text x="33" y="90">250</text><text x="33" y="200">200</text><text x="33" y="310">150</text></g>
                <g fill="#ffffff"><text x="33" y="420">100</text><text x="33" y="530">50</text></g>
              </svg>
              {STARTSEITE.map((p) => (
                <Link key={p.id} href={p.seite ?? KATEGORIE} className="km-regal-produkt">
                  <span className="km-regal-platz">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.bild.src} width={p.bild.breite} height={p.bild.hoehe} loading="lazy" alt={p.altStart ?? p.alt} style={{ height: Math.round((p.hoehe + RAND_CM) * REGAL_PX) }} />
                  </span>
                  <strong>{p.name}</strong>
                  <span className="km-regal-masse">{p.hoeheStart ?? `${p.hoehe}\u00a0cm`} · Stamm {p.stamm}&nbsp;cm</span>
                  <span className="km-regal-preis">{p.preis}&nbsp;€</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="km-abschnitt km-abstand-112">
          <div className="km-breite km-masse">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={massbild.src} width={massbild.breite} height={massbild.hoehe} loading="lazy" alt="Kratzbaum Karlo mit eingezeichneten Maßen: Höhe 160&nbsp;cm" />
              <svg viewBox="0 0 100 135" fill="none" stroke="#c4570a" strokeWidth=".45" aria-hidden="true"><path d="M6 6.2V125.4M4.4 6.2h3.2M4.4 125.4h3.2" /></svg>
              <figcaption>160&nbsp;cm</figcaption>
            </figure>
            <div>
              <h2 className="km-h2 km-h2-28 km-ausgewogen">Vier Maße, die an jedem Kratzbaum stehen</h2>
              <dl>
                {MASSE.map((m) => <div key={m.titel}><dt>{m.titel}</dt><dd>{m.text}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className="km-grund">
          <div className="km-breite">
            <h2 className="km-h2 km-h2-12">Grundausstattung: Was braucht eine Katze?</h2>
            <p className="km-einleitung-680">Für den Einzug reichen sechs Dinge: Kratzbaum, zwei Toiletten, Näpfe, ein Schlafplatz, Spielzeug und eine Transportbox.</p>
            <ul>
              {GRUNDAUSSTATTUNG.map((g) => (
                <li key={g.titel}>
                  <h3>{g.ziel ? <Link href={g.ziel}>{g.titel}</Link> : g.titel}</h3>
                  <p>{g.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="ratgeber" className="km-abschnitt km-abstand-96">
          <div className="km-breite km-zwei">
            <div>
              <h2 className="km-h2 km-h2-24">Aus dem Ratgeber</h2>
              <div className="km-ratgeber">{RATGEBER.map((r) => <span key={r}>{r}</span>)}</div>
            </div>
            <div>
              <h2 className="km-h2 km-h2-24">Häufige Fragen</h2>
              <Fragen fragen={FRAGEN_START} />
            </div>
          </div>
        </section>
      </main>
      <Fuss />
    </>
  )
}
