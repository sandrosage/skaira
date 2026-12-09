// Central site content. Company data lives here once and is reused by
// header, footer, Impressum and structured data (see docs/06-tech/architecture.md).

export const site = {
  brand: "SKAIRA",
  legalName: "Sage-und-Krüger GbR",
  url: "https://skaira.de",
  email: "hallo@skaira.de", // TBD: confirm address
  claim: "Digitale Lösungen für den Mittelstand",
  description:
    "SKAIRA entwickelt Websites, digitale Produkte, Automatisierungen und KI-Anwendungen für kleine und mittlere Unternehmen – von der Idee bis zum sicheren Betrieb.",
};

export const nav = [
  { href: "/leistungen", label: "Leistungen" },
  { href: "/projekte", label: "Projekte" },
  { href: "/pakete", label: "Pakete" },
  { href: "/vorgehen", label: "Vorgehen" },
  { href: "/ueber-uns", label: "Über uns" },
];

export const cta = { href: "/kontakt#termin", label: "Erstgespräch buchen" };

export const services = [
  {
    href: "/leistungen/web-produkte",
    title: "Websites & digitale Produkte",
    text: "Schnelle, barrierearme Websites, Web-Apps und Kundenportale, die Anfragen bringen statt nur gut auszusehen.",
  },
  {
    href: "/leistungen/automatisierung",
    title: "Automatisierung & Prozesse",
    text: "Wir verbinden Ihre Systeme und nehmen Ihrem Team das Abtippen, Kopieren und Nachfassen ab.",
  },
  {
    href: "/leistungen/ki-loesungen",
    title: "KI-Lösungen & Agenten",
    text: "Assistenten, die Kundenfragen beantworten, Bestellungen aufnehmen oder Tickets anlegen – mit klaren Grenzen.",
  },
  {
    href: "/leistungen/machine-learning",
    title: "Machine Learning & Daten",
    text: "Prognosen, Anomalie-Erkennung und Dokumentenauslese auf Basis Ihrer eigenen Daten.",
  },
  {
    href: "/leistungen/cloud-betrieb",
    title: "Cloud & Betrieb",
    text: "Hosting, Monitoring und Wartung, damit Ihre Lösung auch in zwei Jahren noch zuverlässig läuft.",
  },
  {
    href: "/leistungen/beratung",
    title: "Beratung & Strategie",
    text: "Wo lohnt sich Digitalisierung, wo KI – und wo reicht eine einfache Lösung? Wir klären das gemeinsam.",
  },
];

export const process = [
  { title: "Erstgespräch", text: "Wir verstehen Ihr Ziel und Ihre Ausgangslage.", time: "30 Minuten, kostenfrei" },
  { title: "Analyse", text: "Prozesse und Daten ansehen, Möglichkeiten priorisieren.", time: "1–2 Wochen" },
  { title: "Prototyp", text: "Eine funktionierende erste Version, an echten Fällen gemessen.", time: "3–6 Wochen" },
  { title: "Umsetzung", text: "Produktionsreif bauen, anbinden, testen, übergeben.", time: "je nach Umfang" },
  { title: "Betrieb", text: "Überwachen, aktualisieren, weiterentwickeln.", time: "laufend" },
];
