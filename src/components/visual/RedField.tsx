"use client";

import { useEffect, useRef } from "react";

// Living red background: large soft colour clouds drifting against each
// other, a glow that follows the pointer, and a fine grain. Optional
// scroll coupling via the CSS variable --story-p (0..1) on an ancestor.
// Only transforms are animated; paused when off screen; static with
// reduced motion. Decorative (aria-hidden).
export function RedField({ tone = "auto", className = "" }: { tone?: "auto" | "dark"; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(pointer: fine)");

    // pause the drift while off screen
    const io = new IntersectionObserver(([e]) => el.classList.toggle("rf-paused", !e.isIntersecting));
    io.observe(el);

    // pointer glow, eased toward the cursor
    let tx = 0.6, ty = 0.4, x = tx, y = ty, frame = 0, running = false;
    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      const r = el.getBoundingClientRect();
      if (glow.current) glow.current.style.transform = `translate(${x * r.width}px, ${y * r.height}px) translate(-50%, -50%)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.001) frame = requestAnimationFrame(tick);
      else running = false;
    };
    const onMove = (e: PointerEvent) => {
      if (reduced.matches || !finePointer.matches) return;
      const r = el.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      if (!running) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };
    tick();
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className={`red-field ${tone === "dark" ? "rf-dark" : ""} ${className}`}>
      <div className="rf-stage">
        <span className="rf-blob rf-b1" />
        <span className="rf-blob rf-b2" />
        <span className="rf-blob rf-b3" />
        <span className="rf-blob rf-b4" />
      </div>
      <span ref={glow} className="rf-glow" />
      <span className="rf-grain" />
    </div>
  );
}
