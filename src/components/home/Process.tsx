import { process } from "@/content/site";

// A real sequence, so numbering carries meaning here.
export function Process() {
  return (
    <section aria-labelledby="vorgehen-titel" className="bg-bg">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <h2 id="vorgehen-titel" className="max-w-[40rem] text-[clamp(2rem,4vw,3.25rem)] font-semibold">
          Klein anfangen, schnell sehen, was funktioniert
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
          {process.map((step, i) => (
            <li key={step.title} className="relative border-t-2 border-fg pt-5">
              <span className="text-sm font-semibold tabular-nums text-accent-fg">{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-fg">{step.text}</p>
              <p className="mt-3 text-sm font-medium">{step.time}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
