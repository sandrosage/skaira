import Link from "next/link";

// Two showcases with different characters: the restaurant agent on dark glass,
// the property-management platform as a light dashboard sketch.
export function Showcases() {
  return (
    <section aria-labelledby="projekte-titel" className="bg-bg-alt">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <div className="max-w-[44rem]">
          <h2 id="projekte-titel" className="text-[clamp(2rem,4vw,3.25rem)] font-semibold">
            Ausprobieren statt nur lesen
          </h2>
          <p className="mt-5 text-lg text-muted-fg">
            Unsere Showcases laufen mit erfundenen Daten, funktionieren aber wie echte Lösungen. So sehen Sie, was wir
            bauen, bevor wir über Ihr Projekt sprechen.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          {/* Restaurant agent */}
          <article data-tone="dark" className="relative isolate overflow-hidden rounded-[2rem] bg-inverse p-7 text-inverse-fg sm:p-10">
            <div className="relative ml-auto w-fit">
              <svg aria-hidden="true" viewBox="0 0 300 220" className="absolute -right-6 -top-10 -z-10 h-[150%] w-auto">
                <defs>
                  <radialGradient id="showcase-glow" cx="60%" cy="45%" r="50%">
                    <stop offset="0%" stopColor="#B3261E" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#B3261E" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="180" cy="100" r="110" fill="url(#showcase-glow)" />
                <path d="M40 150 C 100 110, 160 190, 220 150 S 320 110, 380 150" fill="none" stroke="#EDE6D8" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
              </svg>
            <div className="max-w-[17rem] rounded-[1.5rem] border border-white/12 bg-[#262626] p-4 text-sm">
              <p className="rounded-xl bg-white/10 px-3 py-2">Ist die Lasagne heute vegetarisch?</p>
              <p className="mt-2 rounded-xl bg-paper px-3 py-2 text-ink">
                Ja. Sie enthält Gluten, Milch und Ei. Möchten Sie sie bestellen?
              </p>
            </div>
            </div>
            <h3 className="mt-10 text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold">Bestell-Agent für Restaurants</h3>
            <p className="mt-3 max-w-[30rem] text-inverse-fg/80">
              Ein Chat auf der Restaurant-Website führt durch den Mittagstisch, beantwortet Allergen-Fragen aus echten
              Menüdaten und übergibt saubere Bestellungen an die Küche.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-semibold">
              <Link href="/demo/restaurant" className="underline decoration-2 underline-offset-[6px] hover:text-white">
                Demo starten
              </Link>
              <Link href="/projekte/lunch-order-agent" className="text-inverse-fg/80 underline decoration-1 underline-offset-[6px] hover:text-inverse-fg">
                Wie es funktioniert
              </Link>
            </div>
          </article>

          {/* Hausverwaltung platform */}
          <article className="relative overflow-hidden rounded-[2rem] border border-line bg-bg p-7 sm:p-10">
            <div className="max-w-[19rem] rounded-[1.5rem] border border-line bg-surface p-4 text-sm" aria-hidden="true">
              <div className="flex items-center justify-between">
                <p className="font-semibold">Neue Tickets</p>
                <p className="text-muted-fg">Haus B</p>
              </div>
              <ul className="mt-3 grid gap-2">
                <li className="flex items-center justify-between rounded-lg bg-bg-alt px-3 py-2">
                  <span>Wasserschaden Bad</span>
                  <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-white">dringend</span>
                </li>
                <li className="flex items-center justify-between rounded-lg bg-bg-alt px-3 py-2">
                  <span>Heizung Whg. 4</span>
                  <span className="rounded-full bg-fg/10 px-2 py-0.5 text-xs font-medium">normal</span>
                </li>
              </ul>
              <svg viewBox="0 0 220 50" className="mt-3 h-12 w-full">
                <polyline points="0,40 30,34 60,36 90,28 120,30 150,22 180,25 220,14" fill="none" stroke="currentColor" strokeWidth="2" />
                <polyline points="150,22 180,25 220,14" fill="none" stroke="#B3261E" strokeWidth="2" strokeDasharray="4 4" />
              </svg>
              <p className="text-xs text-muted-fg">Kostenprognose 12 Monate</p>
            </div>
            <h3 className="mt-10 text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold">KI-Plattform für Hausverwaltungen</h3>
            <p className="mt-3 max-w-[30rem] text-muted-fg">
              Mieter melden Schäden im Dialog statt per E-Mail. Die Verwaltung sieht Tickets nach Dringlichkeit,
              Rechnungen werden ausgelesen, Kosten prognostiziert.
            </p>
            <p className="mt-8 font-semibold text-muted-fg">Demo in Vorbereitung</p>
          </article>
        </div>
      </div>
    </section>
  );
}
