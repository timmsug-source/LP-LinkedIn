import Link from 'next/link'
import { Fuss, Hinweisleiste, Kopf } from '@/components/katzenmass/Bausteine'
import { BASIS, BEREICHSBILD, KATEGORIE, VERGLEICH } from '@/components/katzenmass/daten'
import Produktliste from '@/components/katzenmass/Produktliste'
import { seitenMeta } from '@/components/katzenmass/seo'

const H1 = 'Kratzbaum für große Katzen'

export const metadata = seitenMeta({
  pfad: KATEGORIE,
  title: 'Kratzbaum für große Katzen mit dickem Stamm | Katzenmaß',
  description: 'Stabile Kratzbäume für große Katzen ab 6 kg: Stämme ab 15 cm, breite Liegemulden, schwere Bodenplatten. Alle Modelle im gleichen Maßstab vergleichen.',
  h1: H1,
})

const UNTERKATEGORIEN = ['Für Maine Coon', 'Deckenhoch', 'XXL ab 180\u00a0cm', 'Aus Holz', 'Niedrig, für ältere Katzen', 'Kratzstämme']

const BERATUNG = [
  { frage: 'Wie dick sollte der Stamm sein?', antwort: <>Mindestens 15&nbsp;cm, besser 20&nbsp;cm. So kann eine Katze über 6&nbsp;kg beide Vorderpfoten anlegen und sich mit vollem Gewicht hineinhängen.</> },
  { frage: 'Wie hoch muss ein Kratzbaum für große Katzen sein?', antwort: <>Hoch genug, dass sich die Katze am Stamm ganz lang machen kann. Große Katzen kommen gestreckt auf rund einen Meter. Der Baum selbst darf niedriger sein, wenn daneben ein Kratzstamm wie Frieda steht.</> },
  { frage: 'Muss der Kratzbaum an die Wand?', antwort: <>Ab 150&nbsp;cm Höhe ja. Die Wandhalterung liegt bei allen höheren Modellen im Karton. Wer nicht bohren darf, nimmt ein niedriges Modell oder den deckenhohen Baum mit Spannfuß.</> },
  { frage: 'Sisal, Teppich oder Holz?', antwort: <>Sisalseil ist für die meisten Katzen die sichere Wahl. In einer Befragung von rund 4.100 Haltern kratzten Katzen bis neun Jahre am häufigsten an Seil, ältere eher an Teppich (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11112215">Wilson u. a., 2016</a>).</> },
  { frage: 'Kann ich den Stamm später tauschen?', antwort: <>Ja, bei allen Modellen außer Emil. Die Stämme sind verschraubt und als Ersatzteil einzeln erhältlich.</> },
]

const PASST_AUCH = [
  { titel: 'XXL-Katzentoiletten', bild: BEREICHSBILD.klo, alt: 'Offene XXL-Katzentoilette mit hohem Rand' },
  { titel: 'Katzenbetten ab 60\u00a0cm', bild: BEREICHSBILD.bett, alt: 'Großes rundes Katzenbett' },
  { titel: 'Transportboxen bis 10\u00a0kg', bild: BEREICHSBILD.box, alt: 'Geräumige Transportbox für Katzen' },
]

export default function Kategorie() {
  return (
    <>
      <Hinweisleiste />
      <Kopf bereich="kategorie" />
      <main>
        <section className="km-abschnitt km-oben">
          <div className="km-breite">
            <nav aria-label="Brotkrumen" className="km-krumen">
              <Link href={BASIS}>Startseite</Link><span aria-hidden="true">/</span><span>Kratzbäume</span><span aria-hidden="true">/</span><span aria-current="page">Für große Katzen</span>
            </nav>
            <h1 className="km-h1-kategorie">{H1}</h1>
            <p className="km-kategorie-text">Für Katzen über 6&nbsp;kg: Jeder Stamm ist mindestens 15&nbsp;cm dick, jede Bodenplatte schwer genug für einen Sprung aus dem Lauf. Alle Modelle stehen hier im gleichen Maßstab nebeneinander.</p>
            <p className="km-kategorie-hinweis">Eine Produktseite gibt es in diesem Beispiel nur für Karlo.</p>
            <nav aria-label="Unterkategorien" className="km-unterkategorien">
              {UNTERKATEGORIEN.map((u) => <span key={u}>{u}</span>)}
            </nav>
          </div>
        </section>

        <Produktliste />

        <section className="km-abschnitt km-abstand-104">
          <div className="km-breite">
            <h2 className="km-h2 km-h2-12">Kratzbäume für große Katzen im Vergleich</h2>
            <p className="km-einleitung-680 km-einleitung-28">Liegeflächen sind innen gemessen. Die Belastbarkeit gilt je Ebene, nicht für den ganzen Baum.</p>
            <div className="km-tabelle-rahmen">
              <table className="km-tabelle km-tabelle-vergleich">
                <thead>
                  <tr>
                    <th scope="col">Modell</th>
                    <th scope="col" className="km-rechts">Höhe</th>
                    <th scope="col" className="km-rechts">Stamm</th>
                    <th scope="col">Größte Liegefläche</th>
                    <th scope="col" className="km-rechts">Eigengewicht</th>
                    <th scope="col" className="km-rechts">Trägt je Ebene</th>
                    <th scope="col">Höhle</th>
                    <th scope="col" className="km-rechts">Preis</th>
                  </tr>
                </thead>
                <tbody>
                  {VERGLEICH.map((p) => (
                    <tr key={p.id}>
                      <th scope="row">{p.seite ? <Link href={p.seite}>{p.kurz}</Link> : p.kurz}</th>
                      <td className="km-rechts">{p.hoeheTabelle ?? `${p.hoehe}\u00a0cm`}</td>
                      <td className="km-rechts">{p.stamm}&nbsp;cm</td>
                      <td>{p.liegeflaecheTabelle ?? p.liegeflaeche}</td>
                      <td className="km-rechts">{p.kg}&nbsp;kg</td>
                      <td className="km-rechts">{p.traegt !== null && <>{p.traegt}&nbsp;kg</>}</td>
                      <td>{p.hoehle}</td>
                      <td className="km-rechts">{p.preis}&nbsp;€</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="km-abschnitt km-abstand-104">
          <div className="km-breite km-beratung">
            <div>
              <h2 className="km-h2 km-h2-16">Worauf es bei großen Katzen ankommt</h2>
              <p>Kurz gesagt: dicker Stamm, schwere Platte, breite Liegefläche. Höhe ist schön, kommt aber erst danach.</p>
              <strong>Ratgeber: Welcher Kratzbaum passt zu einer Maine Coon?</strong>
            </div>
            <div>
              {BERATUNG.map((b) => <div key={b.frage}><h3>{b.frage}</h3><p>{b.antwort}</p></div>)}
            </div>
          </div>
        </section>

        <section className="km-abschnitt km-abstand-96">
          <div className="km-breite">
            <h2 className="km-h2 km-h2-24 km-h2-40px">Passt auch zu großen Katzen</h2>
            <div className="km-passt-auch">
              {PASST_AUCH.map((p) => (
                <Link key={p.titel} href={BASIS}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.bild.src} width={p.bild.breite} height={p.bild.hoehe} loading="lazy" alt={p.alt} className="km-bild-4-3" />
                  <strong>{p.titel}</strong>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Fuss />
    </>
  )
}
