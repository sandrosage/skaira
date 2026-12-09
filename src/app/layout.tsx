import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { Intro } from "@/components/intro/Intro";
import { site } from "@/content/site";
import "./globals.css";

// Self-hosted at build time by next/font: no requests to Google from visitors.
const brand = Schibsted_Grotesk({ variable: "--font-brand", subsets: ["latin"] });
const code = JetBrains_Mono({ variable: "--font-code", subsets: ["latin"], weight: ["400", "500"] });

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ede6d8" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1c1c" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.brand} – Websites, Automatisierung & KI für den Mittelstand`, template: `%s | ${site.brand}` },
  description: site.description,
};

// Runs before first paint:
// 0. Theme: stored choice, otherwise the system setting (no flash).
// 1. Chromium gets the refraction layer for liquid glass (others keep frosted glass).
// 2. Every load starts at the top, and the intro plays on every load
//    (not with reduced motion; "?intro" forces it even then).
const bootScript = `(function(){try{var d=document.documentElement;
var t=null;try{t=localStorage.getItem('skaira-theme')}catch(e){}
if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
d.setAttribute('data-theme',t);
var b=navigator.userAgentData&&navigator.userAgentData.brands;
if(b&&b.some(function(x){return /Chromium/.test(x.brand)}))d.classList.add('refract');
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(!location.hash)window.scrollTo(0,0);
var force=/[?&]intro(=|&|$)/.test(location.search);
if(!force&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
d.setAttribute('data-intro','play');}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${brand.variable} ${code.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-fg">
        {/* first in tab order so "Intro überspringen" is the first stop while it plays */}
        <Intro />
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-bg focus:px-4 focus:py-2 focus:text-fg"
        >
          Zum Inhalt springen
        </a>
        {children}
      </body>
    </html>
  );
}
