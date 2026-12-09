import { CtaLink } from "@/components/ui/CtaLink";
import { site } from "@/content/site";

// Last section of the page sheet: light (theme surface), so the sheet's edge
// stands out against the dark footer it lifts off from.
export function CtaBand() {
  return (
    <section aria-labelledby="cta-titel" className="relative isolate overflow-hidden bg-bg-alt">
      <svg aria-hidden="true" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full text-fg">
        <defs>
          <radialGradient id="cta-glow" cx="82%" cy="55%" r="40%">
            <stop offset="0%" stopColor="#B3261E" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#B3261E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="500" fill="url(#cta-glow)" />
        <path d="M-40 400 C 200 320, 420 480, 660 400 S 1060 320, 1260 400" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
      </svg>
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:py-32">
        <div>
          <h2 id="cta-titel" className="text-[clamp(2rem,4vw,3.4rem)] font-semibold">
            Lassen Sie uns herausfinden, wo Digitalisierung und KI Ihnen helfen.
          </h2>
          <p className="mt-5 max-w-[36rem] text-lg text-muted-fg">
            Ein 30-minütiges Gespräch per Video, kostenfrei und unverbindlich. Danach wissen Sie, welcher nächste
            Schritt sich lohnt.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <CtaLink />
          <p className="text-muted-fg">
            oder schreiben Sie an <span className="font-semibold text-fg">{site.email}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
