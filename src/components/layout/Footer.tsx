import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { RedField } from "@/components/visual/RedField";
import { FooterWordmark } from "./FooterWordmark";
import { nav, services, site } from "@/content/site";

// Footer: revealed beneath the lifting page sheet (see .page-sheet /
// .footer-reveal in globals.css); the giant SKAIRA rises as it appears.
export function Footer() {
  return (
    <footer data-tone="dark" className="footer-reveal isolate overflow-hidden bg-inverse text-inverse-fg">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 pb-12 pt-20 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="SKAIRA – Startseite" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-5 max-w-[22rem] text-inverse-muted">{site.claim}. Beratung, Umsetzung und Betrieb aus einer Hand.</p>
          <p className="mt-5 font-semibold">{site.email}</p>
        </div>
        <nav aria-label="Leistungen">
          <h2 className="text-sm font-semibold text-inverse-muted">Leistungen</h2>
          <ul className="mt-4 grid gap-2">
            {services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="hover:underline">{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Unternehmen">
          <h2 className="text-sm font-semibold text-inverse-muted">Unternehmen</h2>
          <ul className="mt-4 grid gap-2">
            {nav.filter((n) => n.href !== "/leistungen").map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:underline">{n.label}</Link>
              </li>
            ))}
            <li><Link href="/kontakt" className="hover:underline">Kontakt</Link></li>
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-col gap-3 border-t border-white/10 px-5 py-6 text-sm text-inverse-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© <CopyrightYear /> {site.brand} ist eine Marke der {site.legalName}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><Link href="/impressum" className="hover:text-inverse-fg">Impressum</Link></li>
          <li><Link href="/datenschutz" className="hover:text-inverse-fg">Datenschutz</Link></li>
          <li><Link href="/ki-transparenz" className="hover:text-inverse-fg">KI-Transparenz</Link></li>
        </ul>
      </div>
      {/* the giant SKAIRA rises out of a red glow */}
      <div className="relative isolate">
        <RedField tone="dark" className="rf-footer" />
        <div className="footer-fit mx-auto max-w-[1320px] px-3 sm:px-6">
          <FooterWordmark />
        </div>
      </div>
    </footer>
  );
}

// Cached so the static page can be prerendered; refreshes with the next build.
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
