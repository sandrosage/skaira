"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Logo } from "@/components/brand/Logo";
import { useLiquidGlass } from "@/components/glass/useLiquidGlass";
import { CtaLink } from "@/components/ui/CtaLink";
import { nav } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

type Theme = "light" | "dark";
const readTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const subscribeTheme = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};
const setTheme = (t: Theme) => {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem("skaira-theme", t);
  } catch {}
};

// Floating liquid-glass navigation. Dark glass in the dark theme and over
// sections marked data-tone="dark" (CTA, footer); light glass otherwise.
export function Header() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as Theme);
  const [overDark, setOverDark] = useState(false);
  const dark = theme === "dark" || overDark;
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const { ref: glassRef, style: glassStyle, defs: glassDefs } = useLiquidGlass<HTMLDivElement>({ bezel: 16, strength: 40 });

  useEffect(() => {
    const darkSections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone='dark']"));
    const hits = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) hits.add(e.target);
          else hits.delete(e.target);
        }
        setOverDark(hits.size > 0);
      },
      // only a thin band where the header floats counts
      { rootMargin: "-32px 0px -92% 0px", threshold: 0 },
    );
    darkSections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const tone = dark ? "glass text-paper" : "glass glass-light text-ink";

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <div
        ref={glassRef}
        className={`${tone} mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 rounded-full pl-6 pr-2.5 transition-colors duration-200`}
        style={glassStyle}
      >
        {glassDefs}
        <Link href="/" aria-label="SKAIRA – Startseite" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-4 py-2 text-[0.95rem] font-medium opacity-85 transition hover:bg-current/10 hover:opacity-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle theme={theme} onChange={setTheme} />
          <span className="hidden sm:inline-flex">
            <CtaLink size="sm" />
          </span>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Menü schließen" : "Menü öffnen"}</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Hauptnavigation"
          className={`${tone} glass-dense mx-auto mt-2 max-w-[1240px] p-3 lg:hidden`}
        >
          <ul className="grid">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  ref={i === 0 ? firstLink : undefined}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-lg font-medium hover:bg-current/10"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 sm:hidden">
              <CtaLink onClick={() => setOpen(false)} className="w-full text-lg" />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
