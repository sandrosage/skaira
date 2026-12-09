"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { GlassLink } from "@/components/glass/GlassLink";
import { Arrow, CtaLink } from "@/components/ui/CtaLink";
import { RedField } from "@/components/visual/RedField";

// Hero + scroll story in one pinned stage.
// p = 0: SKAIRA big and bold, our offer, two CTAs.
// Scrolling: the letters fly out of the word into a vertical list (S, K, AI,
// R, A), each letter grows into its word, then each word turns into what it
// means for the customer: one service per letter (links to the services).
// Reduced motion: no pinning, no morphing – hero on top, list below (CSS).

const LETTERS = ["S", "K", "A", "I", "R", "A"];

// Each letter carries one service line, so the story is the service overview.
const ROWS = [
  { letters: "S", rest: "age", title: "Beratung & Strategie", text: "Ein Gründer begleitet Sie persönlich: Wo lohnt sich Digitalisierung, wo KI?", href: "/leistungen/beratung" },
  { letters: "K", rest: "rüger", title: "Cloud & Betrieb", text: "Wir hosten, überwachen und warten, was wir bauen, auch nach dem Launch.", href: "/leistungen/cloud-betrieb" },
  { letters: "AI", rest: "", title: "KI-Lösungen & Machine Learning", text: "Assistenten, Agenten, Prognosen und Dokumentenauslese, dort wo sie sich lohnen.", href: "/leistungen/ki-loesungen" },
  { letters: "R", rest: "ealisierung", title: "Websites & digitale Produkte", text: "Websites, Web-Apps und Portale, gebaut, um Anfragen zu bringen.", href: "/leistungen/web-produkte" },
  { letters: "A", rest: "utomatisierung", title: "Automatisierung & Prozesse", text: "Wir verbinden Ihre Systeme und nehmen Ihrem Team Handarbeit ab.", href: "/leistungen/automatisierung" },
];

