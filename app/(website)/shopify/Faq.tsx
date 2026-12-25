import { BUCHUNG_URL } from '@/components/BuchenKnopf'

/* Häufige Fragen zur Shopify-Betreuung, mit FAQPage-Schema für Google und KI-Suche.
   Zahlen wie auf /preise und in den Sektionen darüber. */

const FRAGEN = [
  {
    q: 'Wie lange dauert es, bis SEO für meinen Shop wirkt?',
    a: 'Spürbar mehr Besucher und Bestellungen siehst du meist nach 3 bis 6 Monaten. Wie schnell es geht, hängt vom Zustand deines Shops und vom Wettbewerb ab. Deshalb startet die Betreuung mit einer Mindestlaufzeit von 6 Monaten.',
  },
  {
    q: 'Was kostet die Betreuung genau?',
    a: 'Die Betreuung startet ab 390 € im Monat, als festes Paket statt Stundenzettel. Einmalig kommt ein Onboarding von 290 bis 490 € für Audit, Keyword-Recherche und Strategie dazu, bei 12 Monaten Laufzeit entfällt es. Alle Preise sind Endpreise, keine Umsatzsteuer nach § 19 UStG.',
  },
  {
    q: 'Was ist GEO und brauche ich das für meinen Shop?',
    a: 'GEO steht für Generative Engine Optimization. Es geht darum, dass ChatGPT, Perplexity und Googles KI-Übersicht deinen Shop kennen und empfehlen. Immer mehr Kunden fragen eine KI, bevor sie kaufen. Bei mir ist GEO ohne Aufpreis in der Betreuung enthalten.',
  },
  {
    q: 'Brauche ich dafür neue Apps oder ein neues Theme?',
    a: 'Meistens nicht. Vieles lässt sich mit Shopify-Bordmitteln lösen, etwa mit Metafields, sauberen Collections und Anpassungen am Theme. Oft fliegt sogar eine App raus, weil sie den Shop langsam macht. Ist ein Theme-Wechsel sinnvoll, sage ich dir das vorher.',
  },
  {
    q: 'Brauchst du Zugang zu meinem Shop?',
    a: 'Ja, über ein eigenes Mitarbeiterkonto in Shopify mit den Rechten, die ich für die Arbeit brauche. Dein Passwort musst du nicht teilen, und du kannst den Zugang jederzeit wieder entziehen.',
  },
  {
    q: 'Kannst du Platz 1 bei Google garantieren?',
    a: 'Nein, das kann seriös niemand. Du bekommst aber jeden Monat klare Zahlen zu Sichtbarkeit, Klicks und KI-Erwähnungen und siehst genau, was sich bewegt.',
  },
  {
    q: 'Arbeitest du auch mit meiner Agentur oder meinem Entwickler zusammen?',
    a: 'Ja. Wenn jemand anderes dein Theme betreut, stimme ich mich mit ihm ab und liefere konkrete Aufgaben, die er umsetzen kann. So bleibt klar, wer was macht.',
  },
  {
    q: 'Was passiert nach den 6 Monaten?',
    a: 'Danach ist die Betreuung monatlich kündbar. Du bleibst, weil es sich lohnt, nicht weil ein Vertrag dich hält. Alles, was ich in deinem Shop umgesetzt habe, bleibt natürlich bei dir.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FRAGEN.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function Faq() {
  return (
    <section className="sp-faq" id="faq" aria-labelledby="sp-faq-titel">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <div className="sp-wrap sp-faq-grid">
        <div className="sp-faq-kopf">
          <h2 id="sp-faq-titel" className="sp-h2">
            Häufige <span className="sp-gruen">Fragen.</span>
          </h2>
          <p>
            Deine Frage ist nicht dabei? Schreib mir oder stell sie direkt im kostenlosen Shop-Check.
          </p>
          <a href={BUCHUNG_URL} className="sp-knopf sp-knopf--primaer" target="_blank" rel="noopener noreferrer">
            Shop-Check buchen
          </a>
        </div>

        <div className="sp-faq-liste">
          {FRAGEN.map((f) => (
            <details key={f.q} className="sp-faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
