"use client";

import { useEffect, useRef } from "react";

// Giant SKAIRA at the foot of the page. While the footer is revealed, the
// letters rise from the bottom edge one after another (scroll-linked).
// Hovering a letter shows its word. Decorative: aria-hidden.
// Reduced motion: letters stay in place.

const GROUPS = [
  { letters: "S", word: "Sage" },
  { letters: "K", word: "Krüger" },
  { letters: "AI", word: "Artificial Intelligence" },
  { letters: "R", word: "Realisierung" },
  { letters: "A", word: "Automatisierung" },
];

// index of each group's first letter (S=0, K=1, AI=2-3, R=4, A=5)
const START = GROUPS.map((_, g) => GROUPS.slice(0, g).reduce((n, x) => n + x.letters.length, 0));

const clamp = (x: number) => Math.min(1, Math.max(0, x));

export function FooterWordmark() {
  const root = useRef<HTMLDivElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      const el = root.current;
      if (!el) return;
      if (reduced.matches) {
        letters.current.forEach((l) => l && (l.style.transform = ""));
        return;
      }
      const footer = el.closest("footer");
      const sheet = document.querySelector(".page-sheet");
      let p: number;
      if (footer && sheet && getComputedStyle(footer).position === "sticky") {
        // Reveal mode: the footer is pinned; progress = how far the sheet has lifted off.
        const revealed = innerHeight - sheet.getBoundingClientRect().bottom;
        p = clamp((revealed - footer.offsetHeight * 0.45) / (footer.offsetHeight * 0.55));
      } else {
        // Normal flow: 0 when the wordmark's top reaches the viewport bottom, 1 when fully visible.
        const r = el.getBoundingClientRect();
        p = clamp((innerHeight - r.top) / r.height);
      }
      letters.current.forEach((l, i) => {
        if (!l) return;
        const t = clamp(p * 1.6 - i * 0.12);
        const eased = 1 - Math.pow(1 - t, 3);
        l.style.transform = `translateY(${(1 - eased) * 70}%)`;
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    reduced.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" translate="no" className="footer-word relative overflow-hidden pt-10">
      <div className="flex justify-between">
        {GROUPS.map((g, gi) => (
          <span key={g.letters} className="group relative flex">
            <span className="pointer-events-none absolute -top-8 left-1 whitespace-nowrap text-sm font-semibold tracking-normal text-inverse-fg opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:text-base">
              {g.word}
            </span>
            {g.letters.split("").map((ch, c) => {
              const i = START[gi] + c;
              return (
                <span
                  key={i}
                  ref={(el) => {
                    letters.current[i] = el;
                  }}
                  className="inline-block transition-colors duration-200 group-hover:text-accent"
                >
                  {ch}
                </span>
              );
            })}
          </span>
        ))}
      </div>
    </div>
  );
}