// index of each row's first letter within LETTERS (S=0, K=1, AI=2-3, R=4, A=5)
const ROW_START = ROWS.map((_, r) => ROWS.slice(0, r).reduce((n, row) => n + row.letters.length, 0));

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function ScrollStory() {
  const stage = useRef<HTMLElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const placeholders = useRef<(HTMLSpanElement | null)[]>([]);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const services = useRef<(HTMLSpanElement | null)[]>([]);
  const offer = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const rows = useRef<HTMLOListElement>(null);
  const more = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let deltas: { dx: number; dy: number; s: number }[] = [];
    let frame = 0;

    const progress = () => {
      const el = stage.current;
      if (!el) return 0;
      const total = el.offsetHeight - innerHeight;
      return total > 0 ? clamp(-el.getBoundingClientRect().top / total) : 0;
    };

    const apply = (p: number) => {
      stage.current?.style.setProperty("--story-p", p.toFixed(3));
      const t = ease(clamp((p - 0.04) / 0.3));
      letters.current.forEach((el, i) => {
        const d = deltas[i];
        if (el && d) el.style.transform = `translate(${d.dx * t}px, ${d.dy * t}px) scale(${1 + (d.s - 1) * t})`;
      });
      if (offer.current) {
        offer.current.style.opacity = String(1 - clamp(p / 0.1));
        offer.current.inert = p > 0.05;
      }
      if (heading.current) heading.current.style.opacity = String(clamp((p - 0.3) / 0.08));
      words.current.forEach((el, i) => {
        if (!el) return;
        const w = clamp((p - 0.34 - 0.035 * i) / 0.12);
        el.style.clipPath = `inset(-25% ${(1 - w) * 100}% -35% 0)`;
        el.style.opacity = String(Math.min(1, w * 4));
      });
      services.current.forEach((el, i) => {
        if (!el) return;
        const v = clamp((p - 0.55 - 0.04 * i) / 0.12);
        el.style.opacity = String(v);
        el.style.transform = `translateY(${(1 - v) * 14}px)`;
      });
      if (rows.current) rows.current.inert = p < 0.6;
      if (more.current) {
        more.current.style.opacity = String(clamp((p - 0.78) / 0.08));
        more.current.inert = p < 0.8;
      }
    };

    const measure = () => {
      if (reduced.matches) {
        deltas = [];
        stage.current?.style.removeProperty("--story-p");
        letters.current.forEach((el) => el && (el.style.transform = ""));
        if (offer.current) offer.current.inert = false;
        if (rows.current) rows.current.inert = false;
        if (more.current) more.current.inert = false;
        [heading.current, offer.current, more.current, ...words.current, ...services.current].forEach((el) => {
          if (el) el.removeAttribute("style");
        });
        return;
      }
      letters.current.forEach((el) => el && (el.style.transform = "none"));
      deltas = letters.current.map((el, i) => {
        const ph = placeholders.current[i];
        if (!el || !ph) return { dx: 0, dy: 0, s: 1 };
        const a = el.getBoundingClientRect();
        const b = ph.getBoundingClientRect();
        return { dx: b.left - a.left, dy: b.top - a.top, s: b.height / a.height };
      });
      apply(progress());
    };

    const onScroll = () => {
      if (reduced.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => apply(progress()));
    };

    measure();
    document.fonts.ready.then(measure);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section ref={stage} className="story-stage relative">
      <div className="story-pin isolate">
        <Backdrop />
        <div className="relative mx-auto h-full max-w-[1320px] px-5 sm:px-8">
          {/* Hero: the word, the offer, the CTAs */}
          <div className="flex h-full min-h-[100svh] flex-col justify-end pb-12 pt-32 lg:pb-16">
            <h1>
              <span className="sr-only">SKAIRA – Websites, Automatisierung und KI für den Mittelstand</span>
              <span aria-hidden="true" translate="no" className="hero-word flex">
                {LETTERS.map((ch, i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      letters.current[i] = el;
                    }}
                    className="story-letter"
                    {...(i === 0 ? { "data-hero-s": "" } : { "data-hero-rest": "" })}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            </h1>

            <div
              ref={offer}
              data-hero-fade
              className="mt-12 grid gap-8 border-t border-fg/15 pt-8 lg:mt-16 lg:grid-cols-[1.4fr_1fr] lg:items-end"
            >
              <p className="max-w-[40rem] text-[clamp(1.35rem,2.2vw,1.9rem)] font-medium leading-snug">
                Wir bauen Websites, Automatisierungen und KI-Lösungen für kleine und mittlere Unternehmen. Von der
                ersten Idee bis zum sicheren Betrieb.
              </p>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <CtaLink />
                <GlassLink href="/leistungen" className="glass-adaptive rounded-full px-7 py-4 font-semibold">
                  Leistungen ansehen
                </GlassLink>
              </div>
            </div>
          </div>

          {/* The meaning: letters land here, words grow, services appear */}
          <div className="story-rows inset-x-5 top-[calc(50%+2.5rem)] -translate-y-1/2 sm:inset-x-8">
            <h2 ref={heading} className="story-heading text-lg font-semibold text-muted-fg">
              Was in unserem Namen steckt
            </h2>
            <ol ref={rows} className="mt-5 grid gap-[2.4vh]">
              {ROWS.map((row, r) => (
                <li key={row.letters}>
                  <Link
                    href={row.href}
                    className="group grid items-end gap-x-10 gap-y-2 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
                  >
                    <span className="story-row-font flex items-baseline whitespace-nowrap">
                      <span className="story-ph" translate="no">
                        {row.letters.split("").map((ch, c) => {
                          const idx = ROW_START[r] + c;
                          return (
                            <span
                              key={idx}
                              ref={(el) => {
                                placeholders.current[idx] = el;
                              }}
                              className="inline-block"
                            >
                              {ch}
                            </span>
                          );
                        })}
                      </span>
                      <span
                        ref={(el) => {
                          words.current[r] = el;
                        }}
                        className="story-word text-fg/65 transition-colors group-hover:text-fg"
                      >
                        {row.rest}
                      </span>
                    </span>
                    <span
                      ref={(el) => {
                        services.current[r] = el;
                      }}
                      className="story-service block pb-1 text-[0.95rem] leading-snug sm:text-lg"
                    >
                      <span className="font-semibold underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-accent">
                        {row.title}
                      </span>{" "}
                      <span className="text-fg/75">{row.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <div ref={more} className="story-service mt-[3.5vh]">
              <GlassLink
                href="/leistungen"
                className="glass-adaptive group inline-flex items-center gap-2 rounded-full py-3.5 pl-6 pr-5 font-semibold"
              >
                Alle Leistungen im Detail
                <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
              </GlassLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Backdrop() {
  return (
    <>
      <RedField />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 text-fg">
        <svg className="rf-waves absolute inset-0 h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="currentColor" strokeLinecap="round">
            <path d="M-40 250 C 180 160, 380 340, 600 250 S 1020 160, 1260 250" strokeWidth="1.5" strokeOpacity="0.14" />
            <path d="M-40 320 C 200 240, 400 400, 640 320 S 1040 240, 1260 320" strokeWidth="1.5" strokeOpacity="0.1" />
            <path d="M-40 390 C 220 320, 420 460, 680 390 S 1060 320, 1260 390" strokeWidth="1.5" strokeOpacity="0.06" />
          </g>
        </svg>
      </div>
    </>
  );
}
