"use client";

import { useEffect, useRef } from "react";

// Intro: a lying S (rotated 90° clockwise) appears, turns upright and flies
// onto the S of the big SKAIRA in the hero; then K, A, I, R, A follow.
// Not a blocking preloader: the page is rendered underneath the whole time.
// Plays on every load, never with reduced motion (boot script in
// app/layout.tsx; "?intro" forces it). Skippable with the visible
// button, Escape/any key, or a click.

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

export function Intro() {
  const sRef = useRef<HTMLSpanElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "play") return;

    const overlay = document.getElementById("intro");
    const flyer = sRef.current;
    const target = document.querySelector<HTMLElement>("[data-hero-s]");
    const rest = Array.from(document.querySelectorAll<HTMLElement>("[data-hero-rest]"));
    const fades = Array.from(document.querySelectorAll<HTMLElement>("[data-hero-fade]"));
    const running: Animation[] = [];
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      running.forEach((a) => a.cancel());
      html.removeAttribute("data-intro");
      window.removeEventListener("keydown", onKey);
      overlay?.removeEventListener("click", finish);
      clearTimeout(safety);
    };
    const safety = setTimeout(finish, 4500);
    skipRef.current?.addEventListener("click", finish);
    // Tab/Shift move focus to the skip button; every other key skips.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" && e.key !== "Shift") finish();
    };
    window.addEventListener("keydown", onKey);
    overlay?.addEventListener("click", finish);

    const play = async () => {
      await document.fonts.ready;
      await new Promise((r) => requestAnimationFrame(r)); // let the page settle its layout first
      if (done || !overlay || !flyer || !target) return finish();

      const t = target.getBoundingClientRect();
      const visible = t.bottom > 0 && t.top < innerHeight;
      if (!visible) {
        // Page restored mid-scroll: just lift the curtain.
        const a = overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
        running.push(a);
        await a.finished.catch(() => {});
        return finish();
      }

      // Put the flying S exactly on the hero S (same font, size, position) …
      const cs = getComputedStyle(target);
      Object.assign(flyer.style, {
        left: `${t.left}px`,
        top: `${t.top}px`,
        width: `${t.width}px`,
        height: `${t.height}px`,
        fontSize: cs.fontSize,
        lineHeight: cs.lineHeight,
        fontWeight: cs.fontWeight,
        letterSpacing: cs.letterSpacing,
      });
      // … and start it lying, smaller, in the middle of the screen.
      const dx = innerWidth / 2 - (t.left + t.width / 2);
      const dy = innerHeight / 2 - (t.top + t.height / 2);
      const s0 = Math.min(0.75, (innerHeight * 0.32) / t.height);
      const lying = `translate(${dx}px, ${dy}px) rotate(90deg) scale(${s0})`;

      const appear = flyer.animate(
        [
          { opacity: 0, transform: `${lying} scale(0.85)` },
          { opacity: 1, transform: lying },
        ],
        { duration: 550, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
      );
      running.push(appear);
      await appear.finished.catch(() => {});
      if (done) return;

      const morph = flyer.animate([{ transform: lying }, { transform: "none" }], {
        duration: 1000,
        delay: 250,
        easing: EASE,
        fill: "forwards",
      });
      running.push(morph);
      await morph.finished.catch(() => {});
      if (done) return;

      // The real S takes over; the curtain lifts; the other letters follow.
      html.setAttribute("data-intro", "land");
      const curtain = overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" });
      running.push(curtain);
      const letters = rest.map((el, i) =>
        el.animate(
          [
            { opacity: 0, transform: "translateX(-0.18em)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 520, delay: 80 + i * 70, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" },
        ),
      );
      const fadeIns = fades.map((el, i) =>
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 450 + i * 80, fill: "both" }),
      );
      running.push(...letters, ...fadeIns);
      await Promise.all([...letters, ...fadeIns].map((a) => a.finished.catch(() => {})));
      finish();
    };
    play();

    return () => {
      clearTimeout(safety);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div id="intro" className="intro" role="presentation">
      <span ref={sRef} className="intro-s" aria-hidden="true">
        S
      </span>
      <button
        ref={skipRef}
        type="button"
        className="absolute bottom-6 right-6 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-paper/85 transition-colors hover:bg-white/10 hover:text-paper"
      >
        Intro überspringen
      </button>
    </div>
  );
}
