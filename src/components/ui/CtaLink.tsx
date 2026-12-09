import Link from "next/link";
import type { ReactNode } from "react";
import { cta } from "@/content/site";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-5 w-5 shrink-0 ${className}`}>
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Primary call to action ("Erstgespräch buchen") with the arrow that nudges on hover.
export function CtaLink({
  className = "",
  size = "lg",
  href = cta.href,
  children = cta.label,
  onClick,
}: {
  className?: string;
  size?: "sm" | "lg";
  href?: string;
  children?: ReactNode;
  onClick?: () => void;
}) {
  const pad = size === "sm" ? "py-2.5 pl-5 pr-4 text-[0.95rem]" : "py-4 pl-7 pr-6";
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-accent font-semibold text-white transition-colors hover:bg-accent-hover ${pad} ${className}`}
    >
      {children}
      <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}
