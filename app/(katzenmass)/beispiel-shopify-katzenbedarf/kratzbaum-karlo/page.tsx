import Link from 'next/link'
import { Fragen, Fuss, Hinweisleiste, Kopf, Produktkarte } from '@/components/katzenmass/Bausteine'
import { AEHNLICH, BASIS, DETAIL, FRAGEN_KARLO, KARLO_HOEHEN, KARLO_MASSE, KARLO_SEITE, KATEGORIE } from '@/components/katzenmass/daten'
import { KarloAuswahl, KarloKorb, KarloZustand, Kaufleiste } from '@/components/katzenmass/Karlo'
import { seitenMeta } from '@/components/katzenmass/seo'

const H1 = 'Kratzbaum Karlo mit 20-cm-Stamm'

export const metadata = seitenMeta({
  pfad: KARLO_SEITE,
  title: 'Kratzbaum Karlo mit 20-cm-Stamm und Höhle | Katzenmaß',
  description: 'Kratzbaum Karlo: 20-cm-Sisalstämme, Höhle und 45-cm-Mulde. Trägt 15 kg je Ebene. In 120, 160 oder 200 cm Höhe, Stämme einzeln nachkaufbar.',
  h1: H1,
})

const MATERIAL = [
  { titel: 'Sisalseil, 8\u00a0mm', bild: DETAIL.sisal, alt: 'Nahaufnahme: Sisalseil, eng um den 20\u00a0cm dicken Stamm gewickelt', text: 'Eng gewickelt und verklebt. Ist ein Stamm durchgekratzt, schraubst du ihn ab und setzt einen neuen ein.' },
  { titel: 'Birkensperrholz, 18\u00a0mm', bild: DETAIL.hoehle, alt: 'Nahaufnahme: Höhle aus Filz mit rundem Eingang auf einer Platte aus Birkensperrholz', text: 'Alle Platten sind aus Birke, die Bodenplatte ist 30\u00a0mm stark. Feucht abwischen genügt.' },
  { titel: 'Filz und Kissen', bild: DETAIL.mulde, alt: 'Nahaufnahme: gepolsterte Liegemulde auf der obersten Ebene', text: 'Die Kissen halten mit Klett und dürfen bei 30\u00a0°C in die Maschine. Höhle und Mulde saugst du ab.' },
]

export default function Karlo() {
  return (
    <KarloZustand>
      <Hinweisleiste />
      <Kopf bereich="produkt" korb={<KarloKorb />} />
      <main>
        <section className="km-abschnitt km-oben">
          <div className="km-breite">
            <nav aria-label="Brotkrumen" className="km-krumen">
              <Link href={BASIS}>Startseite</Link><span aria-hidden="true">/</span><span>Kratzbäume</span><span aria-hidden="true">/</span><Link href={KATEGORIE}>Für große Katzen</Link><span aria-hidden="true">/</span><span aria-current="page">Karlo</span>
            </nav>
            <KarloAuswahl
              titel={
                <>
                  <h1 className="km-h1-produkt">{H1}</h1>
                  <p className="km-produkt-text">Für große und schwere Katzen: dicke Sisalstämme, eine Höhle und oben eine 45&nbsp;cm breite Mulde. Jede Ebene trägt 15&nbsp;kg.</p>
                  <p className="km-bewertungslink"><a href="#bewertungen">Noch keine Bewertungen</a></p>
                </>
              }
            />
          </div>
        </section>

        <section className="km-abschnitt km-abstand-96">
          <div className="km-breite km-eignung">
            <div>
              <h2 className="km-h2 km-h2-16">Für welche Katzen ist Karlo gebaut?</h2>
              <p>Für Maine Coons, Norwegische Waldkatzen, Ragdolls und jeden Hauskater über 6&nbsp;kg. Der untere Stamm ist im Modell mit 160&nbsp;cm auf 83&nbsp;cm Länge frei, so kann sich auch eine große Katze daran strecken.</p>
              <p>Zwei Katzen teilen sich Karlo gut: Das Modell mit 160&nbsp;cm hat vier Plätze auf vier Höhen. Die Höhle hat einen 23&nbsp;cm großen Eingang.</p>
            </div>
            <div>
              <h2 className="km-h2 km-h2-16">Maße und Gewicht</h2>
              <div className="km-tabelle-rahmen">
                <table className="km-tabelle km-tabelle-masse">
                  <thead>
                    <tr><th scope="col">Karlo</th>{KARLO_HOEHEN.map((v) => <th key={v.hoehe} scope="col" className="km-rechts">{v.hoehe}&nbsp;cm</th>)}</tr>
                  </thead>
                  <tbody>
                    {KARLO_MASSE.map((m) => (
                      <tr key={m.name}><th scope="row">{m.name}</th>{m.werte.map((w, i) => <td key={KARLO_HOEHEN[i].hoehe} className="km-rechts">{w}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="km-abschnitt km-abstand-104">
          <div className="km-breite">
            <h2 className="km-h2 km-h2-32">Material und Pflege</h2>
            <div className="km-material">
              {MATERIAL.map((m) => (
                <div key={m.titel}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.bild.src} width={m.bild.breite} height={m.bild.hoehe} loading="lazy" alt={m.alt} />
                  <h3>{m.titel}</h3>
                  <p>{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="km-abschnitt km-abstand-104">
          <div className="km-breite km-zwei km-zwei-karlo">
            <div>
              <h2 className="km-h2 km-h2-20">Fragen zu Karlo</h2>
              <Fragen fragen={FRAGEN_KARLO} />
            </div>
            <div id="bewertungen">
              <h2 className="km-h2 km-h2-20">Bewertungen</h2>
              <div className="km-bewertungen">
                <p>Karlo ist neu, es gibt noch keine Bewertungen.</p>
                <p>Drei Wochen nach der Lieferung fragen wir per E-Mail nach. Bewerten kann nur, wer Karlo hier gekauft hat. Wir veröffentlichen gute und schlechte Bewertungen.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="km-abschnitt-voll km-abstand-104">
          <div className="km-aehnlich-kopf"><h2 className="km-h2 km-h2-28">Ähnliche Kratzbäume im gleichen Maßstab</h2></div>
          <div className="km-liste km-liste-40">
            {AEHNLICH.map(({ produkt, warum, alt }) => (
              <Produktkarte key={produkt.id} raum={200} hoehe={produkt.hoehe} bild={produkt.bild} alt={alt}>
                <h3><Link href={KATEGORIE}>{produkt.name}</Link></h3>
                <p className="km-karte-text">{warum}</p>
                <p className="km-karte-preis">{produkt.preis}&nbsp;€</p>
              </Produktkarte>
            ))}
          </div>
        </section>
      </main>
      <Fuss />
      <Kaufleiste />
    </KarloZustand>
  )
}
