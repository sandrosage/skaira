"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLiquidGlass } from "./useLiquidGlass";

// A control (link styled as button) made of liquid glass.
export function GlassLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  const { ref, style, defs } = useLiquidGlass<HTMLAnchorElement>({ bezel: 12, strength: 28 });
  return (
    <Link ref={ref} href={href} className={`glass ${className}`} style={style}>
      {defs}
      {children}
    </Link>
  );
}
